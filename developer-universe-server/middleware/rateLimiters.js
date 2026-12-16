import rateLimit from 'express-rate-limit';
import { env } from '../config/env.js';
const make = (windowMs, limit, message) => rateLimit({
  windowMs, limit, standardHeaders: true, legacyHeaders: false,
  skip: () => env.nodeEnv === 'test' && !process.env.TEST_RATE_LIMIT,
  handler: (_req, res) => res.status(429).json({ success: false, message }),
});
export const globalLimiter = make(15 * 60 * 1000, 300, 'Too many requests, please try again later');
export const loginLimiter = make(15 * 60 * 1000, 10, 'Too many login attempts, please try again later');
export const contactLimiter = make(60 * 60 * 1000, 5, 'Too many messages sent, please try again later');
export const aiLimiter = make(10 * 60 * 1000, 20, 'You are sending messages too quickly, please slow down');
export const analyticsLimiter = make(60 * 1000, 60, 'Too many requests');
export const registerLimiter = make(
  15 * 60 * 1000,
  5,
  'Too many registration attempts, please try again later'
);