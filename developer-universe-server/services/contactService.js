
import { ApiError } from '../utils/ApiError.js';
import { toApi } from '../models/mapper.js';
import * as repo from '../repositories/contactRepository.js';
import {
  sendContactNotification,
  sendContactReply,
} from './mailService.js';
import { logger } from '../utils/logger.js';

export async function submit(data) {
  if (data.website) return;

  if (await repo.recentDuplicate(data.email, data.message)) return;

  const saved = await repo.create({
    name: data.name,
    email: data.email,
    subject: data.subject,
    message: data.message,
  });

  sendContactNotification(saved).catch((e) =>
    logger.error('Contact email failed', { message: e.message })
  );
}

export async function list(query, page) {
  const { rows, total } = await repo.list(query, page);
  return { items: rows.map(toApi), total };
}

export async function get(id) {
  const m = await repo.get(id);
  if (!m) throw new ApiError(404, 'Message not found');
  return toApi(m);
}

export async function setStatus(id, status) {
  const m = await repo.setStatus(id, status);
  if (!m) throw new ApiError(404, 'Message not found');
  return toApi(m);
}

export async function replyToMessage(id, replyText) {
  const message = await repo.get(id);

  if (!message) {
    throw new ApiError(404, 'Message not found');
  }

  // Send the email first. If sending fails, do not change the status.
  await sendContactReply(message, replyText);

  const updated = await repo.setStatus(id, 'Replied');

  if (!updated) {
    throw new ApiError(404, 'Message not found');
  }

  return toApi(updated);
}

export async function remove(id) {
  if (!(await repo.remove(id))) {
    throw new ApiError(404, 'Message not found');
  }
}
