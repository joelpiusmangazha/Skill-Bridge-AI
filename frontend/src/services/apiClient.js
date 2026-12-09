export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || ''
).replace(/\/+$/, '');

/**
 * Centralized HTTP client for communicating with the FastAPI backend.
 */
export async function apiRequest(path, options = {}) {
  if (!API_BASE_URL) {
    throw new Error(
      'VITE_API_BASE_URL is not configured. Set it in frontend/.env.'
    );
  }

  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const { headers, ...restOptions } = options;

  const response = await fetch(`${API_BASE_URL}${normalizedPath}`, {
    ...restOptions,
    headers: {
      Accept: 'application/json',
      ...headers,
    },
  });

  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json')
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    const detail =
      typeof data === 'object' && data !== null && 'detail' in data
        ? data.detail
        : `Request failed with status ${response.status}`;
    throw new Error(detail);
  }

  return data;
}

/**
 * Verify connectivity to the FastAPI backend health-check endpoint (`GET /`).
 */
export function checkBackendHealth(signal) {
  return apiRequest('/', { method: 'GET', signal });
}
