import { baseTemplate } from './base-template'

export const passwordResetEmailTemplate = (
  userName: string,
  resetUrl: string,
  expiresIn: string
) => {
  const content = `
    <h1 class="title">PASSWORD RESET</h1>

    <p>Hey <span class="highlight">${userName}</span>,</p>

    <p>We received a request to reset your password. No worries, it happens to the best of us!</p>

    <div class="divider"></div>

    <div style="background: rgba(255, 107, 157, 0.1); border: 2px solid #ff6b9d; padding: 20px; margin: 20px 0; text-align: center;">
      <p style="font-family: 'Press Start 2P', cursive; font-size: 10px; color: #ff6b9d; margin: 0 0 15px 0;">⚠ SECURITY ALERT ⚠</p>
      <p style="color: #e0e0e0; font-size: 12px; margin: 0;">
        This link will expire in <strong style="color: #ffeb3b;">${expiresIn}</strong>
      </p>
    </div>

    <div style="text-align: center;">
      <a href="${resetUrl}" class="pixel-button" style="background: linear-gradient(180deg, #ff6b9d 0%, #cc5580 100%); border-color: #ff6b9d; box-shadow: 4px 4px 0px #662244, 0 0 15px rgba(255, 107, 157, 0.4);">
        RESET PASSWORD
      </a>
    </div>

    <div class="info-box">
      <p style="margin: 0; font-size: 12px;">
        <strong style="color: #00d4ff;">DIDN'T REQUEST THIS?</strong><br>
        If you didn't request a password reset, please ignore this email or contact support if you're concerned about your account security.
      </p>
    </div>

    <div class="divider"></div>

    <p style="color: #888; font-size: 11px;">
      <strong>Security Tips:</strong>
    </p>
    <ul style="color: #888; font-size: 11px; padding-left: 20px;">
      <li>Use a unique password for each account</li>
      <li>Include numbers, symbols, and mixed case</li>
      <li>Avoid using personal information</li>
    </ul>

    <p style="margin-top: 25px;">Stay safe out there!</p>

    <p style="color: #00ff88;">
      - The Retro Learning Arcade Team
    </p>

    <pre style="font-size: 8px; color: #333; text-align: center; margin-top: 20px;">
    ▀▄▀▄▀▄ SECURE ▄▀▄▀▄▀
    </pre>
  `

  return baseTemplate(content, 'Password Reset Request')
}
