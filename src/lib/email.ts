import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendPasswordResetEmail(email: string, token: string) {
  const resetUrl = `${process.env.AUTH_URL}/reset-password?token=${token}`;

  try {
    await resend.emails.send({
      from: process.env.EMAIL_FROM || "onboarding@resend.dev",
      to: email,
      subject: "Reset your password - Arcade LMS",
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body {
                background-color: #050508;
                color: #ffffff;
                font-family: 'Inter', sans-serif;
                padding: 20px;
              }
              .container {
                max-width: 600px;
                margin: 0 auto;
                background-color: #0a0a0f;
                border: 2px solid #00ffff;
                padding: 40px;
              }
              h1 {
                color: #00ffff;
                text-align: center;
                font-size: 24px;
                margin-bottom: 20px;
              }
              p {
                line-height: 1.6;
                margin-bottom: 20px;
              }
              .button {
                display: inline-block;
                background-color: #00ffff;
                color: #0a0a0f;
                padding: 12px 24px;
                text-decoration: none;
                font-weight: bold;
                margin: 20px 0;
              }
              .footer {
                margin-top: 30px;
                font-size: 12px;
                color: #888888;
              }
            </style>
          </head>
          <body>
            <div class="container">
              <h1>PASSWORD RESET</h1>
              <p>You requested to reset your password for your Arcade LMS account.</p>
              <p>Click the button below to reset your password. This link will expire in 1 hour.</p>
              <p style="text-align: center;">
                <a href="${resetUrl}" class="button">RESET PASSWORD</a>
              </p>
              <p>If you didn't request this, you can safely ignore this email.</p>
              <div class="footer">
                <p>This email was sent by Arcade LMS. Please do not reply to this email.</p>
              </div>
            </div>
          </body>
        </html>
      `,
    });

    return { success: true };
  } catch (error) {
    console.error("Failed to send email:", error);
    return { success: false, error: "Failed to send email" };
  }
}
