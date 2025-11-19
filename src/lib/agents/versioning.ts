// Content Versioning System
// Git integration, rollback, diffs, approval workflows, auto-deployment

import { prisma } from '@/lib/prisma'
import {
  ContentVersion,
  ApprovalStatus,
  VersionDiff,
  ApprovalRequest,
  ApprovalDecision,
  GitConfig,
  GitCommitInfo,
} from '@/types/agents'
import { exec } from 'child_process'
import { promisify } from 'util'

const execAsync = promisify(exec)

export class ContentVersioningSystem {
  private gitConfig: GitConfig

  constructor(config?: Partial<GitConfig>) {
    this.gitConfig = {
      repoPath: config?.repoPath || process.cwd(),
      branch: config?.branch || 'main',
      remote: config?.remote || 'origin',
      autoCommit: config?.autoCommit ?? true,
      commitPrefix: config?.commitPrefix || '[Agent]',
    }
  }

  // Create a new version for content
  async createVersion(
    contentType: string,
    contentId: string,
    artifactId?: string,
    comment?: string
  ): Promise<ContentVersion> {
    // Get the latest version number
    const latestVersion = await prisma.contentVersion.findFirst({
      where: { contentType, contentId },
      orderBy: { version: 'desc' },
    })

    const newVersionNumber = (latestVersion?.version || 0) + 1

    // Create the new version
    const version = await prisma.contentVersion.create({
      data: {
        contentType,
        contentId,
        version: newVersionNumber,
        artifactId,
        previousId: latestVersion?.id,
        comment,
        status: 'PENDING',
      },
    })

    // Calculate diff if there's a previous version
    if (latestVersion && artifactId) {
      const diff = await this.calculateDiff(latestVersion.id, version.id)
      await prisma.contentVersion.update({
        where: { id: version.id },
        data: { diff },
      })
    }

    return version
  }

  // Calculate diff between two versions
  async calculateDiff(oldVersionId: string, newVersionId: string): Promise<VersionDiff[]> {
    const oldVersion = await prisma.contentVersion.findUnique({
      where: { id: oldVersionId },
      include: { artifact: true },
    })

    const newVersion = await prisma.contentVersion.findUnique({
      where: { id: newVersionId },
      include: { artifact: true },
    })

    if (!oldVersion?.artifact || !newVersion?.artifact) {
      return []
    }

    const oldContent = oldVersion.artifact.content as Record<string, unknown>
    const newContent = newVersion.artifact.content as Record<string, unknown>

    return this.diffObjects(oldContent, newContent)
  }

  // Recursive object diff
  private diffObjects(
    oldObj: Record<string, unknown>,
    newObj: Record<string, unknown>,
    path: string = ''
  ): VersionDiff[] {
    const diffs: VersionDiff[] = []

    // Check for removed and modified keys
    for (const key of Object.keys(oldObj)) {
      const currentPath = path ? `${path}.${key}` : key
      if (!(key in newObj)) {
        diffs.push({
          type: 'removed',
          path: currentPath,
          oldValue: oldObj[key],
        })
      } else if (typeof oldObj[key] === 'object' && typeof newObj[key] === 'object') {
        diffs.push(...this.diffObjects(
          oldObj[key] as Record<string, unknown>,
          newObj[key] as Record<string, unknown>,
          currentPath
        ))
      } else if (oldObj[key] !== newObj[key]) {
        diffs.push({
          type: 'modified',
          path: currentPath,
          oldValue: oldObj[key],
          newValue: newObj[key],
        })
      }
    }

    // Check for added keys
    for (const key of Object.keys(newObj)) {
      const currentPath = path ? `${path}.${key}` : key
      if (!(key in oldObj)) {
        diffs.push({
          type: 'added',
          path: currentPath,
          newValue: newObj[key],
        })
      }
    }

    return diffs
  }

  // Commit version to Git
  async commitToGit(versionId: string, message?: string): Promise<GitCommitInfo | null> {
    if (!this.gitConfig.autoCommit) return null

    const version = await prisma.contentVersion.findUnique({
      where: { id: versionId },
      include: { artifact: true },
    })

    if (!version) {
      throw new Error(`Version not found: ${versionId}`)
    }

    const commitMessage = message ||
      `${this.gitConfig.commitPrefix} ${version.contentType}/${version.contentId} v${version.version}`

    try {
      // Add changes
      await execAsync(`git add -A`, { cwd: this.gitConfig.repoPath })

      // Create commit
      const { stdout: commitOutput } = await execAsync(
        `git commit -m "${commitMessage}"`,
        { cwd: this.gitConfig.repoPath }
      )

      // Get commit hash
      const { stdout: hashOutput } = await execAsync(
        `git rev-parse HEAD`,
        { cwd: this.gitConfig.repoPath }
      )

      const commitHash = hashOutput.trim()

      // Update version with git info
      await prisma.contentVersion.update({
        where: { id: versionId },
        data: {
          gitCommit: commitHash,
          gitBranch: this.gitConfig.branch,
        },
      })

      // Get commit info
      const { stdout: logOutput } = await execAsync(
        `git log -1 --format='%an|%ae|%aI' ${commitHash}`,
        { cwd: this.gitConfig.repoPath }
      )

      const [author] = logOutput.trim().split('|')

      return {
        hash: commitHash,
        message: commitMessage,
        author,
        date: new Date(),
        files: [],
      }
    } catch (error) {
      console.error('Git commit failed:', error)
      return null
    }
  }

