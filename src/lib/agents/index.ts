// Agent Orchestra System - Main Entry Point

export { AgentScheduler, getScheduler } from './scheduler'
export { AgentCommunicationBus, getCommunicationBus } from './communication-bus'
export { ContentVersioningSystem, getVersioningSystem } from './versioning'
export { IntelligentOrchestration, getOrchestration } from './orchestration'

// Re-export types
export * from '@/types/agents'

// Initialize all services
export function initializeAgentOrchestra() {
  const scheduler = getScheduler()
  const bus = getCommunicationBus()
  const versioning = getVersioningSystem()
  const orchestration = getOrchestration()

  return {
    scheduler,
    bus,
    versioning,
    orchestration,
  }
}
