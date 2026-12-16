import path from 'node:path';
import fs from 'node:fs';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ok } from '../utils/response.js';
import { ApiError } from '../utils/ApiError.js';
import { resolveUpload, removeFile } from '../utils/files.js';
import * as profile from '../repositories/profileRepository.js';
import { audit } from '../middleware/audit.js';
export const download = asyncHandler(async (_req, res) => {
  const p = await profile.get(); const abs = resolveUpload(p?.ResumePath);
  if (!abs || !fs.existsSync(abs) || path.extname(abs) !== '.pdf') throw new ApiError(404, 'Resume is not available');
  res.set({ 'Content-Type': 'application/pdf', 'Content-Disposition': 'attachment; filename="Waqas_Aziz_CV.pdf"', 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-cache' });
  res.sendFile(abs);
});
export const upload = asyncHandler(async (req, res) => {
  const old = (await profile.get())?.ResumePath;
  const row = await profile.upsert({ ResumePath: req.uploaded[0].url });
  if (old && old !== row.ResumePath) await removeFile(old);
  audit(req, 'UPLOAD_RESUME', 'Profile', 1); ok(res, { uploaded: true }, 'Resume uploaded successfully', 201);
});
