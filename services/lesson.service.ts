
import api from './api';
import { Lesson } from '../types';

export const lessonService = {
  async getAllLessons(): Promise<Lesson[]> {
    const response = await api.get<Lesson[]>('/lessons');
    return response.data;
  },

  async getLessonById(id: string): Promise<Lesson> {
    const response = await api.get<Lesson>(`/lessons/${id}`);
    return response.data;
  },
};
