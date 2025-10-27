import axios from 'axios';

const API_BASE_URL = 'https://reqres.in/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log(`Making ${config.method?.toUpperCase()} request to: ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    console.log(`Response received:`, response.data);
    return response;
  },
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// User API functions
export const userAPI = {
  // Get all users with pagination
  getUsers: (page = 1) => api.get(`/users?page=${page}`),
  
  // Get single user by ID
  getUser: (id) => api.get(`/users/${id}`),
  
  // Create new user
  createUser: (userData) => api.post('/users', userData),
  
  // Update user
  updateUser: (id, userData) => api.put(`/users/${id}`, userData),
  
  // Partially update user
  patchUser: (id, userData) => api.patch(`/users/${id}`, userData),
  
  // Delete user
  deleteUser: (id) => api.delete(`/users/${id}`),
};

// Authentication API functions
export const authAPI = {
  // Register user
  register: (userData) => api.post('/register', userData),
  
  // Login user
  login: (credentials) => api.post('/login', credentials),
};

// Resource API functions
export const resourceAPI = {
  // Get all resources
  getResources: (page = 1) => api.get(`/unknown?page=${page}`),
  
  // Get single resource by ID
  getResource: (id) => api.get(`/unknown/${id}`),
};

// Utility functions
export const formatResponse = (response) => {
  return {
    status: response.status,
    statusText: response.statusText,
    data: response.data,
    headers: response.headers,
  };
};

export const formatError = (error) => {
  return {
    message: error.message,
    status: error.response?.status,
    statusText: error.response?.statusText,
    data: error.response?.data,
  };
};

export default api;
