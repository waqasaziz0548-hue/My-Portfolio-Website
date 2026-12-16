
import axios from 'axios';
import { API_URL } from '../utils/env';

const client = axios.create({
  baseURL: API_URL,
  timeout: 25000,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach CSRF token to state-changing requests when the cookie exists.
client.interceptors.request.use((config) => {
  const method = (config.method || 'get').toLowerCase();

  if (!['get', 'head', 'options'].includes(method)) {
    const csrfCookie = document.cookie
      .split('; ')
      .find((cookie) => cookie.startsWith('csrfToken='));

    if (csrfCookie) {
      config.headers['X-CSRF-Token'] =
        decodeURIComponent(
          csrfCookie.substring('csrfToken='.length)
        );
    }
  }

  return config;
});

const fail = (e) => {
  if (!API_URL) {
    throw new Error(
      'The backend URL is not configured (VITE_API_URL).'
    );
  }

  const d = e.response?.data;

  throw new Error(
    d?.errors?.[0]?.message ||
    d?.message ||
    'Could not reach the server. Please try again.'
  );
};

// ==========================================
// PUBLIC APIs
// ==========================================

export const sendContact = (payload) =>
  client.post('/contact', payload)
    .then((r) => r.data)
    .catch(fail);

export const askAssistant = async (message) => {
  try {
    const sessionId =
      sessionStorage.getItem('du-session') || undefined;

    const { data } = await client.post('/ai/chat', {
      message,
      sessionId,
    });

    sessionStorage.setItem(
      'du-session',
      data.data.sessionId
    );

    return { reply: data.data.reply };
  } catch (e) {
    return fail(e);
  }
};

export const trackPageView = (path) =>
  client.post('/analytics/page-view', {
    path,
    referrer: document.referrer || undefined,
  }).catch(() => {});

// ==========================================
// ADMIN AUTHENTICATION APIs
// ==========================================

export const adminLogin = (email, password) =>
  client.post('/auth/login', { email, password })
    .then((r) => r.data)
    .catch(fail);

export const getAdminProfile = () =>
  client.get('/auth/me')
    .then((r) => r.data)
    .catch(fail);

export const adminLogout = () =>
  client.post('/auth/logout')
    .then((r) => r.data)
    .catch(fail);

// ==========================================
// ADMIN MESSAGE MANAGEMENT APIs
// ==========================================

export const getAdminMessages = (params = {}) =>
  client.get('/admin/messages', { params })
    .then((r) => r.data)
    .catch(fail);

export const updateAdminMessageStatus = (id, status) =>
  client.patch(`/admin/messages/${id}/status`, { status })
    .then((r) => r.data)
    .catch(fail);

export const replyAdminMessage = (id, reply) =>
  client.post(`/admin/messages/${id}/reply`, { reply })
    .then((r) => r.data)
    .catch(fail);

export const deleteAdminMessage = (id) =>
  client.delete(`/admin/messages/${id}`)
    .then((r) => r.data)
    .catch(fail);

// ==========================================
// ADMIN PROJECT MANAGEMENT APIs
// ==========================================

export const getAdminProjects = (params = {}) =>
  client.get('/projects', { params })
    .then((r) => r.data)
    .catch(fail);

export const createAdminProject = (payload) =>
  client.post('/admin/projects', payload)
    .then((r) => r.data)
    .catch(fail);

export const updateAdminProject = (id, payload) =>
  client.put(`/admin/projects/${id}`, payload)
    .then((r) => r.data)
    .catch(fail);

export const deleteAdminProject = (id) =>
  client.delete(`/admin/projects/${id}`)
    .then((r) => r.data)
    .catch(fail);

// Upload project thumbnail
export const uploadProjectThumbnail = (id, file) => {
  const formData = new FormData();
  formData.append('thumbnail', file);

  return client.put(
    `/admin/projects/${id}/thumbnail`,
    formData,
    {
      headers: { 'Content-Type': undefined },
    }
  )
    .then((r) => r.data)
    .catch(fail);
};

// Upload project gallery images
export const uploadProjectImages = (
  id,
  files,
  caption = ''
) => {
  const formData = new FormData();

  Array.from(files).forEach((file) => {
    formData.append('images', file);
  });

  if (caption) {
    formData.append('caption', caption);
  }

  return client.post(
    `/admin/projects/${id}/images`,
    formData,
    {
      headers: { 'Content-Type': undefined },
    }
  )
    .then((r) => r.data)
    .catch(fail);
};

// Public Project Details API
export const getPublicProjectBySlug = (slug) =>
  client.get(`/projects/${encodeURIComponent(slug)}`)
    .then((r) => r.data)
    .catch(fail);

// ==========================================
// ADMIN PROFILE APIs
// ==========================================

export const updateAdminProfile = (payload) =>
  client.put('/admin/profile', payload)
    .then((r) => r.data)
    .catch(fail);

export const getPortfolioProfile = () =>
  client.get('/profile')
    .then((r) => r.data)
    .catch(fail);

// ==========================================
// ADMIN ANALYTICS APIs
// ==========================================

export const getAnalyticsOverview = () =>
  client.get('/admin/analytics/overview')
    .then((r) => r.data)
    .catch(fail);

export const getAnalyticsPages = () =>
  client.get('/admin/analytics/pages')
    .then((r) => r.data)
    .catch(fail);

export const getAnalyticsRecentVisitors = () =>
  client.get('/admin/analytics/recent-visitors')
    .then((r) => r.data)
    .catch(fail);

// Default Axios client
export default client;
