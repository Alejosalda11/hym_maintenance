import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Request interceptor - Add token if it exists
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log('🔑 Token added to request:', config.url);
    } else {
      console.log('⚠️ No token found for request:', config.url);
    }
    return config;
  },
  (error) => {
    console.error('❌ Request interceptor error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor - Handle errors globally
api.interceptors.response.use(
  (response) => {
    console.log('✅ API Response:', response.config.url, response.status);
    return response;
  },
  (error) => {
    if (error.response) {
      // Server error (4xx, 5xx)
      console.error('❌ API Error:', {
        url: error.config?.url,
        status: error.response.status,
        data: error.response.data
      });
      
      // Don't auto-redirect on 401 - let components handle it
      // This prevents the redirect loop
      if (error.response.status === 401) {
        console.warn('⚠️ Unauthorized request - token may be invalid or expired');
        // Only clear token if it's truly invalid (not just a bad login attempt)
        if (error.config?.url !== '/auth/login' && error.config?.url !== '/auth/register') {
          console.log('🗑️ Clearing invalid token');
          localStorage.removeItem('token');
          localStorage.removeItem('user');
        }
      }
    } else if (error.request) {
      // Network error
      console.error('❌ Network Error:', error.message);
    } else {
      // Other error
      console.error('❌ Error:', error.message);
    }
    return Promise.reject(error);
  }
);

export default api;