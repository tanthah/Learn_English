// backend/src/services/emailService.js
import { transporter } from "../config/email.js";

export const sendOTPEmail = async (email, otp, purpose = "verification") => {
  try {
    const subjects = {
      verification: "Verify Your Email - English Learning App",
      reset: "Reset Your Password - English Learning App",
      change: "Change Password Confirmation",
    };

    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #4A90E2; color: white; padding: 20px; text-align: center; }
            .content { padding: 30px; background: #f9f9f9; }
            .otp-box { background: #fff; border: 2px dashed #4A90E2; padding: 20px; text-align: center; margin: 20px 0; }
            .otp-code { font-size: 32px; font-weight: bold; color: #4A90E2; letter-spacing: 5px; }
            .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🎓 English Learning App</h1>
            </div>
            <div class="content">
              <h2>Your OTP Code</h2>
              <p>Hello!</p>
              <p>Your OTP code for ${purpose} is:</p>
              <div class="otp-box">
                <div class="otp-code">${otp}</div>
              </div>
              <p><strong>This code will expire in 10 minutes.</strong></p>
              <p>If you didn't request this code, please ignore this email.</p>
            </div>
            <div class="footer">
              <p>English Learning App - Learn English with AI</p>
              <p>© ${new Date().getFullYear()} All rights reserved.</p>
            </div>
          </div>
        </body>
      </html>
    `;

    await transporter.sendMail({
      from: `"English Learning App" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: subjects[purpose] || subjects.verification,
      html: htmlContent,
    });

    return { success: true };
  } catch (error) {
    console.error("Email sending error:", error);
    return { success: false, error: error.message };
  }
};

export const sendWelcomeEmail = async (email, name) => {
  try {
    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <body style="font-family: Arial, sans-serif;">
          <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
            <h1 style="color: #4A90E2;">Welcome to English Learning App! 🎉</h1>
            <p>Hi ${name},</p>
            <p>Thank you for joining our English learning community!</p>
            <p>Here's what you can do:</p>
            <ul>
              <li>💬 Chat with AI to practice conversation</li>
              <li>🎤 Practice pronunciation with voice recognition</li>
              <li>📚 Learn vocabulary and grammar</li>
              <li>🎭 Role-play scenarios for real-life situations</li>
            </ul>
            <p>Happy learning!</p>
            <p>Best regards,<br>English Learning Team</p>
          </div>
        </body>
      </html>
    `;

    await transporter.sendMail({
      from: `"English Learning App" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Welcome to English Learning App! 🎓",
      html: htmlContent,
    });

    return { success: true };
  } catch (error) {
    console.error("Welcome email error:", error);
    return { success: false, error: error.message };
  }
};