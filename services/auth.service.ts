import api from './api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthResponse } from '../types';

export const authService = {
  async register(email: string, password: string): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/register', {
      email,
      password,
    });
    await AsyncStorage.setItem('auth_token', response.data.access_token);
    return response.data;
  },

  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/login', {
      email,
      password,
    });
    await AsyncStorage.setItem('auth_token', response.data.access_token);
    return response.data;
  },

  async logout(): Promise<void> {
    await AsyncStorage.removeItem('auth_token');
  },

  async getToken(): Promise<string | null> {
    return await AsyncStorage.getItem('auth_token');
  },

  async getCurrentUser() {
    const response = await api.get('/users/me');
    return response.data;
  },
};