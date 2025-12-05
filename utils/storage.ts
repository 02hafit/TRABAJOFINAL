import { UserProgress } from '../types';

const KEY = 'IT_MASTER_PROGRESS_V1';

const INITIAL_STATE: UserProgress = {
  xp: 0,
  level: 1,
  completedLessons: [],
  achievements: []
};

export const getProgress = (): UserProgress => {
  const stored = localStorage.getItem(KEY);
  return stored ? JSON.parse(stored) : INITIAL_STATE;
};

export const saveProgress = (progress: UserProgress) => {
  localStorage.setItem(KEY, JSON.stringify(progress));
};

export const addXp = (amount: number): UserProgress => {
  const current = getProgress();
  current.xp += amount;
  current.level = Math.floor(current.xp / 1000) + 1;
  saveProgress(current);
  return current;
};

export const markLessonComplete = (lessonId: string): UserProgress => {
  const current = getProgress();
  if (!current.completedLessons.includes(lessonId)) {
    current.completedLessons.push(lessonId);
    saveProgress(current);
  }
  return current;
};
