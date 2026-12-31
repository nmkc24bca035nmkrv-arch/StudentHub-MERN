import axios from 'axios';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api', timeout: 10000 });
api.interceptors.response.use(response => response, error => {
  const message = error.response?.data?.message || (error.code === 'ECONNABORTED' ? 'Request timed out. Please try again.' : 'Unable to connect to the server. Check that the backend is running.');
  return Promise.reject(new Error(message));
});

export const studentApi = {
  list: params => api.get('/students', { params }).then(r => r.data),
  stats: () => api.get('/students/stats').then(r => r.data),
  create: payload => api.post('/students', payload).then(r => r.data),
  update: (id, payload) => api.put(`/students/${id}`, payload).then(r => r.data),
  remove: id => api.delete(`/students/${id}`).then(r => r.data)
};
