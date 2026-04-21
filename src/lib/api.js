const rawApiBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim() || 'http://127.0.0.1:8001'

export const API_BASE_URL = rawApiBaseUrl.replace(/\/$/, '')

export function buildApiUrl(path = '') {
  if (!path) return API_BASE_URL
  if (/^https?:\/\//i.test(path)) return path
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  return `${API_BASE_URL}${normalizedPath}`
}
