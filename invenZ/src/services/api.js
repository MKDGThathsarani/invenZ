// src/services/api.js
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // ✅ Prevent 304 Not Modified empty response
    if (config.method === 'get') {
      config.params = {
        ...config.params,
        _t: Date.now()  // cache-busting timestamp
      };
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const isLoginPage = window.location.pathname === '/login' ||
                          window.location.pathname === '/register';
      if (!isLoginPage) {
        localStorage.removeItem('token');
        localStorage.removeItem('auth_user');
        window.location.href = '/login';
      }
    }

    if (!error.response) {
      console.error('Network Error:', error.message);
      return Promise.reject({
        message: 'Network error. Please check your connection.'
      });
    }

    return Promise.reject(error);
  }
);

export default api;