export interface User {
  id: string;
  email: string;
  role: string;
  xp: number;
  streak: number;
  createdAt: string;
}

export interface AuthResponse {
  access_token: string;
  user: User;
}

export interface Lesson {
  id: string;
  title: string;
  category: 'TRAVEL' | 'FAMILY' | 'FUN';
  level: 'BEGINNER';
  order: number;
  phraseCount?: number;
  phrases?: Phrase[];
}

export interface Phrase {
  id: string;
  englishText: string;
  nepaliText: string;
  romanizedText: string;
  audioUrl: string;
  order: number;
}

export interface Progress {
  id: string;
  lessonId: string;
  lessonTitle?: string;
  lessonCategory?: string;
  lessonOrder?: number;
  completed: boolean;
  score: number;
  updatedAt: string;
}

export interface CreateProgressDto {
  lessonId: string;
  completed: boolean;
  score: number;
}

export type LearningGoal = 'TRAVEL' | 'FAMILY' | 'FUN';