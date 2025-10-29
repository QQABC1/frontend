import axios from 'axios';

const api = axios.create({
  // 使用 Vite 代理，所以baseURL是 /api
  baseURL: '/api', 
});
// 添加响应拦截器（处理错误）
api.interceptors.response.use(
  (response) => response, // 成功响应直接返回
  (error) => {
    // 捕获错误时，打印请求的完整地址
    if (error.config && error.config.url) {
      // 拼接完整地址：baseURL + 接口路径
      const fullUrl = `${api.defaults.baseURL}${error.config.url}`;
      console.error('请求失败，完整地址：', fullUrl);
    }
    return Promise.reject(error); // 继续抛出错误，让业务代码处理
  }
);

export default api;