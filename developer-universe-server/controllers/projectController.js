import { asyncHandler } from '../utils/asyncHandler.js';
import { ok, parsePage } from '../utils/response.js';
import * as service from '../services/projectService.js';
import { audit } from '../middleware/audit.js';
export const list = asyncHandler(async (req, res) => {
  const page = parsePage(req.query); const { items, total } = await service.list(req.query, page);
  ok(res, items, 'Projects retrieved successfully', 200, { page: page.page, limit: page.limit, total });
});
export const featured = asyncHandler(async (_req, res) => ok(res, await service.featured(), 'Featured projects retrieved successfully'));
export const getBySlug = asyncHandler(async (req, res) => ok(res, await service.getBySlug(req.params.slug), 'Project retrieved successfully'));
export const create = asyncHandler(async (req, res) => { const p = await service.create(req.body); audit(req, 'CREATE', 'Project', p.projectId, p.projectName); ok(res, p, 'Project created successfully', 201); });
export const update = asyncHandler(async (req, res) => { const p = await service.update(req.params.id, req.body); audit(req, 'UPDATE', 'Project', req.params.id); ok(res, p, 'Project updated successfully'); });
export const remove = asyncHandler(async (req, res) => { await service.remove(req.params.id); audit(req, 'DELETE', 'Project', req.params.id); ok(res, null, 'Project deleted successfully'); });
export const addImages = asyncHandler(async (req, res) => { const r = await service.addImages(req.params.id, req.uploaded, req.body?.caption); audit(req, 'UPLOAD_IMAGES', 'Project', req.params.id, `${r.length} file(s)`); ok(res, r, 'Images uploaded successfully', 201); });
export const setThumbnail = asyncHandler(async (req, res) => { const p = await service.setThumbnail(req.params.id, req.uploaded[0]); audit(req, 'UPLOAD_THUMBNAIL', 'Project', req.params.id); ok(res, p, 'Thumbnail updated successfully'); });
export const deleteImage = asyncHandler(async (req, res) => { await service.deleteImage(req.params.id, req.params.imageId); audit(req, 'DELETE_IMAGE', 'Project', req.params.id, `image ${req.params.imageId}`); ok(res, null, 'Image deleted successfully'); });
