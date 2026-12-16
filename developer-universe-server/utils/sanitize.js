export const clean = (s) => String(s).replace(/<[^>]*>/g, '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
export const oneLine = (s) => clean(s).replace(/[\r\n\t]+/g, ' ');
export const escapeLike = (s) => String(s).replace(/[%_\[]/g, '[$&]');
export const slugify = (s) => String(s).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80) || 'project';
