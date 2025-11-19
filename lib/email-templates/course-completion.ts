import { baseTemplate } from './base-template'

export const courseCompletionEmailTemplate = (
  userName: string,
  courseName: string,
  completionDate: string,
  score: number,
  certificateUrl: string,
  appUrl: string
) => {
  const content = `
    <h1 class="title">COURSE COMPLETE!</h1>

    <p>Incredible work, <span class="highlight">${userName}</span>!</p>

    <p>You've successfully completed the course and earned your certificate!</p>

    <div class="achievement-box" style="border-color: #00ff88;">
      <pre style="font-size: 10px; color: #00ff88; margin: 0 0 15px 0;">
╔════════════════════════════════════╗
║                                    ║
║      CERTIFICATE OF COMPLETION     ║
║                                    ║
╚════════════════════════════════════╝
      </pre>
      <div class="achievement-name" style="color: #00d4ff; font-size: 10px;">${courseName}</div>
      <p style="color: #888; font-size: 11px; margin: 10px 0;">Completed on ${completionDate}</p>
    </div>

    <div class="stats-box">
      <p style="color: #ffeb3b; font-family: 'Press Start 2P', cursive; font-size: 10px; margin: 0 0 15px 0; text-align: center;">FINAL SCORE</p>
      <div style="text-align: center;">
        <span style="font-family: 'Press Start 2P', cursive; font-size: 24px; color: #00ff88;">${score}%</span>
      </div>
      <p style="text-align: center; color: #888; font-size: 10px; margin: 10px 0 0 0;">
        ${score >= 90 ? '⭐ EXCELLENT!' : score >= 70 ? '✓ WELL DONE!' : '✓ PASSED!'}
      </p>
    </div>

    <div class="divider"></div>

    <div style="text-align: center;">
      <a href="${certificateUrl}" class="pixel-button" style="background: linear-gradient(180deg, #b388ff 0%, #8855cc 100%); border-color: #b388ff; box-shadow: 4px 4px 0px #442288, 0 0 15px rgba(179, 136, 255, 0.4);">
        DOWNLOAD CERTIFICATE
      </a>
    </div>

    <div style="text-align: center; margin-top: 10px;">
      <a href="${appUrl}/courses" style="color: #00d4ff; text-decoration: none; font-size: 12px;">
        Browse More Courses →
      </a>
    </div>

    <pre style="font-size: 10px; color: #ffeb3b; text-align: center; margin: 30px 0;">
★ ★ ★ CONGRATULATIONS ★ ★ ★
    </pre>

    <div class="info-box">
      <p style="margin: 0; font-size: 12px;">
        <strong style="color: #00d4ff;">SHARE YOUR SUCCESS:</strong><br>
        Your certificate is ready to share on LinkedIn and other platforms!
      </p>
    </div>

    <p style="margin-top: 25px;">What quest will you embark on next?</p>

    <p style="color: #00ff88;">
      - The Retro Learning Arcade Team
    </p>
  `

  return baseTemplate(content, `Course Complete: ${courseName}`)
}
