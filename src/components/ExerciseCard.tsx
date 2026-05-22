import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Exercise, SetLog, SetInput } from '../types'
import type { LastSessionSummary } from '../hooks/useLastSession'
import { formatSessionSets, formatShortDate } from '../hooks/useLastSession'
import { compareWeightDelta } from '../lib/sessionCompare'
import { SetLogger } from './SetLogger'
import { ProgressChart } from './ProgressChart'
import { useExerciseProgress } from '../hooks/useWorkoutLogs'

interface ExerciseCardProps {
  exercise: Exercise
  sets: SetLog[]
  lastSession?: LastSessionSummary | null
  onAddSet: (input: SetInput, setNumber: number) => Promise<void>
  onDeleteSet: (id: string) => void
  onInfoTap: (exercise: Exercise) => void
  isLast?: boolean
}

type ActiveTab = 'log' | 'progress'

const DELTA_STYLES = {
  up: 'text-accent',
  down: 'text-muted',
  flat: 'text-secondary',
  none: 'text-muted',
} as const

export function ExerciseCard({
  exercise,
  sets,
  lastSession,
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
  const { delta, label: deltaLabel } = compareWeightDelta(sets, lastSession)

  const lastSessionTopSet = lastSession?.sets.reduce<SetLog | null>((best, s) => {
    if (!best) return s
    if (s.weight != null && (best.weight ?? 0) < s.weight) return s
    return best
  }, null)

  return (
    <div
      className={`border-b border-border ${isLast ? 'border-b-0' : ''} ${
        expanded ? 'bg-surface/50' : ''
      } transition-colors`}
    >
      <div
        className="flex items-center gap-3 px-4 py-4 cursor-pointer select-none active:bg-surface-2 transition-colors"
        onClick={() => setExpanded((e) => !e)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && setExpanded((v) => !v)}
        aria-expanded={expanded}
      >
        <div
          className={`w-1 self-stretch rounded-full flex-shrink-0 transition-colors ${
            setsToday > 0 ? 'bg-accent' : 'bg-surface-3'
          }`}
        />

        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-display font-semibold text-primary leading-tight truncate">
            {exercise.name}
          </h3>
          <div className="flex flex-col gap-0.5 mt-0.5">
            {lastSession && setsToday === 0 && (
              <span className="text-2xs text-muted font-body truncate">
                Last ({formatShortDate(lastSession.date)}): {formatSessionSets(lastSession)}
              </span>
            )}
            {setsToday > 0 && (
              <span className="text-2xs text-accent font-display font-semibold">
                {setsToday} set{setsToday !== 1 ? 's' : ''}
                {totalVolume > 0 && ` · ${totalVolume.toFixed(0)} lb`}
                {deltaLabel && (
                  <span className={`ml-1.5 ${DELTA_STYLES[delta]}`}>· {deltaLabel}</span>
                )}
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onInfoTap(exercise)
          }}
          className="w-10 h-10 rounded-full border border-border-strong flex items-center justify-center text-secondary hover:text-primary hover:border-accent/40 active:bg-surface-3 transition-colors flex-shrink-0"
          aria-label={`How to do ${exercise.name}`}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <circle cx="7" cy="7" r="6" />
            <path d="M7 6.5V10M7 4.5v.5" strokeWidth="2" />
          </svg>
        </button>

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
              {lastSession && (
                <div className="mb-3 rounded-lg bg-surface-3/80 border border-border px-3 py-2">
                  <p className="text-2xs text-muted font-display uppercase tracking-wide mb-0.5">
                    Previous session · {formatShortDate(lastSession.date)}
                  </p>
                  <p className="text-xs font-display font-semibold text-secondary">
                    {formatSessionSets(lastSession)}
                  </p>
                </div>
              )}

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

              {activeTab === 'log' && (
                <SetLogger
                  exerciseName={exercise.name}
                  sets={sets}
                  onAddSet={handleAddSet}
                  onDeleteSet={onDeleteSet}
                  defaultWeight={lastSessionTopSet?.weight ?? null}
                  defaultReps={lastSessionTopSet?.reps ?? 10}
                />
              )}

              {activeTab === 'progress' && (
                <div className="pt-1">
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
