import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Attach token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('geoscope_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auth
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
};

// News
export const newsAPI = {
  getArticles: (params) => api.get('/news', { params }),
  getArticle: (id) => api.get(`/news/${id}`),
  toggleBookmark: (id) => api.post(`/news/${id}/bookmark`),
  getBookmarks: () => api.get('/news/bookmarks'),
};

// Conflicts
export const conflictAPI = {
  getAll: (params) => api.get('/conflicts', { params }),
  getOne: (id) => api.get(`/conflicts/${id}`),
};

// Dashboard
export const dashboardAPI = {
  getStats: () => api.get('/dashboard/stats'),
  getAlerts: () => api.get('/dashboard/alerts'),
  getHotspots: () => api.get('/dashboard/hotspots'),
};

export default api;
