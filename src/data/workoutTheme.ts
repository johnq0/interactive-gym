import type { WorkoutType } from '../types'

/** Colors shared by Home workout cards + Train day selector */
export const WORKOUT_THEME: Record<
  WorkoutType,
  { gradient: string; accent: string; border: string }
> = {
  pull: {
    gradient: 'linear-gradient(160deg, #FF2D78 0%, #7B1FA2 100%)',
    accent: '#fce4ec',
    border: '#FF2D78',
  },
  legs: {
    gradient: 'linear-gradient(160deg, #6366F1 0%, #4338CA 55%, #312E81 100%)',
    accent: '#e8eaf6',
    border: '#6366F1',
  },
  push: {
    gradient: 'linear-gradient(160deg, #FF6D00 0%, #BF360C 100%)',
    accent: '#fff3e0',
    border: '#FF6D00',
  },
}
