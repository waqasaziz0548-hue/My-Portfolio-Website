import { asyncHandler } from '../utils/asyncHandler.js';
import { ok } from '../utils/response.js';
import * as service from '../services/aiService.js';
export const chat = asyncHandler(async (req, res) => ok(res, await service.chat({ ...req.body, visitor: service.visitorId(req.ip, req.get('user-agent')) }), 'Reply generated successfully'));
export const getConversation = asyncHandler(async (req, res) => ok(res, await service.getConversation(req.params.sessionId), 'Conversation retrieved successfully'));
export const deleteConversation = asyncHandler(async (req, res) => { await service.deleteConversation(req.params.sessionId); ok(res, null, 'Conversation deleted successfully'); });
export const stats = asyncHandler(async (_req, res) => ok(res, await service.stats(), 'AI usage statistics retrieved successfully'));
