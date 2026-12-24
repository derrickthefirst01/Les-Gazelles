const TOKEN_KEY = 'lg_admin_token';
const EMAIL_KEY = 'lg_admin_email';

export function getToken() {
  try {
    return window.localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function getAdminEmail() {
  try {
    return window.localStorage.getItem(EMAIL_KEY) || '';
  } catch {
    return '';
  }
}

export function saveSession(token, email) {
  try {
    window.localStorage.setItem(TOKEN_KEY, token);
    if (email) window.localStorage.setItem(EMAIL_KEY, email);
  } catch {
    // Storage can be unavailable in private browsing; the session then lasts for this tab only.
  }
}

export function clearSession() {
  try {
    window.localStorage.removeItem(TOKEN_KEY);
    window.localStorage.removeItem(EMAIL_KEY);
  } catch {
    // Ignore storage errors.
  }
}

export function isSessionValid(token = getToken()) {
  if (!token) return false;
  try {
    const [, payload] = token.split('.');
    const decoded = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));
    if (!decoded.exp) return true;
    return decoded.exp * 1000 > Date.now() + 5000;
  } catch {
    return false;
  }
}
