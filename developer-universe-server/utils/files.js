import fs from 'node:fs/promises';
import path from 'node:path';
import { env } from '../config/env.js';
const SIG = {
  pdf: (b) => b.subarray(0, 4).toString('latin1') === '%PDF',
  png: (b) => b.subarray(0, 4).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47])),
  jpg: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff,
  webp: (b) => b.subarray(0, 4).toString('latin1') === 'RIFF' && b.subarray(8, 12).toString('latin1') === 'WEBP',
};
export async function hasValidSignature(filePath, ext) {
  const fh = await fs.open(filePath, 'r');
  try { const buf = Buffer.alloc(12); await fh.read(buf, 0, 12, 0); return SIG[ext]?.(buf) ?? false; } finally { await fh.close(); }
}
export function resolveUpload(rel) {
  if (!rel) return null;
  const abs = path.resolve(env.uploadsDir, String(rel).replace(/^\/?uploads\//, ''));
  return abs.startsWith(env.uploadsDir + path.sep) ? abs : null; // blocks path traversal
}
export async function removeFile(rel) { const abs = resolveUpload(rel); if (abs) await fs.unlink(abs).catch(() => {}); }
