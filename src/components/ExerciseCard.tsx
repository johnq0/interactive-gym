import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Exercise, SetLog, SetInput } from '../types'
import { SetLogger } from './SetLogger'
import { ProgressChart } from './ProgressChart'
import { useExerciseProgress } from '../hooks/useWorkoutLogs'

interface ExerciseCardProps {
  exercise: Exercise
  sets: SetLog[]
  onAddSet: (input: SetInput, setNumber: number) => Promise<void>
  onDeleteSet: (id: string) => void
  onInfoTap: (exercise: Exercise) => void
  isLast?: boolean
}

type ActiveTab = 'log' | 'progress'

export function ExerciseCard({
  exercise,
  sets,
  onAddSet,
  onDeleteSet,
  onInfoTap,
  isLast = false,
}: ExerciseCardProps) {
  const [expanded, setExpanded] = useState(false)
  const [activeTab, setActiveTab] = useState<ActiveTab>('log')
  const [progressMetric, setProgressMetric] = useState<'weight' | 'reps' | 'volume'>('weight')
  const { progressData, loading: progressLoading } = useExerciseProgress(
    activeTab === 'progress' ? exercise.name : '',
  )

  const handleAddSet = useCallback(
    async (input: SetInput, setNumber: number) => {
      await onAddSet(input, setNumber)
    },
    [onAddSet],
  )

  const setsToday = sets.length
  const totalVolume = sets.reduce((acc, s) => acc + (s.weight ?? 0) * s.reps, 0)
  const lastSet = sets[sets.length - 1]

  return (
    <div
      className={`border-b border-border ${isLast ? 'border-b-0' : ''} ${
        expanded ? 'bg-surface/50' : ''
      } transition-colors`}
    >
      {/* Header row */}
      <div
        className="flex items-center gap-3 px-4 py-4 cursor-pointer select-none active:bg-surface-2 transition-colors"
        onClick={() => setExpanded((e) => !e)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && setExpanded((v) => !v)}
        aria-expanded={expanded}
      >
        {/* Expand indicator */}
        <div
          className={`w-1 self-stretch rounded-full flex-shrink-0 transition-colors ${
            setsToday > 0 ? 'bg-accent' : 'bg-surface-3'
          }`}
        />

        {/* Name + meta */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-display font-semibold text-primary leading-tight truncate">
              {exercise.name}
            </h3>
          </div>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-2xs text-muted font-body">{exercise.muscleGroup}</span>
            {setsToday > 0 && (
              <>
                <span className="w-0.5 h-0.5 rounded-full bg-muted flex-shrink-0" />
                <span className="text-2xs text-accent font-display font-semibold">
                  {setsToday} set{setsToday !== 1 ? 's' : ''}
                  {totalVolume > 0 && ` · ${totalVolume.toFixed(0)} lb`}
                </span>
              </>
            )}
          </div>
        </div>

        {/* Info button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onInfoTap(exercise)
          }}
          className="w-10 h-10 rounded-full border border-border-strong flex items-center justify-center text-secondary hover:text-primary hover:border-accent/40 active:bg-surface-3 transition-colors flex-shrink-0"
          aria-label={`How to do ${exercise.name}`}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            <circle cx="7" cy="7" r="6" />
            <path d="M7 6.5V10M7 4.5v.5" strokeWidth="2" />
          </svg>
        </button>

        {/* Chevron */}
        <motion.div
          animate={{ rotate: expanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-muted flex-shrink-0"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M2.5 5L7 9.5 11.5 5" />
          </svg>
        </motion.div>
      </div>

      {/* Expanded content */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <div className="px-4 pb-4">
              {/* Last session note */}
              {lastSet && (
                <div className="mb-3 flex items-center gap-2">
                  <span className="text-2xs text-muted font-body">Last logged:</span>
                  <span className="text-2xs font-display font-semibold text-secondary">
                    {lastSet.weight != null ? `${lastSet.weight} lb` : 'BW'} × {lastSet.reps} reps
                  </span>
                </div>
              )}

              {/* Tab switcher */}
              <div className="flex rounded-lg bg-surface-3 p-0.5 mb-3">
                {(['log', 'progress'] as ActiveTab[]).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-2 rounded-md text-xs font-display font-semibold tracking-wide uppercase transition-colors ${
                      activeTab === tab
                        ? 'bg-surface-2 text-primary shadow-sm'
                        : 'text-muted hover:text-secondary'
                    }`}
                  >
                    {tab === 'log' ? 'Log Sets' : 'Progress'}
                  </button>
                ))}
              </div>

              {/* Log tab */}
              {activeTab === 'log' && (
                <SetLogger
                  exerciseName={exercise.name}
                  sets={sets}
                  onAddSet={handleAddSet}
                  onDeleteSet={onDeleteSet}
                />
              )}

              {/* Progress tab */}
              {activeTab === 'progress' && (
                <div className="pt-1">
                  {/* Metric selector */}
                  <div className="flex gap-2 mb-4">
                    {(['weight', 'reps', 'volume'] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setProgressMetric(m)}
                        className={`px-3 py-1.5 rounded-full text-xs font-display font-semibold uppercase tracking-wide border transition-colors ${
                          progressMetric === m
                            ? 'bg-accent-dim border-accent/40 text-accent'
                            : 'border-border text-muted hover:text-secondary'
                        }`}
                      >
                        {m === 'volume' ? 'Volume' : m === 'weight' ? 'Weight' : 'Reps'}
                      </button>
                    ))}
                  </div>

                  {progressLoading ? (
                    <div className="h-44 flex items-center justify-center">
                      <span className="w-6 h-6 border-2 border-border-strong border-t-accent rounded-full animate-spin" />
                    </div>
                  ) : (
                    <ProgressChart data={progressData} metric={progressMetric} />
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
