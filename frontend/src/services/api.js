import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getRecipes = (searchTerm = '') =>
  api.get('/api/recipes', {
    params: searchTerm ? { search: searchTerm } : undefined,
  });

export const getRecipe = (id) => api.get(`/api/recipes/${id}`);

export const createRecipe = (payload) => api.post('/api/recipes', payload);

export const deleteRecipe = (id) => api.delete(`/api/recipes/${id}`);


export default api;


