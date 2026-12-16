import { asyncHandler } from '../utils/asyncHandler.js';
import { ok } from '../utils/response.js';
import * as repo from '../repositories/settingsRepository.js';
import { clearKnowledgeCache } from '../services/knowledgeService.js';
import { audit } from '../middleware/audit.js';
import { toApiList } from '../models/mapper.js';
export const list = asyncHandler(async (_req, res) => ok(res, toApiList(await repo.all()), 'Settings retrieved successfully'));
export const update = asyncHandler(async (req, res) => { await repo.upsert(Object.entries(req.body)); clearKnowledgeCache(); audit(req, 'UPDATE', 'Settings', null, Object.keys(req.body).join(',')); ok(res, toApiList(await repo.all()), 'Settings updated successfully'); });
export const auditLogs = asyncHandler(async (_req, res) => ok(res, toApiList(await repo.auditLogs()), 'Audit log retrieved successfully'));
