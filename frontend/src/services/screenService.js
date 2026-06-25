import api, { extractData } from './api';

export const screenService = {
  getAll: () => api.get('/screens').then(extractData),
  getById: (id) => api.get(`/screens/${id}`).then(extractData),
  create: (data) => api.post('/screens', data).then(extractData),
  update: (id, data) => api.put(`/screens/${id}`, data).then(extractData),
  delete: (id) => api.delete(`/screens/${id}`),
};
