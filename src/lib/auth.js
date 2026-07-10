export const API = 'https://moon-line-payments-worker.alixlash.workers.dev';

export function getToken() {
  return localStorage.getItem('ml_token');
}

export function getUsuario() {
  const u = localStorage.getItem('ml_usuario');
  return u ? JSON.parse(u) : null;
}

export function cerrarSesion() {
  localStorage.removeItem('ml_token');
  localStorage.removeItem('ml_usuario');
  window.location.href = '/login';
}

export function verificarSesion() {
  const token = getToken();
  if (!token) {
    window.location.href = '/login';
    return false;
  }
  return true;
}

export async function apiFetch(path, options = {}) {
  const token = getToken();
  const res = await fetch(API + path, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
      ...(options.headers || {})
    }
  });

  if (res.status === 401) {
    cerrarSesion();
    return null;
  }

  return res;
}