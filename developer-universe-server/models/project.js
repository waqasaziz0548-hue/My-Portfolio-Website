import { toApi } from './mapper.js';
export const projectToApi = (row, images) => {
  const p = toApi(row);
  p.techStack = row.TechStack ? row.TechStack.split(',').map((s) => s.trim()).filter(Boolean) : [];
  if (images) p.images = images.map(toApi);
  return p;
};
