import api, { extractData } from './api';

export const bookingService = {
  getAll: () => api.get('/bookings').then(extractData),
  getById: (id) => api.get(`/bookings/${id}`).then(extractData),
  create: (data) => api.post('/bookings', data).then(extractData),
  update: (id, data) => api.patch(`/bookings/${id}`, data).then(extractData),
  delete: (id) => api.delete(`/bookings/${id}`),
};
