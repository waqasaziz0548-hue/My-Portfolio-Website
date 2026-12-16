export const ok = (res, data = null, message = 'Success', status = 200, pagination) =>
  res.status(status).json({ success: true, message, data, ...(pagination ? { pagination } : {}) });
export const parsePage = (q) => {
  const page = Math.max(1, Number(q.page) || 1); const limit = Math.min(50, Math.max(1, Number(q.limit) || 10));
  return { page, limit, offset: (page - 1) * limit };
};
