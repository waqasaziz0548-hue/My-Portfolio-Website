
import { getTransporter } from '../config/mail.js';
import { env } from '../config/env.js';
import { logger } from '../utils/logger.js';

export async function sendContactNotification(m) {
  const t = getTransporter();

  if (!t) {
    logger.warn('SMTP not configured; contact notification email skipped');
    return false;
  }

  await t.sendMail({
    from: {
      name: 'Developer Universe',
      address: env.smtp.user || env.adminEmail,
    },
    to: env.adminEmail,
    replyTo: {
      name: m.FullName.replace(/["<>]/g, ''),
      address: m.Email,
    },
    subject: `[Portfolio] ${m.Subject}`,
    text: `New message from your portfolio\n\nName: ${m.FullName}\nEmail: ${m.Email}\n\n${m.Message}\n`,
  });

  return true;
}

export async function sendContactReply(m, replyText) {
  const t = getTransporter();

  if (!t) {
    throw new Error('SMTP is not configured. Cannot send the reply.');
  }

  const safeName = String(m.FullName || 'there').replace(/[\r\n<>]/g, '').trim();
  const safeSubject = String(m.Subject || 'Your message').replace(/[\r\n]/g, '').trim();

  await t.sendMail({
    from: {
      name: 'Developer Universe',
      address: env.smtp.user || env.adminEmail,
    },
    to: m.Email,
    replyTo: env.adminEmail,
    subject: `Re: ${safeSubject}`,
    text: `Hello ${safeName},\n\n${replyText}\n\nBest regards,\nDeveloper Universe`,
  });

  return true;
}
