import { baseTemplate } from './base-template'

export const welcomeEmailTemplate = (userName: string, appUrl: string) => {
  const content = `
    <h1 class="title">PLAYER 1 READY!</h1>

    <p>Hey <span class="highlight">${userName}</span>,</p>

    <p>Welcome to the RETRO LEARNING ARCADE! Your account has been created and you're ready to start your epic learning quest.</p>

    <div class="divider"></div>

    <div class="stats-box">
      <p style="color: #ffeb3b; font-family: 'Press Start 2P', cursive; font-size: 10px; margin: 0 0 15px 0; text-align: center;">YOUR STARTING STATS</p>
      <div class="stats-row">
        <span class="stats-label">Level</span>
        <span class="stats-value">1</span>
      </div>
      <div class="stats-row">
        <span class="stats-label">XP Points</span>
        <span class="stats-value">0</span>
      </div>
      <div class="stats-row">
        <span class="stats-label">Badges</span>
        <span class="stats-value">0</span>
      </div>
      <div class="stats-row" style="border-bottom: none;">
        <span class="stats-label">Rank</span>
        <span class="stats-value">ROOKIE</span>
      </div>
    </div>

    <div class="divider"></div>

    <p style="text-align: center; margin: 25px 0;">
      <span style="color: #ff6b9d;">▼</span> GET STARTED <span style="color: #ff6b9d;">▼</span>
    </p>

    <div style="text-align: center;">
      <a href="${appUrl}/dashboard" class="pixel-button">
        START GAME
      </a>
    </div>

    <div class="info-box">
      <p style="margin: 0; font-size: 12px;">
        <strong style="color: #00d4ff;">PRO TIP:</strong> Complete your first course to unlock the "First Steps" achievement badge!
      </p>
    </div>

    <p style="margin-top: 25px;">Ready to level up your skills?</p>

    <p style="color: #00ff88;">
      - The Retro Learning Arcade Team
    </p>

    <pre style="font-size: 8px; color: #333; text-align: center; margin-top: 20px;">
    ╔════════════════════════════╗
    ║   INSERT COIN TO BEGIN    ║
    ╚════════════════════════════╝
    </pre>
  `

  return baseTemplate(content, 'Welcome to Retro Learning Arcade!')
}
