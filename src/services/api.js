export const API_URL = (import.meta.env.VITE_API_URL || 'https://route-posts.routemisr.com').replace(/\/$/, '')
export const TOKEN_KEY = 'connectly-token'

export class ApiError extends Error {
  constructor(message, status) { super(message); this.name = 'ApiError'; this.status = status }
}

export async function request(path, options = {}, authenticated = true) {
  const headers = new Headers(options.headers || {})
  const token = localStorage.getItem(TOKEN_KEY)
  if (authenticated && token) headers.set('token', token)
  if (authenticated && token) headers.set('Authorization', `Bearer ${token}`)
  if (options.body && !(options.body instanceof FormData)) headers.set('Content-Type', 'application/json')
  let response
  try { response = await fetch(`${API_URL}${path}`, { ...options, headers }) }
  catch { throw new ApiError('Unable to connect to the server. Check your internet connection.', 0) }
  const result = await response.json().catch(() => ({}))
  if (!response.ok || result?.success === false) {
    if (response.status === 401 && authenticated) window.dispatchEvent(new Event('auth-expired'))
    throw new ApiError(result?.message || `Request failed (${response.status})`, response.status)
  }
  return result
}

export const mediaForm = (fields, image) => {
  const form = new FormData()
  Object.entries(fields).forEach(([key, value]) => { if (value !== undefined && value !== null) form.append(key, value) })
  if (image) form.append('image', image)
  return form
}
export const getError = (error) => error?.message || 'Something went wrong. Please try again.'
