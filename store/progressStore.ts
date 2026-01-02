import { create } from 'zustand';
import { Progress, CreateProgressDto } from '../types';
import { progressService } from '../services/progress.service';

interface ProgressState {
  progressList: Progress[];
  isLoading: boolean;
  error: string | null;
  
  fetchProgress: () => Promise<void>;
  saveProgress: (data: CreateProgressDto) => Promise<void>;
  getLessonProgress: (lessonId: string) => Progress | undefined;
}

export const useProgressStore = create<ProgressState>((set, get) => ({
  progressList: [],
  isLoading: false,
  error: null,

  fetchProgress: async () => {
    try {
      set({ isLoading: true, error: null });
      const progressList = await progressService.getUserProgress();
      set({ progressList, isLoading: false });
    } catch (error: any) {
      set({ 
        error: error.response?.data?.message || 'Failed to fetch progress',
        isLoading: false 
      });
    }
  },

  saveProgress: async (data: CreateProgressDto) => {
    try {
      set({ error: null });
      await progressService.saveProgress(data);
      // Refresh progress after saving
      await get().fetchProgress();
    } catch (error: any) {
      set({ 
        error: error.response?.data?.message || 'Failed to save progress'
      });
      throw error;
    }
  },

  getLessonProgress: (lessonId: string) => {
    return get().progressList.find((p) => p.lessonId === lessonId);
  },
}));