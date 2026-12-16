import { ApiError } from '../utils/ApiError.js';
import { toDb } from '../models/mapper.js';
export function crudService(repo, label) {
  const missing = () => new ApiError(404, `${label} not found`);
  return {
    list: (opts) => repo.list(opts),
    async get(id) { const r = await repo.get(id); if (!r) throw missing(); return r; },
    create: (data) => repo.create(toDb(data)),
    async update(id, data) { const r = await repo.update(id, toDb(data)); if (!r) throw missing(); return r; },
    async remove(id) { if (!(await repo.remove(id))) throw missing(); },
  };
}
