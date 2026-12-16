import { asyncHandler } from '../utils/asyncHandler.js';
import { ok } from '../utils/response.js';
import * as service from '../services/profileService.js';
import { audit } from '../middleware/audit.js';
export const get = asyncHandler(async (_req, res) => ok(res, await service.get(), 'Profile retrieved successfully'));
export const socialLinks = asyncHandler(async (_req, res) => ok(res, await service.socialLinks(), 'Social links retrieved successfully'));
export const update = asyncHandler(async (req, res) => { const p = await service.update(req.body); audit(req, 'UPDATE', 'Profile', 1, Object.keys(req.body).join(',')); ok(res, p, 'Profile updated successfully'); });
