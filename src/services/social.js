import { mediaForm, request } from './api'
const json = (data) => JSON.stringify(data)

export const authService = {
  signup: (values) => request('/users/signup', { method: 'POST', body: json(values) }, false),
  signin: (login, password) => request('/users/signin', { method: 'POST', body: json({ login, password }) }, false),
  me: () => request('/users/profile-data'),
  changePassword: (password, newPassword) => request('/users/change-password', { method: 'PATCH', body: json({ password, newPassword }) }),
}
export const postService = {
  list: async (page = 1) => request(`/posts?page=${page}&limit=10&sort=-createdAt`),
  one: (id) => request(`/posts/${id}`),
  create: (body, image) => request('/posts', { method: 'POST', body: mediaForm({ body }, image) }),
  update: (id, body, image) => request(`/posts/${id}`, { method: 'PUT', body: mediaForm({ body }, image) }),
  remove: (id) => request(`/posts/${id}`, { method: 'DELETE' }),
}
export const commentService = {
  list: (postId) => request(`/posts/${postId}/comments?page=1&limit=50`),
  create: (postId, content) => request(`/posts/${postId}/comments`, { method: 'POST', body: json({ content }) }),
  update: (postId, commentId, content) => request(`/posts/${postId}/comments/${commentId}`, { method: 'PUT', body: json({ content }) }),
  remove: (postId, commentId) => request(`/posts/${postId}/comments/${commentId}`, { method: 'DELETE' }),
}
