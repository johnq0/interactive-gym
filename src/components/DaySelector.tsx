import { motion } from 'framer-motion'
import type { WorkoutType } from '../types'
import { WORKOUT_THEME } from '../data/workoutTheme'

interface DaySelectorProps {
  selected: WorkoutType
  onChange: (type: WorkoutType) => void
}

const DAYS: { type: WorkoutType; label: string; sub: string }[] = [
  { type: 'pull', label: 'Pull', sub: 'Back · Bis' },
  { type: 'legs', label: 'Legs', sub: 'Quads · Calves' },
  { type: 'push', label: 'Push', sub: 'Chest · Tris' },
]

const HOVER_BORDER: Record<WorkoutType, string> = {
  pull: 'hover:border-[#FF2D78]/55',
  legs: 'hover:border-[#6366F1]/55',
  push: 'hover:border-[#FF6D00]/55',
}

export function DaySelector({ selected, onChange }: DaySelectorProps) {
  return (
    <div className="flex gap-2 px-4 py-3">
      {DAYS.map(({ type, label, sub }) => {
        const isActive = selected === type
        const theme = WORKOUT_THEME[type]

        return (
          <button
            key={type}
            type="button"
            onClick={() => onChange(type)}
            className={`flex-1 relative rounded-xl py-3 px-2 text-left transition-all overflow-hidden border ${
              isActive
                ? 'border-transparent shadow-md'
                : `bg-surface border-border active:bg-surface-2 ${HOVER_BORDER[type]}`
            }`}
            style={
              isActive
                ? { background: theme.gradient, borderColor: theme.border }
                : undefined
            }
          >
            {isActive && (
              <motion.div
                layoutId="day-indicator"
                className="absolute inset-0 rounded-xl"
                style={{ background: theme.gradient }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              />
            )}
            <span
              className={`relative block text-base font-display font-bold leading-none mb-0.5 ${
                isActive ? 'text-white' : 'text-primary'
              }`}
            >
              {label}
            </span>
            <span
              className={`relative block text-2xs font-body ${
                isActive ? 'text-white/70' : 'text-muted'
              }`}
            >
              {sub}
            </span>
          </button>
        )
      })}
    </div>
  )
}
