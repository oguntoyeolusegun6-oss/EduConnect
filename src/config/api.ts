import axios from 'axios';

// API Base URL - Change this to your backend server URL
// For local development with backend server running on your computer:
// - If testing on physical device: Use your computer's IP address (e.g., 'http://192.168.1.100:3000')
// - If testing on emulator: Use 'http://10.0.2.2:3000' for Android or 'http://localhost:3000' for iOS
export const API_BASE_URL = __DEV__
  ? 'http://192.168.1.100:3000/api' // Change this to your computer's IP address
  : 'https://your-production-api.com/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for adding auth token
api.interceptors.request.use(
  (config) => {
    // Add authentication token if needed
    // const token = await AsyncStorage.getItem('authToken');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for handling errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Server responded with error
      console.error('API Error:', error.response.data);
    } else if (error.request) {
      // Request made but no response
      console.error('Network Error:', error.message);
    } else {
      // Something else happened
      console.error('Error:', error.message);
    }
    return Promise.reject(error);
  }
);
