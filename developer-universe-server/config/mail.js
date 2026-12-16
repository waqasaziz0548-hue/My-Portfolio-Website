import nodemailer from 'nodemailer';
import { env } from './env.js';
let transporter;
export const mailConfigured = () => Boolean(env.smtp.host && env.adminEmail);
export function getTransporter() {
  if (!mailConfigured()) return null;
  transporter ??= nodemailer.createTransport({
    host: env.smtp.host, port: env.smtp.port, secure: env.smtp.secure,
    auth: env.smtp.user ? { user: env.smtp.user, pass: env.smtp.password } : undefined,
  });
  return transporter;
}
