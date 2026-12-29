const BASE_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export class ApiError extends Error {
  constructor(message, status, errors = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.errors = errors;
  }
}

async function request(path, { method = 'GET', body, token, headers = {} } = {}) {
  const finalHeaders = { ...headers };
  let payload = body;

  if (body && !(body instanceof FormData)) {
    finalHeaders['Content-Type'] = 'application/json';
    payload = JSON.stringify(body);
  }

  if (token) {
    finalHeaders.Authorization = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`, { method, headers: finalHeaders, body: payload });
  } catch {
    throw new ApiError('Unable to reach the school server. Please check your connection.', 0);
  }

  const isJson = (response.headers.get('content-type') || '').includes('application/json');
  const data = isJson ? await response.json().catch(() => null) : null;

  if (!response.ok) {
    throw new ApiError(
      data?.message || 'Something went wrong. Please try again.',
      response.status,
      data?.errors || null
    );
  }

  return data;
}

async function requestBlob(path, { token } = {}) {
  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
  } catch {
    throw new ApiError('Unable to reach the school server. Please check your connection.', 0);
  }

  if (!response.ok) {
    const isJson = (response.headers.get('content-type') || '').includes('application/json');
    const data = isJson ? await response.json().catch(() => null) : null;
    throw new ApiError(data?.message || 'The file could not be downloaded.', response.status);
  }

  const disposition = response.headers.get('content-disposition') || '';
  const match = disposition.match(/filename\*?=(?:UTF-8'')?"?([^";]+)"?/i);
  const filename = match ? decodeURIComponent(match[1]) : 'download';
  return { blob: await response.blob(), filename };
}

export const photoApi = {
  list(limit = 60) {
    return request(`/api/photos?limit=${limit}`);
  },
  adminList(token) {
    return request('/api/photos/admin', { token });
  },
  create(formData, token) {
    return request('/api/photos', { method: 'POST', body: formData, token });
  },
  update(id, changes, token) {
    return request(`/api/photos/${id}`, { method: 'PATCH', body: changes, token });
  },
  replaceImage(id, formData, token) {
    return request(`/api/photos/${id}/image`, { method: 'PUT', body: formData, token });
  },
  remove(id, token) {
    return request(`/api/photos/${id}`, { method: 'DELETE', token });
  },
};

export const enquiryApi = {
  create(payload) {
    return request('/api/enquiries', { method: 'POST', body: payload });
  },
  list(token, params = {}) {
    const query = new URLSearchParams(params).toString();
    return request(`/api/enquiries${query ? `?${query}` : ''}`, { token });
  },
  updateStatus(id, status, token) {
    return request(`/api/enquiries/${id}`, { method: 'PATCH', body: { status }, token });
  },
  remove(id, token) {
    return request(`/api/enquiries/${id}`, { method: 'DELETE', token });
  },
};

export const applicationApi = {
  create(formData) {
    return request('/api/applications', { method: 'POST', body: formData });
  },
  list(token, params = {}) {
    const query = new URLSearchParams(params).toString();
    return request(`/api/applications${query ? `?${query}` : ''}`, { token });
  },
  stats(token) {
    return request('/api/applications/stats', { token });
  },
  get(id, token) {
    return request(`/api/applications/${id}`, { token });
  },
  updateStatus(id, status, token) {
    return request(`/api/applications/${id}/status`, {
      method: 'PATCH',
      body: { status },
      token,
    });
  },
  addNote(id, text, token) {
    return request(`/api/applications/${id}/notes`, { method: 'POST', body: { text }, token });
  },
  remove(id, token) {
    return request(`/api/applications/${id}`, { method: 'DELETE', token });
  },
  exportCsv(token) {
    return requestBlob('/api/applications/export.csv', { token });
  },
  document(id, docId, token) {
    return requestBlob(`/api/applications/${id}/documents/${docId}`, { token });
  },
};

export const adminSettingsApi = {
  updateCredentials(payload, token) { return request('/api/admin-settings/credentials', { method: 'PUT', body: payload, token }); },
};

export const developerApi = {
  public() { return request('/api/developers'); },
  admin(token) { return request('/api/developers/admin', { token }); },
  update(payload, token) { return request('/api/developers/admin', { method: 'PUT', body: payload, token }); },
};

export const authApi = {
  login(email, password) {
    return request('/api/auth/login', { method: 'POST', body: { email, password } });
  },
  me(token) {
    return request('/api/auth/me', { token });
  },
  visitorRegister(name, email, password) { return request('/api/visitors/register', { method: 'POST', body: { name, email, password } }); },
  visitorLogin(email, password) { return request('/api/visitors/login', { method: 'POST', body: { email, password } }); },
  visitorGoogleLogin(credential) { return request('/api/visitors/google', { method: 'POST', body: { credential } }); },
  visitorMe(token) { return request('/api/visitors/me', { token }); },
  updateVisitor(name, token) { return request('/api/visitors/me', { method: 'PATCH', body: { name }, token }); },
};
