import { motion, AnimatePresence } from 'framer-motion'
import { WORKOUT_EXERCISES } from '../data/exercises'
import type { WorkoutType } from '../types'

interface ExercisePreviewSheetProps {
  workoutType: WorkoutType
  visible: boolean
  onClose: () => void
}

const WORKOUT_LABELS: Record<WorkoutType, string> = {
  pull: 'Pull Day',
  legs: 'Legs Day',
  push: 'Push Day',
}

export function ExercisePreviewSheet({ workoutType, visible, onClose }: ExercisePreviewSheetProps) {
  const exercises = WORKOUT_EXERCISES[workoutType]

  return (
    <AnimatePresence>
      {visible && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/70 z-40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />
          <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pointer-events-none md:pl-56">
            <motion.div
              className="w-full max-w-[480px] md:max-w-lg pointer-events-auto"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            >
              <div className="bg-surface rounded-t-2xl overflow-hidden max-h-[80dvh] flex flex-col">
              <div className="flex justify-center pt-3 pb-1 flex-shrink-0">
                <div className="w-10 h-1 rounded-full bg-surface-3" />
              </div>

              {/* Header */}
              <div className="px-5 pt-2 pb-4 border-b border-border flex items-center justify-between">
                <div>
                  <p className="text-2xs font-display uppercase tracking-[0.15em] text-secondary mb-0.5">
                    Today's Session
                  </p>
                  <h2 className="text-lg font-display font-bold text-primary">
                    {WORKOUT_LABELS[workoutType]}
                  </h2>
                </div>
                <span className="text-sm font-display font-semibold text-secondary bg-surface-3 rounded-full px-3 py-1">
                  {exercises.length} exercises
                </span>
              </div>

              {/* Exercise list */}
              <div className="overflow-y-auto">
                {exercises.map((ex, i) => (
                  <div
                    key={ex.id}
                    className="flex items-center gap-4 px-5 py-3.5 border-b border-border last:border-b-0"
                  >
                    <span className="text-sm font-display font-bold text-accent w-5 flex-shrink-0 text-right">
                      {i + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-body text-primary truncate">{ex.name}</p>
                      <p className="text-2xs text-muted font-body mt-0.5">{ex.muscleGroup}</p>
                    </div>
                  </div>
                ))}
                <div className="pb-safe" />
              </div>
            </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
