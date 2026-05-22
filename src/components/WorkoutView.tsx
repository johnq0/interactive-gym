import { useState, useCallback, useMemo } from 'react'
import type { Exercise, SetInput, WorkoutType } from '../types'
import { WORKOUT_EXERCISES } from '../data/exercises'
import { useWorkoutLogs } from '../hooks/useWorkoutLogs'
import { useWorkoutLastSessions } from '../hooks/useLastSession'
import { countWorkoutDeltas } from '../lib/sessionCompare'
import { DaySelector } from './DaySelector'
import { ExerciseCard } from './ExerciseCard'
import { InfoModal } from './InfoModal'
import { Toast } from './Toast'

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const SPLIT_CYCLE: WorkoutType[] = ['pull', 'legs', 'push', 'pull', 'legs']

function getSuggestedDay(): WorkoutType {
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000,
  )
  return SPLIT_CYCLE[dayOfYear % SPLIT_CYCLE.length]
}

interface WorkoutViewProps {
  onPR?: (exerciseName: string, weight: number | null) => void
}

export function WorkoutView({ onPR }: WorkoutViewProps) {
  const [selectedDay, setSelectedDay] = useState<WorkoutType>(getSuggestedDay)
  const [infoExercise, setInfoExercise] = useState<Exercise | null>(null)
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  const { getSetsForExercise, addSet, deleteSet } = useWorkoutLogs(selectedDay)

  const exercises = WORKOUT_EXERCISES[selectedDay]
  const exerciseNames = useMemo(() => exercises.map((e) => e.name), [exercises])
  const { byExercise: lastByExercise } = useWorkoutLastSessions(exerciseNames)

  const now = new Date()
  const dateStr = `${DAYS_OF_WEEK[now.getDay()]}, ${MONTHS[now.getMonth()]} ${now.getDate()}`

  const handleAddSet = useCallback(
    async (exercise: Exercise, input: SetInput, setNumber: number) => {
      const result = await addSet(exercise.name, input, setNumber)
      if (result && 'error' in result) {
        setToastMessage(result.error ?? 'Could not save set')
        return
      }
      if (result && 'isPR' in result && result.isPR) {
        onPR?.(exercise.name, input.weight)
      }
    },
    [addSet, onPR],
  )

  const totalSetsToday = exercises.reduce(
    (acc, ex) => acc + getSetsForExercise(ex.name).length,
    0,
  )

  const sessionStats = useMemo(() => {
    const items = exercises.map((ex) => ({
      name: ex.name,
      sets: getSetsForExercise(ex.name),
    }))
    return countWorkoutDeltas(items, lastByExercise)
  }, [exercises, lastByExercise, getSetsForExercise])

  const hasLoggedToday = sessionStats.up + sessionStats.down + sessionStats.flat > 0

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <Toast message={toastMessage} onDismiss={() => setToastMessage(null)} />

      <div className="px-4 pt-5 pb-2 flex-shrink-0">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-2xs font-display tracking-[0.18em] uppercase text-secondary">
              {dateStr}
            </p>
            <h1 className="text-3xl font-display font-bold text-primary mt-0.5 leading-tight">
              Train
            </h1>
          </div>
          {totalSetsToday > 0 && (
            <div className="mt-2 flex items-center gap-1.5 bg-accent-dim border border-accent/25 rounded-full px-3 py-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              <span className="text-xs font-display font-semibold text-accent">
                {totalSetsToday} set{totalSetsToday !== 1 ? 's' : ''}
              </span>
            </div>
          )}
        </div>
      </div>

      <DaySelector selected={selectedDay} onChange={setSelectedDay} />

      <div className="px-4 pb-3 flex-shrink-0 space-y-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-display font-semibold tracking-[0.12em] uppercase text-secondary">
            {selectedDay.charAt(0).toUpperCase() + selectedDay.slice(1)} Day
          </span>
          <span className="text-2xs text-muted">·</span>
          <span className="text-xs text-muted font-body">{exercises.length} exercises</span>
        </div>

        {hasLoggedToday && (
          <div className="rounded-xl bg-surface border border-border px-3 py-2.5 flex flex-wrap gap-x-4 gap-y-1 text-2xs font-display">
            {sessionStats.up > 0 && (
              <span className="text-accent font-semibold">{sessionStats.up} improved</span>
            )}
            {sessionStats.flat > 0 && (
              <span className="text-secondary">{sessionStats.flat} matched</span>
            )}
            {sessionStats.down > 0 && (
              <span className="text-muted">{sessionStats.down} below last</span>
            )}
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="bg-surface rounded-xl mx-3 mb-4 overflow-hidden border border-border">
          {exercises.map((exercise, idx) => {
            const last = lastByExercise.get(exercise.name) ?? null
            return (
              <ExerciseCard
                key={`${selectedDay}-${exercise.id}`}
                exercise={exercise}
                sets={getSetsForExercise(exercise.name)}
                lastSession={last}
                onAddSet={(input, setNumber) => handleAddSet(exercise, input, setNumber)}
                onDeleteSet={deleteSet}
                onInfoTap={setInfoExercise}
                isLast={idx === exercises.length - 1}
              />
            )
          })}
        </div>
        <div className="h-6 pb-safe" />
      </div>

      <InfoModal exercise={infoExercise} onClose={() => setInfoExercise(null)} />
    </div>
  )
}
