import { useMutation } from '@tanstack/react-query';
import axiosInstance from './axios';
import { AuthResponse, LoginCredentials } from '../types/auth';

// Login with email and password
export const useLogin = () => {
  return useMutation({
    mutationFn: async (credentials: LoginCredentials) => {
      // Replace with your actual API endpoint
      const response = await axiosInstance.post<AuthResponse>(
        '/auth/login',
        credentials
      );
      return response.data;
    },
    onSuccess: (data) => {
      // Store token in localStorage
      localStorage.setItem('token', data.token);
      if (data.refreshToken) {
        localStorage.setItem('refreshToken', data.refreshToken);
      }
      // Store user data
      localStorage.setItem('user', JSON.stringify(data.user));
    },
  });
};

// Login with Google
export const useGoogleLogin = () => {
  return useMutation({
    mutationFn: async (googleToken: string) => {
      // Replace with your actual API endpoint
      const response = await axiosInstance.post<AuthResponse>(
        '/auth/google',
        { token: googleToken }
      );
      return response.data;
    },
    onSuccess: (data) => {
      // Store token in localStorage
      localStorage.setItem('token', data.token);
      if (data.refreshToken) {
        localStorage.setItem('refreshToken', data.refreshToken);
      }
      // Store user data
      localStorage.setItem('user', JSON.stringify(data.user));
    },
  });
};

// Logout
export const useLogout = () => {
  return useMutation({
    mutationFn: async () => {
      // Optional: Call logout API
      // await axiosInstance.post('/auth/logout');
    },
    onSuccess: () => {
      // Clear all auth data
      localStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('user');
    },
  });
};

