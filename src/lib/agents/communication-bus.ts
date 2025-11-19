// Agent Communication Bus
// Enables inter-agent communication, context sharing, and artifact passing

import { prisma } from '@/lib/prisma'
import {
  AgentMessage,
  BusMessage,
  AgentMessagePayload,
  AgentArtifact,
  ArtifactContent,
} from '@/types/agents'
import { randomUUID } from 'crypto'

type MessageHandler = (message: BusMessage) => Promise<void>
type EventCallback = (event: BusMessage) => void

export class AgentCommunicationBus {
  private handlers: Map<string, MessageHandler[]> = new Map()
  private eventListeners: Map<string, EventCallback[]> = new Map()
  private conversationHistory: Map<string, BusMessage[]> = new Map()

  constructor() {
    // Initialize default handlers
    this.registerHandler('*', this.logMessage.bind(this))
  }

  // Register a message handler for an agent type
  registerHandler(agentType: string, handler: MessageHandler): void {
    const handlers = this.handlers.get(agentType) || []
    handlers.push(handler)
    this.handlers.set(agentType, handlers)
  }

  // Subscribe to events
  subscribe(eventType: string, callback: EventCallback): () => void {
    const listeners = this.eventListeners.get(eventType) || []
    listeners.push(callback)
    this.eventListeners.set(eventType, listeners)

    // Return unsubscribe function
    return () => {
      const updated = this.eventListeners.get(eventType)?.filter(l => l !== callback) || []
      this.eventListeners.set(eventType, updated)
    }
  }

  // Send a message from one agent to another
  async sendMessage(
    jobId: string,
    fromAgent: string,
    toAgent: string | null,
    payload: AgentMessagePayload,
    correlationId?: string
  ): Promise<AgentMessage> {
    const messageId = randomUUID()
    const type = toAgent ? 'request' : 'broadcast'

    // Save to database
    const message = await prisma.agentMessage.create({
      data: {
        jobId,
        fromAgent,
        toAgent,
        messageType: type,
        payload,
        correlationId: correlationId || messageId,
      },
    })

    // Create bus message
    const busMessage: BusMessage = {
      id: message.id,
      type,
      from: fromAgent,
      to: toAgent || undefined,
      correlationId: message.correlationId || undefined,
      payload,
      timestamp: message.createdAt,
    }

    // Add to conversation history
    this.addToHistory(jobId, busMessage)

    // Notify handlers
    await this.notifyHandlers(toAgent || '*', busMessage)

    // Emit event
    this.emit('message:sent', busMessage)

    return message
  }

  // Send a response to a previous message
  async sendResponse(
    jobId: string,
    fromAgent: string,
    correlationId: string,
    payload: AgentMessagePayload
  ): Promise<AgentMessage> {
    // Find the original message to get the sender
    const originalMessage = await prisma.agentMessage.findFirst({
      where: { correlationId },
      orderBy: { createdAt: 'asc' },
    })

    if (!originalMessage) {
      throw new Error(`No message found with correlationId: ${correlationId}`)
    }

    const message = await prisma.agentMessage.create({
      data: {
        jobId,
        fromAgent,
        toAgent: originalMessage.fromAgent,
        messageType: 'response',
        payload,
        correlationId,
      },
    })

    const busMessage: BusMessage = {
      id: message.id,
      type: 'response',
      from: fromAgent,
      to: originalMessage.fromAgent,
      correlationId,
      payload,
      timestamp: message.createdAt,
    }

    this.addToHistory(jobId, busMessage)
    await this.notifyHandlers(originalMessage.fromAgent, busMessage)
    this.emit('message:sent', busMessage)

    return message
  }

  // Broadcast an event to all agents
  async broadcast(
    jobId: string,
    fromAgent: string,
    payload: AgentMessagePayload
  ): Promise<AgentMessage> {
    const message = await prisma.agentMessage.create({
      data: {
        jobId,
        fromAgent,
        toAgent: null,
        messageType: 'event',
        payload,
      },
    })

    const busMessage: BusMessage = {
      id: message.id,
      type: 'broadcast',
      from: fromAgent,
      payload,
      timestamp: message.createdAt,
    }

    this.addToHistory(jobId, busMessage)

    // Notify all registered handlers
    for (const [agentType, handlers] of this.handlers.entries()) {
      if (agentType === '*' || agentType !== fromAgent) {
        for (const handler of handlers) {
          await handler(busMessage)
        }
      }
    }

    this.emit('message:broadcast', busMessage)

    return message
  }

  // Create an artifact
  async createArtifact(
    jobId: string,
    name: string,
    type: string,
    content: ArtifactContent,
    metadata?: Record<string, unknown>
  ): Promise<AgentArtifact> {
    const contentString = typeof content.data === 'string'
      ? content.data
      : JSON.stringify(content.data)

    const size = Buffer.byteLength(contentString, 'utf8')

    const artifact = await prisma.agentArtifact.create({
      data: {
        jobId,
        name,
        type,
        content: content as Record<string, unknown>,
        size,
        metadata,
      },
    })

    this.emit('artifact:created', {
      id: artifact.id,
      type: 'event',
      from: 'system',
      payload: {
        action: 'artifact_created',
        data: { artifactId: artifact.id, name, type },
      },
      timestamp: artifact.createdAt,
    })

    return artifact
  }

