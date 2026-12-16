import crypto from 'node:crypto';
import { ApiError } from '../utils/ApiError.js';
import { slugify } from '../utils/sanitize.js';
import { removeFile } from '../utils/files.js';
import { toApi, toDb } from '../models/mapper.js';
import { projectToApi } from '../models/project.js';
import * as repo from '../repositories/projectRepository.js';

const missing = () => new ApiError(404, 'Project not found');
function normalise(data) {
  const { techStack, ...rest } = data;
  if (techStack) { const s = techStack.join(','); if (s.length > 500) throw new ApiError(400, 'Validation failed', [{ field: 'techStack', message: 'Combined tech stack is too long (max 500 characters)' }]); rest.techStack = s; }
  return rest;
}
export async function list(query, page) { const { rows, total } = await repo.search(query, page); return { items: rows.map((r) => projectToApi(r)), total }; }
export const featured = async () => (await repo.featured()).map((r) => projectToApi(r));
export async function getBySlug(slug) { const p = await repo.bySlug(slug); if (!p) throw missing(); return projectToApi(p, await repo.images(p.ProjectId)); }
export async function create(data) {
  const row = toDb(normalise(data));
  let slug = data.slug || slugify(data.projectName);
  if (await repo.slugExists(slug)) { if (data.slug) throw new ApiError(409, 'That slug is already in use'); slug += `-${crypto.randomBytes(2).toString('hex')}`; }
  row.Slug = slug; return projectToApi(await repo.create(row), []);
}
export async function update(id, data) { const p = await repo.update(id, toDb(normalise(data))); if (!p) throw missing(); return projectToApi(p, await repo.images(id)); }
export async function remove(id) {
  const p = await repo.byId(id); if (!p) throw missing();
  const imgs = await repo.images(id);
  await repo.remove(id);
  await Promise.all([removeFile(p.ThumbnailPath), ...imgs.map((i) => removeFile(i.ImagePath))]);
}
export async function addImages(id, uploaded, caption) {
  if (!(await repo.byId(id))) { await Promise.all(uploaded.map((u) => removeFile(u.url))); throw missing(); }
  return (await repo.addImages(id, uploaded.map((u) => ({ ...u, caption })))).map(toApi);
}
export async function setThumbnail(id, uploaded) {
  const old = await repo.byId(id); if (!old) { await removeFile(uploaded.url); throw missing(); }
  const p = await repo.setThumbnail(id, uploaded.url); await removeFile(old.ThumbnailPath); return projectToApi(p);
}
export async function deleteImage(id, imageId) {
  const img = await repo.imageById(id, imageId); if (!img) throw new ApiError(404, 'Image not found');
  await repo.removeImage(imageId); await removeFile(img.ImagePath);
}
