export class ApiError extends Error {
  constructor(message, status = 0, errors = {}) {
    super(message);
    this.status = status;
    this.errors = errors;
  }
}

async function request(path, options = {}) {
  const res = await fetch(`/api${path}`, {
    ...options,
    headers: options.body ? { 'Content-Type': 'application/json', ...(options.headers || {}) } : options.headers,
  });
  if (res.status === 204) return null;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(data.error || 'Požiadavka zlyhala.', res.status, data.errors || {});
  return data;
}

export const api = {
  listArticles: (params) => request(`/clanky?${new URLSearchParams(params)}`),
  popularArticles: (limit = 5) => request(`/clanky/popular?limit=${limit}`),
  getArticle: (id) => request(`/clanky/${id}`),
  createArticle: (body) => request('/clanky', { method: 'POST', body: JSON.stringify(body) }),
  updateArticle: (id, body) => request(`/clanky/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  removeArticle: (id) => request(`/clanky/${id}`, { method: 'DELETE' }),
};
