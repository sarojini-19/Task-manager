import api, { setAuthToken } from './api';

export const register = async (formData) => {
  const response = await api.post('/auth/register', formData);
  return response.data;
};

export const login = async (formData) => {
  const response = await api.post('/auth/login', formData);
  return response.data;
};

export const getCurrentUser = async (token) => {
  setAuthToken(token);
  const response = await api.get('/auth/me');
  return response.data;
};
