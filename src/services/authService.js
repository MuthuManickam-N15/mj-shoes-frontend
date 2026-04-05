/**
 * authService.js  ← REPLACE src/services/authService.js in your frontend
 * Calls the real Express + Supabase backend
 * Make sure frontend .env has: VITE_API_URL=http://localhost:5000
 */

const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const apiFetch = async (url, options = {}) => {
  const token = localStorage.getItem('mj_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };
  const res  = await fetch(`${BASE}${url}`, { ...options, headers });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
};

export async function loginApi(email, password) {
  const data = await apiFetch('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  if (data.token) localStorage.setItem('mj_token', data.token);
  return data.user;
}

export async function registerApi(name, email, password) {
  const data = await apiFetch('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password }),
  });
  if (data.token) localStorage.setItem('mj_token', data.token);
  return data.user;
}

export async function getMeApi() {
  const data = await apiFetch('/api/auth/me');
  return data.user;
}

export function getToken()   { return localStorage.getItem('mj_token'); }
export function clearToken() { localStorage.removeItem('mj_token'); }
