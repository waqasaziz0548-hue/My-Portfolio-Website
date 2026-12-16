import fs from 'node:fs';
import path from 'node:path';
import { env } from '../config/env.js';
let stream;
const write = (level, msg, meta) => {
  const line = JSON.stringify({ t: new Date().toISOString(), level, msg, ...(meta ? { meta } : {}) });
  if (env.nodeEnv !== 'test') console[level === 'error' ? 'error' : 'log'](line);
  if (env.nodeEnv === 'test') return;
  try { fs.mkdirSync(env.logsDir, { recursive: true }); stream ??= fs.createWriteStream(path.join(env.logsDir, 'app.log'), { flags: 'a' }); stream.write(line + '\n'); } catch { /* logging must never crash the app */ }
};
export const logger = { info: (m, x) => write('info', m, x), warn: (m, x) => write('warn', m, x), error: (m, x) => write('error', m, x) };
