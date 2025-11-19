import { baseTemplate } from './base-template'

interface WeeklyStats {
  coursesCompleted: number
  lessonsCompleted: number
  xpEarned: number
  badgesEarned: number
  streak: number
  totalProgress: number
}

export const weeklyProgressEmailTemplate = (
  userName: string,
  stats: WeeklyStats,
  appUrl: string
) => {
  const content = `
    <h1 class="title">WEEKLY MISSION REPORT</h1>

    <p>Hey <span class="highlight">${userName}</span>,</p>

    <p>Here's your progress report for this week. You're making great progress!</p>

    <div class="divider"></div>

    <div class="stats-box">
      <p style="color: #ffeb3b; font-family: 'Press Start 2P', cursive; font-size: 10px; margin: 0 0 15px 0; text-align: center;">THIS WEEK'S STATS</p>
      <div class="stats-row">
        <span class="stats-label">📚 Courses Completed</span>
        <span class="stats-value">${stats.coursesCompleted}</span>
      </div>
      <div class="stats-row">
        <span class="stats-label">📖 Lessons Finished</span>
        <span class="stats-value">${stats.lessonsCompleted}</span>
      </div>
      <div class="stats-row">
        <span class="stats-label">⭐ XP Earned</span>
        <span class="stats-value">${stats.xpEarned}</span>
      </div>
      <div class="stats-row">
        <span class="stats-label">🏆 Badges Unlocked</span>
        <span class="stats-value">${stats.badgesEarned}</span>
      </div>
      <div class="stats-row" style="border-bottom: none;">
        <span class="stats-label">🔥 Current Streak</span>
        <span class="stats-value">${stats.streak} DAYS</span>
      </div>
    </div>

    <div style="background: #0a0a0f; padding: 15px; margin: 20px 0; text-align: center;">
      <p style="color: #888; font-size: 10px; margin: 0 0 10px 0;">OVERALL PROGRESS</p>
      <div style="background: #333; height: 20px; border-radius: 0; border: 2px solid #00d4ff; position: relative;">
        <div style="background: linear-gradient(90deg, #00ff88, #00d4ff); height: 100%; width: ${stats.totalProgress}%;"></div>
      </div>
      <p style="color: #00ff88; font-family: 'Press Start 2P', cursive; font-size: 10px; margin: 10px 0 0 0;">${stats.totalProgress}%</p>
    </div>

    <div class="divider"></div>

    <pre style="font-size: 10px; color: #00d4ff; text-align: center; margin: 20px 0;">
    ╔═══════════════════════╗
    ║  KEEP UP THE GREAT   ║
    ║      WORK!           ║
    ╚═══════════════════════╝
    </pre>

    <div style="text-align: center;">
      <a href="${appUrl}/dashboard" class="pixel-button">
        CONTINUE QUEST
      </a>
    </div>

    <p style="margin-top: 25px;">Next week's challenges are waiting for you!</p>

    <p style="color: #00ff88;">
      - The Retro Learning Arcade Team
    </p>
  `

  return baseTemplate(content, 'Your Weekly Progress Report')
}
