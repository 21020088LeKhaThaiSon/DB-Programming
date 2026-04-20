import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

export const getCustomers = async () => {
  const response = await api.get('/customers');
  return response.data;
};

export const getOrders = async () => {
  const response = await api.get('/orders');
  return response.data;
};

export const getProducts = async () => {
  const response = await api.get('/products');
  return response.data;
};

export const getSalesByYear = async () => {
  const response = await api.get('/reports/sales-by-year');
  return response.data;
};

export const getTopCustomers = async () => {
  const response = await api.get('/reports/top-customers');
  return response.data;
};

export const getOrderSummary = async () => {
  const response = await api.get('/reports/order-summary');
  return response.data;
};

export const getPivotOrders = async () => {
  const response = await api.get('/reports/pivot-orders');
  return response.data;
};

export const searchCustomers = async (params) => {
  const response = await api.get('/customers/search', { params });
  return response.data;
};

export const searchOrders = async (params) => {
  const response = await api.get('/orders/search', { params });
  return response.data;
};

export const askChatbot = async (question) => {
  const response = await api.post('/chatbot/chat', { question });
  return response.data;
};
