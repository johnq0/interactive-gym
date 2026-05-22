import { useState, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { SetLog, SetInput } from '../types'

interface SetLoggerProps {
  exerciseName: string
  sets: SetLog[]
  onAddSet: (input: SetInput, setNumber: number) => Promise<void>
  onDeleteSet: (id: string) => void
  defaultWeight?: number | null
  defaultReps?: number
}

function NumberStepper({
  value,
  onChange,
  step = 1,
  min = 0,
  placeholder,
  unit,
}: {
  value: number | ''
  onChange: (v: number | null) => void
  step?: number
  min?: number
  placeholder: string
  unit: string
}) {
  const numVal = value === '' ? null : Number(value)

  const increment = () => onChange(numVal === null ? step : numVal + step)
  const decrement = () => {
    if (numVal === null) return
    const next = numVal - step
    onChange(next < min ? min : next)
  }

  return (
    <div className="flex items-center gap-0 rounded-lg bg-surface-3 overflow-hidden border border-border">
      <button
        type="button"
        onPointerDown={decrement}
        className="w-11 h-11 flex items-center justify-center text-secondary active:text-primary active:bg-surface-2 transition-colors select-none touch-none"
        aria-label={`Decrease ${unit}`}
      >
        <svg width="14" height="2" viewBox="0 0 14 2" fill="currentColor">
          <rect width="14" height="2" rx="1" />
        </svg>
      </button>
      <div className="flex flex-col items-center flex-1 px-1">
        <input
          type="number"
          inputMode="decimal"
          value={value}
          onChange={(e) => {
            const v = e.target.value
            if (v === '' || v === '-') {
              onChange(null)
            } else {
              const parsed = parseFloat(v)
              if (!isNaN(parsed) && parsed >= min) onChange(parsed)
            }
          }}
          placeholder={placeholder}
          className="w-full bg-transparent text-center text-base font-display font-semibold text-primary outline-none h-8 placeholder:text-muted"
        />
        <span className="text-2xs text-muted font-body uppercase tracking-wider -mt-1 pb-1">
          {unit}
        </span>
      </div>
      <button
        type="button"
        onPointerDown={increment}
        className="w-11 h-11 flex items-center justify-center text-secondary active:text-primary active:bg-surface-2 transition-colors select-none touch-none"
        aria-label={`Increase ${unit}`}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
          <rect x="6" y="0" width="2" height="14" rx="1" />
          <rect x="0" y="6" width="14" height="2" rx="1" />
        </svg>
      </button>
    </div>
  )
}

export function SetLogger({
  exerciseName,
  sets,
  onAddSet,
  onDeleteSet,
  defaultWeight,
  defaultReps = 10,
}: SetLoggerProps) {
  const lastSet = sets[sets.length - 1]
  const [weight, setWeight] = useState<number | ''>(() => {
    if (lastSet?.weight != null) return lastSet.weight
    if (defaultWeight != null) return defaultWeight
    return ''
  })
  const [reps, setReps] = useState<number | ''>(() => lastSet?.reps ?? defaultReps)
  const [saving, setSaving] = useState(false)
  const [swipedSetId, setSwipedSetId] = useState<string | null>(null)

  // Pre-fill from last session when opening exercise with no sets today
  useEffect(() => {
    if (sets.length > 0) return
    if (defaultWeight != null) setWeight(defaultWeight)
    if (defaultReps != null) setReps(defaultReps)
  }, [exerciseName, defaultWeight, defaultReps, sets.length])

  const isBodyweight = weight === '' || weight === 0

  const handleAdd = useCallback(async () => {
    const repVal = reps === '' ? 0 : Number(reps)
    if (repVal <= 0) return

    setSaving(true)
    await onAddSet(
      {
        weight: weight === '' ? null : Number(weight),
        reps: repVal,
      },
      sets.length + 1,
    )
    setSaving(false)
    // Pre-fill next set with same values
  }, [weight, reps, sets.length, onAddSet])

  return (
    <div className="pt-3 pb-1 space-y-3">
      {/* Logged sets */}
      <AnimatePresence initial={false}>
        {sets.length > 0 && (
          <div className="space-y-1.5">
            {/* Column headers */}
            <div className="grid grid-cols-[32px_1fr_1fr_40px] gap-2 px-1 mb-1">
              <span className="text-2xs text-muted font-display uppercase tracking-wide text-center">Set</span>
              <span className="text-2xs text-muted font-display uppercase tracking-wide text-center">Weight</span>
              <span className="text-2xs text-muted font-display uppercase tracking-wide text-center">Reps</span>
              <span />
            </div>
            {sets.map((set) => (
              <motion.div
                key={set.id}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.18 }}
              >
                <div
                  className={`grid grid-cols-[32px_1fr_1fr_40px] gap-2 items-center px-1 py-0.5 rounded-lg transition-colors ${
                    swipedSetId === set.id ? 'bg-danger/10' : ''
                  }`}
                >
                  <span className="text-center text-sm font-display font-semibold text-secondary">
                    {set.set_number}
                  </span>
                  <div className="text-center rounded-md bg-surface-3 py-2 px-1">
                    <span className="text-sm font-display font-semibold text-primary">
                      {set.weight != null ? `${set.weight}` : 'BW'}
                    </span>
                    <span className="text-2xs text-muted ml-1">
                      {set.weight != null ? 'lb' : ''}
                    </span>
                  </div>
                  <div className="text-center rounded-md bg-surface-3 py-2 px-1">
                    <span className="text-sm font-display font-semibold text-primary">
                      {set.reps}
                    </span>
                    <span className="text-2xs text-muted ml-1">rep{set.reps !== 1 ? 's' : ''}</span>
                  </div>
                  <button
                    type="button"
                    onPointerDown={() =>
                      setSwipedSetId(swipedSetId === set.id ? null : set.id)
                    }
                    onPointerLeave={() => setSwipedSetId(null)}
                    onClick={() => {
                      if (swipedSetId === set.id) {
                        onDeleteSet(set.id)
                        setSwipedSetId(null)
                      }
                    }}
                    className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${
                      swipedSetId === set.id
                        ? 'bg-danger text-white'
                        : 'text-muted active:text-danger'
                    }`}
                    aria-label="Delete set"
                  >
                    {swipedSetId === set.id ? (
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M1 1l12 12M13 1L1 13" />
                      </svg>
                    ) : (
                      <svg width="14" height="14" viewBox="0 0 14 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 3.5h12M4.5 3.5V2a.5.5 0 01.5-.5h3a.5.5 0 01.5.5v1.5M5.5 7v5M8.5 7v5M2 3.5l.8 9.5a1 1 0 001 .9h6.4a1 1 0 001-.9l.8-9.5" />
                      </svg>
                    )}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Input row */}
      <div className="pt-1">
        <div className="flex gap-2 items-end">
          <div className="flex-1">
            <NumberStepper
              value={weight}
              onChange={(v) => setWeight(v ?? '')}
              step={5}
              min={0}
              placeholder="BW"
              unit="lb"
            />
          </div>
          <div className="flex-1">
            <NumberStepper
              value={reps}
              onChange={(v) => setReps(v ?? '')}
              step={1}
              min={1}
              placeholder="—"
              unit="reps"
            />
          </div>
          <motion.button
            type="button"
            onClick={handleAdd}
            disabled={saving || reps === '' || Number(reps) <= 0}
            whileTap={{ scale: 0.94 }}
            className="h-11 px-4 rounded-lg bg-accent text-base font-display font-bold text-black disabled:opacity-40 disabled:cursor-not-allowed transition-opacity flex items-center gap-1.5 flex-shrink-0"
            aria-label="Log set"
          >
            {saving ? (
              <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
            ) : (
              <>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                  <rect x="5" y="0" width="2" height="12" rx="1" />
                  <rect x="0" y="5" width="12" height="2" rx="1" />
                </svg>
                <span className="text-sm">Set {sets.length + 1}</span>
              </>
            )}
          </motion.button>
        </div>

        {isBodyweight && (
          <p className="text-2xs text-muted mt-1.5 pl-1">
            Leave weight blank to log as bodyweight
          </p>
        )}
      </div>
    </div>
  )
}