  // Rollback to a previous version
  async rollback(versionId: string): Promise<ContentVersion> {
    const targetVersion = await prisma.contentVersion.findUnique({
      where: { id: versionId },
      include: { artifact: true },
    })

    if (!targetVersion) {
      throw new Error(`Version not found: ${versionId}`)
    }

    // Create a new version based on the target
    const newVersion = await this.createVersion(
      targetVersion.contentType,
      targetVersion.contentId,
      targetVersion.artifactId || undefined,
      `Rollback to v${targetVersion.version}`
    )

    // If there's a git commit, try to revert
    if (targetVersion.gitCommit) {
      try {
        await execAsync(
          `git checkout ${targetVersion.gitCommit} -- .`,
          { cwd: this.gitConfig.repoPath }
        )
        await this.commitToGit(newVersion.id, `Rollback to ${targetVersion.gitCommit}`)
      } catch (error) {
        console.error('Git rollback failed:', error)
      }
    }

    return newVersion
  }

  // Request approval for a version
  async requestApproval(request: ApprovalRequest): Promise<void> {
    const version = await prisma.contentVersion.findUnique({
      where: { id: request.versionId },
    })

    if (!version) {
      throw new Error(`Version not found: ${request.versionId}`)
    }

    // Update version metadata with approval request
    await prisma.contentVersion.update({
      where: { id: request.versionId },
      data: {
        metadata: {
          ...(version.metadata as Record<string, unknown> || {}),
          approvalRequest: {
            requestedBy: request.requestedBy,
            reviewers: request.reviewers,
            deadline: request.deadline,
            notes: request.notes,
            requestedAt: new Date(),
          },
        },
      },
    })
  }

  // Process approval decision
  async processApproval(decision: ApprovalDecision): Promise<ContentVersion> {
    const version = await prisma.contentVersion.findUnique({
      where: { id: decision.versionId },
    })

    if (!version) {
      throw new Error(`Version not found: ${decision.versionId}`)
    }

    const updateData: Record<string, unknown> = {
      status: decision.decision,
    }

    if (decision.decision === 'APPROVED') {
      updateData.approvedBy = decision.reviewerId
      updateData.approvedAt = decision.timestamp
    }

    // Add decision to metadata
    const metadata = version.metadata as Record<string, unknown> || {}
    const decisions = (metadata.decisions as ApprovalDecision[]) || []
    decisions.push(decision)
    updateData.metadata = { ...metadata, decisions }

    if (decision.comments) {
      updateData.comment = `${version.comment || ''}\n\nReview: ${decision.comments}`
    }

    return prisma.contentVersion.update({
      where: { id: decision.versionId },
      data: updateData,
    })
  }

  // Deploy an approved version
  async deploy(versionId: string): Promise<ContentVersion> {
    const version = await prisma.contentVersion.findUnique({
      where: { id: versionId },
    })

    if (!version) {
      throw new Error(`Version not found: ${versionId}`)
    }

    if (version.status !== 'APPROVED') {
      throw new Error(`Cannot deploy unapproved version. Status: ${version.status}`)
    }

    // Mark previous versions as not deployed
    await prisma.contentVersion.updateMany({
      where: {
        contentType: version.contentType,
        contentId: version.contentId,
        isDeployed: true,
      },
      data: { isDeployed: false },
    })

    // Deploy this version
    return prisma.contentVersion.update({
      where: { id: versionId },
      data: {
        isDeployed: true,
        deployedAt: new Date(),
      },
    })
  }

  // Get version history for content
  async getVersionHistory(contentType: string, contentId: string): Promise<ContentVersion[]> {
    return prisma.contentVersion.findMany({
      where: { contentType, contentId },
      orderBy: { version: 'desc' },
      include: { artifact: true },
    })
  }

  // Get diff view between versions
  async getDiffView(fromVersionId: string, toVersionId: string): Promise<{
    from: ContentVersion
    to: ContentVersion
    diffs: VersionDiff[]
  }> {
    const fromVersion = await prisma.contentVersion.findUnique({
      where: { id: fromVersionId },
      include: { artifact: true },
    })

    const toVersion = await prisma.contentVersion.findUnique({
      where: { id: toVersionId },
      include: { artifact: true },
    })

    if (!fromVersion || !toVersion) {
      throw new Error('One or both versions not found')
    }

    const diffs = await this.calculateDiff(fromVersionId, toVersionId)

    return { from: fromVersion, to: toVersion, diffs }
  }

  // Get currently deployed version
  async getDeployedVersion(contentType: string, contentId: string): Promise<ContentVersion | null> {
    return prisma.contentVersion.findFirst({
      where: {
        contentType,
        contentId,
        isDeployed: true,
      },
      include: { artifact: true },
    })
  }

  // Get pending approvals
  async getPendingApprovals(): Promise<ContentVersion[]> {
    return prisma.contentVersion.findMany({
      where: { status: 'PENDING' },
      orderBy: { createdAt: 'desc' },
      include: { artifact: true },
    })
  }

  // Auto-deploy if conditions are met
  async autoDeployIfReady(versionId: string): Promise<boolean> {
    const version = await prisma.contentVersion.findUnique({
      where: { id: versionId },
    })

    if (!version || version.status !== 'APPROVED') {
      return false
    }

    // Check metadata for auto-deploy settings
    const metadata = version.metadata as Record<string, unknown> || {}
    if (metadata.autoDeploy === true) {
      await this.deploy(versionId)
      return true
    }

    return false
  }
}

// Singleton instance
let versioningInstance: ContentVersioningSystem | null = null

export function getVersioningSystem(config?: Partial<GitConfig>): ContentVersioningSystem {
  if (!versioningInstance) {
    versioningInstance = new ContentVersioningSystem(config)
  }
  return versioningInstance
}

export default ContentVersioningSystem
