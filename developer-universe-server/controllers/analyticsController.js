import { asyncHandler } from '../utils/asyncHandler.js';
import { ok } from '../utils/response.js';
import * as service from '../services/analyticsService.js';
export const pageView = asyncHandler(async (req, res) => { await service.recordPageView(req.body.path, req.body.referrer, req.get('user-agent') || ''); res.status(204).end(); });
export const overview = asyncHandler(async (_req, res) => ok(res, await service.overview(), 'Analytics overview retrieved successfully'));
export const pages = asyncHandler(async (_req, res) => ok(res, await service.pages(), 'Page analytics retrieved successfully'));
export const recent = asyncHandler(async (_req, res) => ok(res, await service.recent(), 'Recent visits retrieved successfully'));
