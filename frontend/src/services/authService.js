import api, { extractData } from './api';

export const authService = {
  login: async (email, password) => {
    const res = await api.post('/auth/login', { email, password });
    return extractData(res);
  },
  register: async (data) => {
    const res = await api.post('/auth/register', data);
    return extractData(res);
  },
  getMe: async () => {
    const res = await api.get('/auth/me');
    return extractData(res);
  },
};
