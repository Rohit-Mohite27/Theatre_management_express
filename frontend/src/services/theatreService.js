import api, { extractData } from './api';

export const theatreService = {
  getAll: () => api.get('/theatres').then(extractData),
  getById: (id) => api.get(`/theatres/${id}`).then(extractData),
  create: (data) => api.post('/theatres', data).then(extractData),
  update: (id, data) => api.put(`/theatres/${id}`, data).then(extractData),
  delete: (id) => api.delete(`/theatres/${id}`),
};