  // Get artifacts for a job
  async getArtifacts(jobId: string, type?: string): Promise<AgentArtifact[]> {
    return prisma.agentArtifact.findMany({
      where: {
        jobId,
        ...(type && { type }),
      },
      orderBy: { createdAt: 'desc' },
    })
  }

  // Pass artifact to another job
  async passArtifact(
    artifactId: string,
    toJobId: string,
    newName?: string
  ): Promise<AgentArtifact> {
    const original = await prisma.agentArtifact.findUnique({
      where: { id: artifactId },
    })

    if (!original) {
      throw new Error(`Artifact not found: ${artifactId}`)
    }

    // Create a copy for the new job
    const newArtifact = await prisma.agentArtifact.create({
      data: {
        jobId: toJobId,
        name: newName || original.name,
        type: original.type,
        content: original.content as Record<string, unknown>,
        size: original.size,
        metadata: {
          ...(original.metadata as Record<string, unknown> || {}),
          sourceArtifactId: artifactId,
        },
      },
    })

    return newArtifact
  }

  // Get conversation history for a job
  async getConversationHistory(jobId: string): Promise<AgentMessage[]> {
    return prisma.agentMessage.findMany({
      where: { jobId },
      orderBy: { createdAt: 'asc' },
    })
  }

  // Share context between agents in a workflow
  async shareContext(
    jobId: string,
    context: Record<string, unknown>
  ): Promise<void> {
    const job = await prisma.agentJob.findUnique({
      where: { id: jobId },
      include: { workflow: true },
    })

    if (!job?.workflowId) return

    // Get the workflow execution
    const metadata = job.metadata as Record<string, unknown> | null
    const executionId = metadata?.executionId as string | undefined

    if (executionId) {
      const execution = await prisma.workflowExecution.findUnique({
        where: { id: executionId },
      })

      if (execution) {
        const existingContext = execution.context as Record<string, unknown> || {}
        await prisma.workflowExecution.update({
          where: { id: executionId },
          data: {
            context: {
              ...existingContext,
              ...context,
            },
          },
        })
      }
    }
  }

  // Get shared context for a workflow execution
  async getSharedContext(executionId: string): Promise<Record<string, unknown>> {
    const execution = await prisma.workflowExecution.findUnique({
      where: { id: executionId },
    })

    return (execution?.context as Record<string, unknown>) || {}
  }

  // Request data from another agent
  async requestFromAgent(
    jobId: string,
    fromAgent: string,
    toAgent: string,
    action: string,
    data: Record<string, unknown>,
    timeout: number = 30000
  ): Promise<AgentMessagePayload> {
    const correlationId = randomUUID()

    // Send the request
    await this.sendMessage(
      jobId,
      fromAgent,
      toAgent,
      { action, data },
      correlationId
    )

    // Wait for response
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        reject(new Error(`Request timeout: ${action} to ${toAgent}`))
      }, timeout)

      // Subscribe to responses
      const unsubscribe = this.subscribe('message:sent', (message) => {
        if (message.type === 'response' && message.correlationId === correlationId) {
          clearTimeout(timer)
          unsubscribe()
          resolve(message.payload)
        }
      })
    })
  }

  // Private: Add message to in-memory history
  private addToHistory(jobId: string, message: BusMessage): void {
    const history = this.conversationHistory.get(jobId) || []
    history.push(message)

    // Keep last 100 messages per job
    if (history.length > 100) {
      history.shift()
    }

    this.conversationHistory.set(jobId, history)
  }

  // Private: Notify handlers
  private async notifyHandlers(agentType: string, message: BusMessage): Promise<void> {
    // Notify specific handlers
    const specificHandlers = this.handlers.get(agentType) || []
    for (const handler of specificHandlers) {
      await handler(message)
    }

    // Notify wildcard handlers
    if (agentType !== '*') {
      const wildcardHandlers = this.handlers.get('*') || []
      for (const handler of wildcardHandlers) {
        await handler(message)
      }
    }
  }

  // Private: Emit event
  private emit(eventType: string, data: BusMessage): void {
    const listeners = this.eventListeners.get(eventType) || []
    for (const listener of listeners) {
      try {
        listener(data)
      } catch (error) {
        console.error(`Error in event listener for ${eventType}:`, error)
      }
    }
  }

  // Private: Default message logger
  private async logMessage(message: BusMessage): Promise<void> {
    console.log(`[Bus] ${message.type}: ${message.from} -> ${message.to || '*'} - ${message.payload.action}`)
  }

  // Clear history for a job
  clearHistory(jobId: string): void {
    this.conversationHistory.delete(jobId)
  }

  // Get in-memory history
  getInMemoryHistory(jobId: string): BusMessage[] {
    return this.conversationHistory.get(jobId) || []
  }
}

// Singleton instance
let busInstance: AgentCommunicationBus | null = null

export function getCommunicationBus(): AgentCommunicationBus {
  if (!busInstance) {
    busInstance = new AgentCommunicationBus()
  }
  return busInstance
}

export default AgentCommunicationBus
