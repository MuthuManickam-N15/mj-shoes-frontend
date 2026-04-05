/**
 * authService.js
 * Phase 3: mock login/register (no backend needed)
 * Phase 5: replace bodies with real fetch() calls to FastAPI /auth routes
 */

const BASE = import.meta.env.VITE_API_URL || '';

export async function loginApi(email, password) {
  // Phase 5:
  const res = await fetch(`${BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) throw new Error('Invalid credentials');
  const data = await res.json();
  localStorage.setItem('mj_token', data.access_token);
  return data.user;

  // Phase 3 mock:
  //return { id: 1, name: email.split('@')[0], email };
}

export async function registerApi(name, email, password) {
  // Phase 5:
  const res = await fetch(`${BASE}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password }),
  });
  if (!res.ok) throw new Error('Registration failed');
  return res.json();

  // return { id: Date.now(), name, email };
}

export function getToken() {
  return localStorage.getItem('mj_token');
}

export function clearToken() {
  localStorage.removeItem('mj_token');
}
