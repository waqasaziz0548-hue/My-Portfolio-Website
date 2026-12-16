import { db } from '../config/database.js';
// Table/column names come only from the constants passed by each repository file (never from requests);
// every value is bound as a parameter.
export function crudRepository({ table, idCol, columns, orderBy, visibleCol, touchCol }) {
  const pick = (data) => columns.filter((c) => data[c] !== undefined);
  return {
    idCol,
    async list({ onlyVisible = true } = {}) {
      const where = visibleCol && onlyVisible ? ` WHERE ${visibleCol} = 1` : '';
      return (await db.query(`SELECT * FROM dbo.${table}${where} ORDER BY ${orderBy}`)).recordset;
    },
    async get(id) { return (await db.query(`SELECT * FROM dbo.${table} WHERE ${idCol} = @id`, { id })).recordset[0]; },
    async create(data) {
      const cols = pick(data); if (!cols.length) throw new Error('No columns to insert');
      const params = Object.fromEntries(cols.map((c) => [c, data[c]]));
      return (await db.query(`INSERT INTO dbo.${table} (${cols.join(', ')}) OUTPUT INSERTED.* VALUES (${cols.map((c) => '@' + c).join(', ')})`, params)).recordset[0];
    },
    async update(id, data) {
      const cols = pick(data); if (!cols.length) return this.get(id);
      const sets = cols.map((c) => `${c} = @${c}`).concat(touchCol ? [`${touchCol} = SYSUTCDATETIME()`] : []).join(', ');
      const params = { id, ...Object.fromEntries(cols.map((c) => [c, data[c]])) };
      return (await db.query(`UPDATE dbo.${table} SET ${sets} OUTPUT INSERTED.* WHERE ${idCol} = @id`, params)).recordset[0];
    },
    async remove(id) { return (await db.query(`DELETE FROM dbo.${table} WHERE ${idCol} = @id`, { id })).rowsAffected[0] > 0; },
  };
}
