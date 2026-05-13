import { useState, useCallback } from 'react'
import type { Exercise, SetInput, WorkoutType } from '../types'
import { WORKOUT_EXERCISES } from '../data/exercises'
import { useWorkoutLogs } from '../hooks/useWorkoutLogs'
import { DaySelector } from './DaySelector'
import { ExerciseCard } from './ExerciseCard'
import { InfoModal } from './InfoModal'

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

// 5-day split cycle: Pull, Legs, Push, Pull, Legs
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

  const { getSetsForExercise, addSet, deleteSet } = useWorkoutLogs(selectedDay)

  const exercises = WORKOUT_EXERCISES[selectedDay]

  const now = new Date()
  const dateStr = `${DAYS_OF_WEEK[now.getDay()]}, ${MONTHS[now.getMonth()]} ${now.getDate()}`

  const handleAddSet = useCallback(
    async (exercise: Exercise, input: SetInput, setNumber: number) => {
      const result = await addSet(exercise.name, input, setNumber)
      if (result?.isPR) {
        onPR?.(exercise.name, input.weight)
      }
    },
    [addSet, onPR],
  )

  const totalSetsToday = exercises.reduce(
    (acc, ex) => acc + getSetsForExercise(ex.name).length,
    0,
  )

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      {/* Header */}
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

      {/* Day selector */}
      <DaySelector selected={selectedDay} onChange={setSelectedDay} />

      {/* Workout label */}
      <div className="px-4 pb-3 flex-shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-xs font-display font-semibold tracking-[0.12em] uppercase text-secondary">
            {selectedDay.charAt(0).toUpperCase() + selectedDay.slice(1)} Day
          </span>
          <span className="text-2xs text-muted">·</span>
          <span className="text-xs text-muted font-body">
            {exercises.length} exercises
          </span>
        </div>
      </div>

      {/* Exercise list */}
      <div className="flex-1 overflow-y-auto">
        <div className="bg-surface rounded-xl mx-3 mb-4 overflow-hidden border border-border">
          {exercises.map((exercise, idx) => (
            <ExerciseCard
              key={`${selectedDay}-${exercise.id}`}
              exercise={exercise}
              sets={getSetsForExercise(exercise.name)}
              onAddSet={(input, setNumber) => handleAddSet(exercise, input, setNumber)}
              onDeleteSet={deleteSet}
              onInfoTap={setInfoExercise}
              isLast={idx === exercises.length - 1}
            />
          ))}
        </div>

        {/* Bottom padding for nav bar */}
        <div className="h-6 pb-safe" />
      </div>

      <InfoModal exercise={infoExercise} onClose={() => setInfoExercise(null)} />
    </div>
  )
}
