import axios from 'axios';

const api = axios.create({
  // 使用 Vite 代理，所以baseURL是 /api
  baseURL: '/api', 
});

export default api;