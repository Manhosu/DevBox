import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('devbox_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('devbox_token');
      localStorage.removeItem('devbox_user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  
  register: (email: string, password: string, name: string) =>
    api.post('/auth/register', { email, password, name }),
};

// Tools API
export const toolsAPI = {
  getAll: () => api.get('/tools'),
  getFavorites: () => api.get('/tools/favorites'),
  toggleFavorite: (toolId: string) => api.post(`/tools/favorites/${toolId}`),
};

// Templates API
export const templatesAPI = {
  getAll: (category?: string) => 
    api.get('/templates', category ? { params: { category } } : {}),
  
  getById: (id: string) => api.get(`/templates/${id}`),
};

// Projects API
export const projectsAPI = {
  getAll: () => api.get('/projects'),
  create: (name: string, replitUrl: string) =>
    api.post('/projects', { name, replitUrl }),
  updateDeployStatus: (id: string, deployStatus: string) =>
    api.patch(`/projects/${id}/deploy`, { deployStatus }),
};