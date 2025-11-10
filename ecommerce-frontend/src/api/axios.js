// src/api/axios.js
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
  withCredentials: false, // change to true if you use cookies (httpOnly) for JWT
});

// Optional: request interceptor to attach token stored in localStorage
api.interceptors.request.use((config) => {
  const raw = localStorage.getItem('token'); // or use a secure storage strategy
  if (raw) {
    config.headers.Authorization = `Bearer ${raw}`;
  }
  return config;
}, (error) => Promise.reject(error));

export default api;
