import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

/** Normalize inconsistent backend response envelopes */
export function extractData(response) {
  const body = response.data;
  if (body.data !== undefined) return body.data;
  if (body.movies !== undefined) return body.movies;
  if (body.movie !== undefined) return body.movie;
  if (body.movieVariants !== undefined) return body.movieVariants;
  if (body.movieVariant !== undefined) return body.movieVariant;
  if (body.account !== undefined) return body;
  return body;
}

export function getErrorMessage(error) {
  return error.response?.data?.message || error.message || 'Something went wrong';
}

export default api;
