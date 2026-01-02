import { create } from 'zustand';
import { Lesson } from '../types';
import { lessonService } from '../services/lesson.service';

interface LessonState {
  lessons: Lesson[];
  currentLesson: Lesson | null;
  isLoading: boolean;
  error: string | null;
  
  fetchLessons: () => Promise<void>;
  fetchLessonById: (id: string) => Promise<void>;
  clearCurrentLesson: () => void;
}

export const useLessonStore = create<LessonState>((set) => ({
  lessons: [],
  currentLesson: null,
  isLoading: false,
  error: null,

  fetchLessons: async () => {
    try {
      set({ isLoading: true, error: null });
      const lessons = await lessonService.getAllLessons();
      set({ lessons, isLoading: false });
    } catch (error: any) {
      set({ 
        error: error.response?.data?.message || 'Failed to fetch lessons',
        isLoading: false 
      });
    }
  },

  fetchLessonById: async (id: string) => {
    try {
      set({ isLoading: true, error: null });
      const lesson = await lessonService.getLessonById(id);
      set({ currentLesson: lesson, isLoading: false });
    } catch (error: any) {
      set({ 
        error: error.response?.data?.message || 'Failed to fetch lesson',
        isLoading: false 
      });
    }
  },

  clearCurrentLesson: () => set({ currentLesson: null }),
}));
