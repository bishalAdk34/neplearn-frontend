import api from './api';
import { Progress, CreateProgressDto } from '../types';

export const progressService = {
  async saveProgress(data: CreateProgressDto): Promise<Progress> {
    const response = await api.post<Progress>('/progress', data);
    return response.data;
  },

  async getUserProgress(): Promise<Progress[]> {
    const response = await api.get<Progress[]>('/progress/me');
    return response.data;
  },
};