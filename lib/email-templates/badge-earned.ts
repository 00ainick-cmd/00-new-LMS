import { baseTemplate } from './base-template'

export const badgeEarnedEmailTemplate = (
  userName: string,
  badgeName: string,
  badgeDescription: string,
  appUrl: string
) => {
  const content = `
    <h1 class="title">ACHIEVEMENT UNLOCKED!</h1>

    <p>Congratulations, <span class="highlight">${userName}</span>!</p>

    <p>You've just earned a new badge. Your skills are leveling up!</p>

    <div class="achievement-box">
      <div class="achievement-icon">🏆</div>
      <div class="achievement-name">${badgeName}</div>
      <p style="color: #e0e0e0; margin: 10px 0 0 0; font-size: 12px;">${badgeDescription}</p>
    </div>

    <pre style="font-size: 10px; color: #00ff88; text-align: center; margin: 20px 0;">
★ ★ ★ ★ ★ ★ ★ ★ ★ ★ ★ ★ ★
    </pre>

    <div class="divider"></div>

    <div style="text-align: center;">
      <a href="${appUrl}/profile/badges" class="pixel-button">
        VIEW BADGES
      </a>
    </div>

    <div class="info-box">
      <p style="margin: 0; font-size: 12px;">
        <strong style="color: #00d4ff;">BONUS:</strong> Share your achievement on social media to inspire other learners!
      </p>
    </div>

    <p style="margin-top: 25px;">Keep collecting badges to unlock special rewards!</p>

    <p style="color: #ffeb3b;">
      - The Retro Learning Arcade Team
    </p>

    <pre style="font-size: 8px; color: #444; text-align: center; margin-top: 20px;">
 ___________________
|  _____________  |
| |   BADGE     | |
| |   EARNED    | |
| |_____________| |
|_________________|
    </pre>
  `

  return baseTemplate(content, `Achievement Unlocked: ${badgeName}`)
}
