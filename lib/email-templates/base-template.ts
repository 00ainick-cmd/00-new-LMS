// Retro Arcade Email Base Template
export const baseTemplate = (content: string, title: string) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');

    body {
      margin: 0;
      padding: 0;
      background-color: #0a0a0f;
      font-family: 'Courier New', monospace;
    }

    .email-container {
      max-width: 600px;
      margin: 0 auto;
      background-color: #1a1a2e;
    }

    .pixel-border {
      border: 4px solid #00d4ff;
      box-shadow:
        0 0 0 2px #0a0a0f,
        0 0 0 4px #ff6b9d,
        0 0 20px rgba(0, 212, 255, 0.3);
    }

    .header {
      background: linear-gradient(180deg, #1a1a2e 0%, #0a0a0f 100%);
      padding: 30px 20px;
      text-align: center;
      border-bottom: 2px dashed #00ff88;
    }

    .ascii-art {
      font-family: 'Courier New', monospace;
      font-size: 8px;
      line-height: 1;
      color: #00ff88;
      white-space: pre;
      margin: 0 auto;
      display: inline-block;
    }

    .logo-text {
      font-family: 'Press Start 2P', cursive;
      font-size: 14px;
      color: #00d4ff;
      text-shadow:
        2px 2px 0px #ff6b9d,
        0 0 10px rgba(0, 212, 255, 0.5);
      margin: 15px 0 0 0;
      letter-spacing: 2px;
    }

    .content {
      padding: 30px 25px;
      color: #e0e0e0;
      font-size: 14px;
      line-height: 1.6;
    }

    .title {
      font-family: 'Press Start 2P', cursive;
      font-size: 12px;
      color: #ffeb3b;
      text-align: center;
      margin: 0 0 25px 0;
      text-shadow: 2px 2px 0px #ff9100;
    }

    .pixel-button {
      display: inline-block;
      background: linear-gradient(180deg, #00ff88 0%, #00cc6a 100%);
      color: #0a0a0f;
      font-family: 'Press Start 2P', cursive;
      font-size: 10px;
      padding: 15px 25px;
      text-decoration: none;
      border: 3px solid #00ff88;
      box-shadow:
        4px 4px 0px #005533,
        0 0 15px rgba(0, 255, 136, 0.4);
      margin: 20px 0;
    }

    .pixel-button:hover {
      transform: translate(2px, 2px);
      box-shadow:
        2px 2px 0px #005533,
        0 0 20px rgba(0, 255, 136, 0.6);
    }

    .stats-box {
      background: #0a0a0f;
      border: 2px solid #b388ff;
      padding: 15px;
      margin: 20px 0;
    }

    .stats-row {
      display: flex;
      justify-content: space-between;
      padding: 8px 0;
      border-bottom: 1px dotted #333;
    }

    .stats-label {
      color: #888;
      font-size: 12px;
    }

    .stats-value {
      color: #00d4ff;
      font-family: 'Press Start 2P', cursive;
      font-size: 10px;
    }

    .achievement-box {
      background: linear-gradient(135deg, #1a1a2e 0%, #2a1a3e 100%);
      border: 3px solid #ffeb3b;
      padding: 20px;
      margin: 20px 0;
      text-align: center;
      box-shadow: 0 0 20px rgba(255, 235, 59, 0.3);
    }

    .achievement-icon {
      font-size: 48px;
      margin-bottom: 10px;
    }

    .achievement-name {
      font-family: 'Press Start 2P', cursive;
      font-size: 11px;
      color: #ffeb3b;
      margin: 10px 0;
    }

    .footer {
      background: #0a0a0f;
      padding: 25px;
      text-align: center;
      border-top: 2px dashed #333;
    }

    .footer-text {
      color: #666;
      font-size: 10px;
      margin: 5px 0;
    }

    .footer-links {
      margin: 15px 0;
    }

    .footer-link {
      color: #00d4ff;
      text-decoration: none;
      font-size: 11px;
      margin: 0 10px;
    }

    .divider {
      height: 3px;
      background: repeating-linear-gradient(
        90deg,
        #ff6b9d 0px,
        #ff6b9d 10px,
        transparent 10px,
        transparent 20px
      );
      margin: 20px 0;
    }

    .highlight {
      color: #00ff88;
      font-weight: bold;
    }

    .warning {
      color: #ff6b9d;
    }

    .info-box {
      background: rgba(0, 212, 255, 0.1);
      border-left: 4px solid #00d4ff;
      padding: 15px;
      margin: 15px 0;
    }
  </style>
</head>
<body>
  <div class="email-container pixel-border">
    <div class="header">
      <div class="ascii-art">
    ██████╗ ███████╗████████╗██████╗  ██████╗
    ██╔══██╗██╔════╝╚══██╔══╝██╔══██╗██╔═══██╗
    ██████╔╝█████╗     ██║   ██████╔╝██║   ██║
    ██╔══██╗██╔══╝     ██║   ██╔══██╗██║   ██║
    ██║  ██║███████╗   ██║   ██║  ██║╚██████╔╝
    ╚═╝  ╚═╝╚══════╝   ╚═╝   ╚═╝  ╚═╝ ╚═════╝
      </div>
      <p class="logo-text">LEARNING ARCADE</p>
    </div>

    <div class="content">
      ${content}
    </div>

    <div class="footer">
      <div class="footer-links">
        <a href="\${appUrl}/settings/notifications" class="footer-link">Notification Settings</a>
        <span style="color: #333;">|</span>
        <a href="\${appUrl}/help" class="footer-link">Help Center</a>
      </div>
      <p class="footer-text">© 2024 Retro Learning Arcade. All rights reserved.</p>
      <p class="footer-text">Press START to continue your learning journey!</p>
    </div>
  </div>
</body>
</html>
`
