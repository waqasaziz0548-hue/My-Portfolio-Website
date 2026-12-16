import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';
import multer from 'multer';
import { env } from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { hasValidSignature } from '../utils/files.js';

export const IMAGE_TYPES = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' };
export const PDF_TYPES = { 'application/pdf': 'pdf' };

// Filename is random and the extension comes from the allow-list, never from the client's filename.
export function uploader({ folder, types, maxBytes, field, multiple = false, maxCount = 5 }) {
  const dir = path.join(env.uploadsDir, folder); fs.mkdirSync(dir, { recursive: true });
  const m = multer({
    storage: multer.diskStorage({ destination: dir, filename: (_r, f, cb) => cb(null, `${crypto.randomUUID()}.${types[f.mimetype]}`) }),
    limits: { fileSize: maxBytes, files: maxCount, fields: 10 },
    fileFilter: (_r, f, cb) => (types[f.mimetype] ? cb(null, true) : cb(new ApiError(415, 'File type not allowed'))),
  });
  const verify = asyncHandler(async (req, _res, next) => {
    const files = req.files || (req.file ? [req.file] : []);
    if (!files.length) throw new ApiError(400, 'No file uploaded');
    for (const f of files) {
      if (!(await hasValidSignature(f.path, types[f.mimetype]))) {
        await Promise.all(files.map((x) => fs.promises.unlink(x.path).catch(() => {})));
        throw new ApiError(400, 'File content does not match its declared type');
      }
    }
    req.uploaded = files.map((f) => ({ url: `/uploads/${folder}/${f.filename}`, filename: f.filename }));
    next();
  });
  return [multiple ? m.array(field, maxCount) : m.single(field), verify];
}
