import { useState } from 'react'
import { ALL_EXERCISE_NAMES } from '../data/exercises'
import { useExerciseProgress } from '../hooks/useWorkoutLogs'
import { ProgressChart } from './ProgressChart'

export function ProgressExercisesPanel() {
  const [selected, setSelected] = useState(ALL_EXERCISE_NAMES[0] ?? '')
  const [metric, setMetric] = useState<'weight' | 'reps' | 'volume'>('weight')
  const { progressData, loading } = useExerciseProgress(selected)

  return (
    <div className="flex-1 min-h-0 overflow-y-auto px-4 pb-4">
      <p className="text-2xs font-display uppercase tracking-[0.14em] text-secondary mb-2">
        Pick an exercise
      </p>
      <select
        value={selected}
        onChange={(e) => setSelected(e.target.value)}
        className="w-full rounded-xl bg-surface border border-border px-4 py-3 text-sm font-display text-primary mb-4 outline-none focus:border-accent"
      >
        {ALL_EXERCISE_NAMES.map((name) => (
          <option key={name} value={name}>
            {name}
          </option>
        ))}
      </select>

      <div className="flex gap-2 mb-4">
        {(['weight', 'reps', 'volume'] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMetric(m)}
            className={`px-3 py-1.5 rounded-full text-xs font-display font-semibold uppercase tracking-wide border transition-colors ${
              metric === m
                ? 'bg-accent-dim border-accent/40 text-accent'
                : 'border-border text-muted hover:text-secondary'
            }`}
          >
            {m === 'volume' ? 'Volume' : m === 'weight' ? 'Weight' : 'Reps'}
          </button>
        ))}
      </div>

      <div className="rounded-xl bg-surface border border-border p-4">
        {loading ? (
          <div className="h-44 flex items-center justify-center">
            <span className="w-6 h-6 border-2 border-border-strong border-t-accent rounded-full animate-spin" />
          </div>
        ) : (
          <ProgressChart data={progressData} metric={metric} />
        )}
      </div>
    </div>
  )
}
