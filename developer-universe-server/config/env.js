import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const e = process.env;
const bool = (v, d = false) => (v === undefined || v === '' ? d : ['1', 'true', 'yes'].includes(String(v).toLowerCase()));

export const env = {
  root,
  uploadsDir: path.join(root, 'uploads'),
  logsDir: path.join(root, 'logs'),
  port: Number(e.PORT) || 5000,
  nodeEnv: e.NODE_ENV || 'development',
  frontendUrls: (e.FRONTEND_URL || 'http://localhost:5173').split(',').map((s) => s.trim()).filter(Boolean),
  trustProxy: bool(e.TRUST_PROXY),
  db: {
    server: e.DB_SERVER || 'localhost', port: Number(e.DB_PORT) || 1433, database: e.DB_DATABASE || 'DeveloperUniverseDB',
    user: e.DB_USER, password: e.DB_PASSWORD, encrypt: bool(e.DB_ENCRYPT, false), trustCert: bool(e.DB_TRUST_SERVER_CERT, true),
  },
  jwtSecret: e.JWT_SECRET, jwtExpires: e.JWT_EXPIRES_IN || '8h',
  cookieSecret: e.COOKIE_SECRET, cookieSameSite: e.COOKIE_SAMESITE || 'lax',
  ai: {
    key: e.AI_API_KEY, model: e.AI_MODEL || 'gpt-4o-mini',
    baseUrl: (e.AI_BASE_URL || 'https://api.openai.com/v1').replace(/\/$/, ''), retentionDays: Number(e.AI_RETENTION_DAYS) || 30,
  },
  smtp: { host: e.SMTP_HOST, port: Number(e.SMTP_PORT) || 587, user: e.SMTP_USER, password: e.SMTP_PASSWORD, secure: bool(e.SMTP_SECURE) },
  adminEmail: e.ADMIN_EMAIL,
  analyticsRetentionDays: Number(e.ANALYTICS_RETENTION_DAYS) || 365,
  get isProd() { return this.nodeEnv === 'production'; },
};

export function assertDbEnv() {
  const missing = ['DB_USER', 'DB_PASSWORD'].filter((k) => !process.env[k]);
  if (missing.length) { console.error(`Missing required env vars: ${missing.join(', ')} (copy .env.example to .env)`); process.exit(1); }
}
export function assertEnv() {
  const missing = ['DB_USER', 'DB_PASSWORD', 'JWT_SECRET', 'COOKIE_SECRET'].filter((k) => !process.env[k]);
  if (missing.length) throw new Error(`Missing required env vars: ${missing.join(', ')}`);
  if (process.env.JWT_SECRET.length < 32 || process.env.COOKIE_SECRET.length < 32) throw new Error('JWT_SECRET and COOKIE_SECRET must be at least 32 characters');
}
