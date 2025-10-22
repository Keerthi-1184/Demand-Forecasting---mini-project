import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    
    // Handle network errors
    if (!error.response) {
      error.message = 'Cannot connect to backend server. Please ensure the backend is running on http://localhost:5000';
    }
    
    return Promise.reject(error);
  }
);

export const apiService = {
  // Health check
  healthCheck: () => {
    console.log('Checking backend health...');
    return api.get('/health');
  },

  // Upload data
  uploadData: (file) => {
    console.log('Uploading file:', file.name, file.type, file.size);
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/upload-data', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  // Generate forecast
  generateForecast: (data, method, parameters) => {
    console.log('Generating forecast:', { method, parameters, dataLength: data.length });
    return api.post('/forecast', {
      data,
      method,
      parameters,
    });
  },

  // Compare methods
  compareMethods: (data) =>
    api.post('/compare-methods', { data }),

  // Get sample data
  getSampleData: () => api.get('/sample-data'),
};

export default api;
