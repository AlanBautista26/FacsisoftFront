export function getAuthToken() {
  try {
    const token = localStorage.getItem('auth_token');
    const type = localStorage.getItem('auth_token_type') || 'Bearer';
    return token ? `${type} ${token}` : null;
  } catch {
    return null;
  }
}

export function authHeaders(extra?: HeadersInit): HeadersInit {
  const h: Record<string, string> = { Accept: 'application/json' };
  const auth = getAuthToken();
  if (auth) h['Authorization'] = auth;
  return { ...(extra || {}), ...h };
}
