// Replace src/services/api.js in the React app with this file.
import axios from 'axios';
import { API_URL } from '../utils/env';

const client = axios.create({ baseURL: API_URL, timeout: 25000, withCredentials: true, headers: { 'Content-Type': 'application/json' } });
const fail = (e) => {
  if (!API_URL) throw new Error('The backend URL is not configured (VITE_API_URL).');
  const d = e.response?.data;
  throw new Error(d?.errors?.[0]?.message || d?.message || 'Could not reach the server. Please try again.');
};

export const sendContact = (payload) => client.post('/contact', payload).then((r) => r.data).catch(fail);

export const askAssistant = async (message) => {
  try {
    const sessionId = sessionStorage.getItem('du-session') || undefined;
    const { data } = await client.post('/ai/chat', { message, sessionId });
    sessionStorage.setItem('du-session', data.data.sessionId);
    return { reply: data.data.reply };   // AIChatWindow reads r.reply
  } catch (e) { return fail(e); }
};

// Optional privacy-friendly analytics: path + referrer host only.
export const trackPageView = (path) => client.post('/analytics/page-view', { path, referrer: document.referrer || undefined }).catch(() => {});
