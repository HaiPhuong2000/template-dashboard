import axios, {
  AxiosError,
  AxiosInstance,
  InternalAxiosRequestConfig,
} from 'axios';

// Create axios instance
const axiosInstance: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - add token to header if available
axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Get token from localStorage or other storage
    const token = localStorage.getItem('token');

    // Only add token if not external API (JSONPlaceholder, etc.)
    // External APIs usually don't require authentication
    const isExternalApi =
      config.url?.startsWith('http://') || config.url?.startsWith('https://');

    if (token && config.headers && !isExternalApi) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// Response interceptor - handle common errors
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    // Handle 401 error - Unauthorized (token expired)
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      // Can add refresh token logic here
      // const refreshToken = localStorage.getItem('refreshToken');
      // if (refreshToken) {
      //   try {
      //     const response = await axios.post('/auth/refresh', { refreshToken });
      //     const { token } = response.data;
      //     localStorage.setItem('token', token);
      //     originalRequest.headers.Authorization = `Bearer ${token}`;
      //     return axiosInstance(originalRequest);
      //   } catch (refreshError) {
      //     // Refresh token failed, logout user
      //     localStorage.removeItem('token');
      //     window.location.href = '/login';
      //     return Promise.reject(refreshError);
      //   }
      // }

      // If no refresh token, remove token and redirect
      localStorage.removeItem('token');
      // window.location.href = '/login';
    }

    // Handle other errors
    if (error.response) {
      // Server returned response but with error
      const message =
        (error.response.data as { message?: string })?.message || error.message;
      console.error('API Error:', message);
    } else if (error.request) {
      // Request was sent but no response received
      console.error('Network Error:', 'Unable to connect to server');
    } else {
      // Error setting up request
      console.error('Request Error:', error.message);
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
