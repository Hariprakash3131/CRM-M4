// Shared Axios client. In the team repo this comes from Karpaganadhan's login module;
// it adds the JWT and the company header to every call.
import axios from 'axios';
import { mockAdapter } from './mock';

const useMock = String(import.meta.env.VITE_USE_MOCK ?? 'true') === 'true';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 20000,
  ...(useMock ? { adapter: mockAdapter } : {}),
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// One readable message for every failed call (no technical text on screen).
export function errorText(err, fallback = 'Something went wrong. Please try again.') {
  const d = err?.response?.data;
  if (typeof d?.detail === 'string') return d.detail;
  if (typeof d?.message === 'string') return d.message;
  if (err?.code === 'ECONNABORTED') return 'The server is taking too long. Check your connection and try again.';
  if (!err?.response) return 'No connection to the server. Check your internet and try again.';
  return fallback;
}
