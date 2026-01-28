import API from './axios';

export const getAllProducts = (params) =>
  API.get('/products', { params });

export const getProductById = (id) =>
  API.get(`/products/${id}`);
