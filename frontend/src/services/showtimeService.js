import api, { extractData } from './api';

export const showtimeService = {
  getAll: () => api.get('/showtimes').then(extractData),
  getById: (id) => api.get(`/showtimes/${id}`).then(extractData),
  create: (data) => api.post('/showtimes', data).then(extractData),
  update: (id, data) => api.put(`/showtimes/${id}`, data).then(extractData),
  delete: (id) => api.delete(`/showtimes/${id}`),
};
