export const API_URL = import.meta.env.VITE_API_URL || '';
export const CV_URL = import.meta.env.VITE_CV_URL || '/Waqas_Aziz_CV.pdf';
export const EMAIL = import.meta.env.VITE_EMAIL || '';
export const SOCIALS = [
  { key: 'github', label: 'GitHub', url: import.meta.env.VITE_GITHUB_URL },
  { key: 'linkedin', label: 'LinkedIn', url: import.meta.env.VITE_LINKEDIN_URL },
  { key: 'email', label: 'Email', url: EMAIL ? `mailto:${EMAIL}` : '' },
].filter((s) => s.url);
