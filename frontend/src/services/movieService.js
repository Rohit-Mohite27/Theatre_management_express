import api, { extractData } from './api';

export const movieService = {
  getAll: () => api.get('/movies').then(extractData),
  getById: (id) => api.get(`/movies/${id}`).then(extractData),
  create: (data) => api.post('/movies', data).then(extractData),
  update: (id, data) => api.put(`/movies/${id}`, data).then(extractData),
  delete: (id) => api.delete(`/movies/${id}`),
};
