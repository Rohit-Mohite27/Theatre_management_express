import api, { extractData } from './api';

export const movieVariantService = {
  getAll: () => api.get('/movievariants').then(extractData),
  getById: (id) => api.get(`/movievariants/${id}`).then(extractData),
  create: (data) => api.post('/movievariants', data).then(extractData),
  update: (id, data) => api.put(`/movievariants/${id}`, data).then(extractData),
  delete: (id) => api.delete(`/movievariants/${id}`),
};
