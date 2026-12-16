import { db } from '../config/database.js';
export const COLUMNS = ['FullName', 'ProfessionalTitle', 'ShortBio', 'FullBio', 'Email', 'Phone', 'Location', 'University', 'Degree', 'ProfileImage', 'ResumePath', 'LinkedInURL', 'GitHubURL', 'WebsiteURL'];
export const get = async () => (await db.query('SELECT * FROM dbo.Profile WHERE ProfileId = 1')).recordset[0];
export async function upsert(data) {
  const cols = COLUMNS.filter((c) => data[c] !== undefined); if (!cols.length) return get();
  const params = Object.fromEntries(cols.map((c) => [c, data[c]]));
  const upd = await db.query(`UPDATE dbo.Profile SET ${cols.map((c) => `${c} = @${c}`).join(', ')}, UpdatedAt = SYSUTCDATETIME() OUTPUT INSERTED.* WHERE ProfileId = 1`, params);
  if (upd.recordset[0]) return upd.recordset[0];
  return (await db.query(`INSERT INTO dbo.Profile (ProfileId, ${cols.join(', ')}) OUTPUT INSERTED.* VALUES (1, ${cols.map((c) => '@' + c).join(', ')})`, params)).recordset[0];
}
