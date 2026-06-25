import api, { extractData } from './api';

export const userService = {
  getAll: async () => {
    try {
      const res = await api.get('/accounts');
      return extractData(res);
    } catch (err) {
      if (err.response?.status === 404) return null;
      throw err;
    }
  },
};
