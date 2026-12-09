
import nodemailer from "nodemailer";
import { EMAIL_USER, EMAIL_APP_PASSWORD } from "../config/env.js";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: EMAIL_USER,
    pass: EMAIL_APP_PASSWORD,
  },
});

/**
 * Generate a random 6-digit OTP string.
 */
export function generateOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

/**
 * Send a verification email with the OTP code.
 */
export async function sendVerificationEmail(to, otp) {
  const html = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 32px 24px; background: #ffffff; border-radius: 12px; border: 1px solid #e5e7eb;">
      <div style="text-align: center; margin-bottom: 24px;">
        <h1 style="margin: 0; font-size: 24px; color: #1e293b;">Physimetric</h1>
        <p style="margin: 4px 0 0; font-size: 14px; color: #64748b;">Email Verification</p>
      </div>

      <div style="background: linear-gradient(135deg, #4FC3F7 0%, #A5D6A7 100%); border-radius: 10px; padding: 24px; text-align: center; margin-bottom: 24px;">
        <p style="margin: 0 0 12px; font-size: 14px; color: #ffffff;">Your verification code is:</p>
        <div style="font-size: 36px; font-weight: 700; letter-spacing: 8px; color: #ffffff; background: rgba(255,255,255,0.2); border-radius: 8px; padding: 12px 20px; display: inline-block;">
          ${otp}
        </div>
      </div>

      <p style="font-size: 14px; color: #475569; line-height: 1.6; margin: 0 0 16px;">
        Enter this code in the app to verify your email address. This code will expire in <strong>10 minutes</strong>.
      </p>

      <p style="font-size: 12px; color: #94a3b8; line-height: 1.5; margin: 0; border-top: 1px solid #e5e7eb; padding-top: 16px;">
        If you didn't create a Physimetric account, you can safely ignore this email.
      </p>
    </div>
  `;

  await transporter.sendMail({
    from: `"Physimetric" <${EMAIL_USER}>`,
    to,
    subject: "Physimetric — Verify Your Email",
    html,
  });
}
