import { asyncHandler } from '../utils/asyncHandler.js';
import { ok } from '../utils/response.js';
import { toApi, toApiList } from '../models/mapper.js';
import { audit } from '../middleware/audit.js';
export function crudController(service, entity, plural) {
  return {
    list: asyncHandler(async (req, res) => {
      const onlyVisible = !(req.admin && req.query.includeHidden === 'true'); // hidden rows only for signed-in admins
      ok(res, toApiList(await service.list({ onlyVisible })), `${plural} retrieved successfully`);
    }),
    get: asyncHandler(async (req, res) => ok(res, toApi(await service.get(req.params.id)), `${entity} retrieved successfully`)),
    create: asyncHandler(async (req, res) => { const r = toApi(await service.create(req.body)); audit(req, 'CREATE', entity, Object.values(r)[0]); ok(res, r, `${entity} created successfully`, 201); }),
    update: asyncHandler(async (req, res) => { const r = toApi(await service.update(req.params.id, req.body)); audit(req, 'UPDATE', entity, req.params.id); ok(res, r, `${entity} updated successfully`); }),
    remove: asyncHandler(async (req, res) => { await service.remove(req.params.id); audit(req, 'DELETE', entity, req.params.id); ok(res, null, `${entity} deleted successfully`); }),
  };
}
