import crypto from "crypto";
import transporter, { accountEmail } from "../config/nodemailer.js";

export const sendVerificationEmail = async (user) => {
  const token = crypto.randomBytes(32).toString("hex");
  user.verificationToken = token;
  await user.save();

  const verificationLink = `http://localhost:3000/api/auth/verify-email?token=${token}&email=${user.email}`;

  const mailOptions = {
    from: accountEmail,
    to: user.email,
    subject: "Email Confirmation",
    html: `
      <p>سلام ${user.email},</p>
      <p>برای تایید ایمیل روی لینک زیر کلیک کن:</p>
      <a href="${verificationLink}">${verificationLink}</a>
    `,
  };

  await transporter.sendMail(mailOptions);
};

export const sendResetPasswordEmail = async (user) => {
  const token = crypto.randomBytes(32).toString("hex");
  user.resetPasswordToken = token;
  user.resetPasswordExpires = Date.now() + 1000 * 60 * 15;
  await user.save();

  const resetLink = `http://localhost:3000/api/auth/reset-password?token=${token}&email=${user.email}`;

  const mailOptions = {
    from: accountEmail,
    to: user.email,
    subject: "Password Reset",
    html: `
      <p>برای تغییر پسورد روی لینک زیر کلیک کن:</p>
      <a href="${resetLink}">${resetLink}</a>
    `,
  };

  await transporter.sendMail(mailOptions);
};
