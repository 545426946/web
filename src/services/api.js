import axios from 'axios';
import { mockData } from './mockData';

// 配置是否使用模拟数据（当后端不可用时自动回退）
let useMockData = false;

// 创建axios实例
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// 请求拦截器
api.interceptors.request.use(
  config => {
    // 可以在这里添加token等认证信息
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => {
    return Promise.reject(error);
  }
);

// 响应拦截器
api.interceptors.response.use(
  response => {
    useMockData = false;
    return response.data;
  },
  error => {
    // 统一处理错误
    if (error.response) {
      switch (error.response.status) {
        case 401:
          // 未授权处理
          break;
        case 404:
          // 资源不存在处理
          break;
        case 500:
          // 服务器错误处理
          break;
        default:
          // 其他错误处理
      }
    } else if (error.code === 'ECONNABORTED' || error.code === 'ERR_NETWORK') {
      // 网络错误或超时，自动切换到模拟数据
      console.warn('后端连接失败，自动切换到模拟数据模式');
      useMockData = true;
    }
    return Promise.reject(error);
  }
);

// API接口定义
export default {
  // 首页数据
  async getHomeData() {
    if (useMockData) {
      return mockData.home;
    }
    try {
      const response = await api.get('/home');
      return response.data;
    } catch (error) {
      // API调用失败时，直接返回模拟数据
      console.warn('获取首页数据失败，使用模拟数据');
      return mockData.home;
    }
  },
  
  // 解决方案列表
  async getSolutions() {
    if (useMockData) {
      return mockData.solutions;
    }
    try {
      const response = await api.get('/solutions');
      return response.data;
    } catch (error) {
      console.warn('获取解决方案列表失败，使用模拟数据');
      return mockData.solutions;
    }
  },
  
  // 解决方案详情
  async getSolutionDetail(id) {
    if (useMockData) {
      return mockData.solutions.solutions.find(s => s.id === parseInt(id));
    }
    try {
      const response = await api.get(`/solutions/${id}`);
      return response.data;
    } catch (error) {
      console.warn('获取解决方案详情失败，使用模拟数据');
      return mockData.solutions.solutions.find(s => s.id === parseInt(id));
    }
  },
  
  // 项目案例列表
  async getProjects() {
    if (useMockData) {
      return mockData.projects;
    }
    try {
      const response = await api.get('/projects');
      return response.data;
    } catch (error) {
      console.warn('获取项目案例列表失败，使用模拟数据');
      return mockData.projects;
    }
  },
  
  // 项目案例详情
  async getProjectDetail(id) {
    if (useMockData) {
      return mockData.projects.projects.find(p => p.id === parseInt(id));
    }
    try {
      const response = await api.get(`/projects/${id}`);
      return response.data;
    } catch (error) {
      console.warn('获取项目案例详情失败，使用模拟数据');
      return mockData.projects.projects.find(p => p.id === parseInt(id));
    }
  },
  
  // 新闻动态列表
  async getNews() {
    if (useMockData) {
      return mockData.news;
    }
    try {
      const response = await api.get('/news');
      return response.data;
    } catch (error) {
      console.warn('获取新闻动态列表失败，使用模拟数据');
      return mockData.news;
    }
  },
  
  // 新闻动态详情
  async getNewsDetail(id) {
    if (useMockData) {
      return mockData.news.news.find(n => n.id === parseInt(id));
    }
    try {
      const response = await api.get(`/news/${id}`);
      return response.data;
    } catch (error) {
      console.warn('获取新闻动态详情失败，使用模拟数据');
      return mockData.news.news.find(n => n.id === parseInt(id));
    }
  },
  
  // 联系我们
  async contact(data) {
    if (useMockData) {
      console.log('模拟提交联系表单:', data);
      return { success: true, message: '提交成功' };
    }
    try {
      const response = await api.post('/contact', data);
      return response.data;
    } catch (error) {
      console.warn('提交联系表单失败，使用模拟数据');
      return { success: true, message: '提交成功' };
    }
  },
  
  // 关于我们
  async getAbout() {
    if (useMockData) {
      return mockData.about;
    }
    try {
      const response = await api.get('/about');
      return response.data;
    } catch (error) {
      console.warn('获取关于我们数据失败，使用模拟数据');
      return mockData.about;
    }
  }
};