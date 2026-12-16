import { db } from '../config/database.js';
import { escapeLike } from '../utils/sanitize.js';
export const COLUMNS = ['ProjectName', 'Slug', 'ShortDescription', 'FullDescription', 'ProblemStatement', 'Solution', 'TechStack', 'Category', 'GitHubURL', 'LiveDemoURL', 'VideoURL', 'ProjectStatus', 'IsFeatured', 'DisplayOrder'];
const LIST_COLS = 'ProjectId, ProjectName, Slug, ShortDescription, TechStack, Category, ThumbnailPath, GitHubURL, LiveDemoURL, ProjectStatus, IsFeatured, DisplayOrder, CreatedAt';

export async function search(q, { offset, limit }) {
  const where = ['1 = 1']; const p = {};
  if (q.search) { where.push('(ProjectName LIKE @s OR ShortDescription LIKE @s OR TechStack LIKE @s)'); p.s = `%${escapeLike(q.search)}%`; }
  if (q.category) { where.push('Category = @category'); p.category = q.category; }
  if (q.tech) { where.push('TechStack LIKE @tech'); p.tech = `%${escapeLike(q.tech)}%`; }
  if (q.status) { where.push('ProjectStatus = @status'); p.status = q.status; }
  if (q.featured === 'true') where.push('IsFeatured = 1');
  const w = where.join(' AND ');
  const total = (await db.query(`SELECT COUNT(*) AS total FROM dbo.Projects WHERE ${w}`, p)).recordset[0].total;
  const rows = (await db.query(`SELECT ${LIST_COLS} FROM dbo.Projects WHERE ${w} ORDER BY IsFeatured DESC, DisplayOrder ASC, CreatedAt DESC OFFSET @offset ROWS FETCH NEXT @limit ROWS ONLY`, { ...p, offset, limit })).recordset;
  return { rows, total };
}
export const featured = async () => (await db.query(`SELECT TOP 6 ${LIST_COLS} FROM dbo.Projects WHERE IsFeatured = 1 AND ProjectStatus <> 'Archived' ORDER BY DisplayOrder, CreatedAt DESC`)).recordset;
export const all = async () => (await db.query('SELECT ProjectName, ShortDescription, TechStack, ProjectStatus, GitHubURL, LiveDemoURL FROM dbo.Projects WHERE ProjectStatus <> \'Archived\' ORDER BY DisplayOrder')).recordset;
export const bySlug = async (slug) => (await db.query('SELECT * FROM dbo.Projects WHERE Slug = @slug', { slug })).recordset[0];
export const byId = async (id) => (await db.query('SELECT * FROM dbo.Projects WHERE ProjectId = @id', { id })).recordset[0];
export const slugExists = async (slug) => (await db.query('SELECT 1 AS x FROM dbo.Projects WHERE Slug = @slug', { slug })).recordset.length > 0;
export const images = async (projectId) => (await db.query('SELECT * FROM dbo.ProjectImages WHERE ProjectId = @projectId ORDER BY DisplayOrder, ImageId', { projectId })).recordset;
export async function create(data) {
  const cols = COLUMNS.filter((c) => data[c] !== undefined);
  return (await db.query(`INSERT INTO dbo.Projects (${cols.join(', ')}) OUTPUT INSERTED.* VALUES (${cols.map((c) => '@' + c).join(', ')})`, Object.fromEntries(cols.map((c) => [c, data[c]])))).recordset[0];
}
export async function update(id, data) {
  const cols = COLUMNS.filter((c) => data[c] !== undefined); if (!cols.length) return byId(id);
  return (await db.query(`UPDATE dbo.Projects SET ${cols.map((c) => `${c} = @${c}`).join(', ')}, UpdatedAt = SYSUTCDATETIME() OUTPUT INSERTED.* WHERE ProjectId = @id`, { id, ...Object.fromEntries(cols.map((c) => [c, data[c]])) })).recordset[0];
}
export const remove = async (id) => (await db.query('DELETE FROM dbo.Projects WHERE ProjectId = @id', { id })).rowsAffected[0] > 0;
export const setThumbnail = async (id, path) => (await db.query('UPDATE dbo.Projects SET ThumbnailPath = @path, UpdatedAt = SYSUTCDATETIME() OUTPUT INSERTED.* WHERE ProjectId = @id', { id, path })).recordset[0];
export const addImages = (projectId, items) => db.transaction(async (run) => {
  const out = [];
  for (const it of items) out.push((await run('INSERT INTO dbo.ProjectImages (ProjectId, ImagePath, Caption, DisplayOrder) OUTPUT INSERTED.* VALUES (@projectId, @path, @caption, ISNULL((SELECT MAX(DisplayOrder) + 1 FROM dbo.ProjectImages WHERE ProjectId = @projectId), 0))', { projectId, path: it.url, caption: it.caption ?? null })).recordset[0]);
  return out;
});
export const imageById = async (projectId, imageId) => (await db.query('SELECT * FROM dbo.ProjectImages WHERE ImageId = @imageId AND ProjectId = @projectId', { imageId, projectId })).recordset[0];
export const removeImage = async (imageId) => (await db.query('DELETE FROM dbo.ProjectImages WHERE ImageId = @imageId', { imageId })).rowsAffected[0] > 0;
