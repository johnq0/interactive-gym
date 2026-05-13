import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ALL_EXERCISE_NAMES } from '../data/exercises'
import { useExerciseProgress } from '../hooks/useWorkoutLogs'
import { ProgressChart } from './ProgressChart'
import { ProgressCalendar } from './ProgressCalendar'

type ProgressTab = 'calendar' | 'charts'

export function ProgressView() {
  const [activeTab, setActiveTab] = useState<ProgressTab>('calendar')
  const [selectedExercise, setSelectedExercise] = useState<string>(ALL_EXERCISE_NAMES[0])
  const [progressMetric, setProgressMetric] = useState<'weight' | 'reps' | 'volume'>('weight')
  const [pickerOpen, setPickerOpen] = useState(false)
  const { progressData, loading } = useExerciseProgress(
    activeTab === 'charts' ? selectedExercise : '',
  )

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      {/* Header */}
      <div className="px-4 pt-5 pb-3 flex-shrink-0">
        <p className="text-2xs font-display tracking-[0.18em] uppercase text-secondary">
          Your lifts
        </p>
        <h1 className="text-3xl font-display font-bold text-primary mt-0.5 leading-tight">
          Progress
        </h1>

        {/* Tab switcher */}
        <div className="flex rounded-lg bg-surface-3 p-0.5 mt-3">
          {(['calendar', 'charts'] as ProgressTab[]).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 rounded-md text-xs font-display font-semibold tracking-wide uppercase transition-colors ${
                activeTab === tab
                  ? 'bg-surface text-primary shadow-sm'
                  : 'text-muted hover:text-secondary'
              }`}
            >
              {tab === 'calendar' ? 'Sessions' : 'Charts'}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3 pb-safe">
        <AnimatePresence mode="wait" initial={false}>
          {/* ── Sessions / Calendar tab ── */}
          {activeTab === 'calendar' && (
            <motion.div
              key="calendar"
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 18 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
            >
              <ProgressCalendar />
              <div className="h-6" />
            </motion.div>
          )}

          {/* ── Charts tab ── */}
          {activeTab === 'charts' && (
            <motion.div
              key="charts"
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
            >
              {/* Exercise selector */}
              <div className="mb-4 mt-1">
                <button
                  type="button"
                  onClick={() => setPickerOpen((v) => !v)}
                  className="w-full flex items-center justify-between bg-surface border border-border rounded-xl px-4 py-3.5 active:bg-surface-2 transition-colors"
                >
                  <div className="text-left">
                    <p className="text-2xs font-display uppercase tracking-wide text-secondary mb-0.5">
                      Exercise
                    </p>
                    <p className="text-base font-display font-semibold text-primary leading-tight">
                      {selectedExercise}
                    </p>
                  </div>
                  <motion.div
                    animate={{ rotate: pickerOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-muted ml-3 flex-shrink-0"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    >
                      <path d="M3 6l5 5 5-5" />
                    </svg>
                  </motion.div>
                </button>

                {/* Exercise picker dropdown */}
                <AnimatePresence>
                  {pickerOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
                      style={{ overflow: 'hidden' }}
                      className="mt-1 bg-surface border border-border rounded-xl overflow-hidden"
                    >
                      <div className="max-h-60 overflow-y-auto">
                        {ALL_EXERCISE_NAMES.map((name) => (
                          <button
                            key={name}
                            type="button"
                            onClick={() => {
                              setSelectedExercise(name)
                              setPickerOpen(false)
                            }}
                            className={`w-full text-left px-4 py-3.5 text-sm font-body border-b border-border last:border-b-0 transition-colors ${
                              name === selectedExercise
                                ? 'text-accent bg-accent-dim'
                                : 'text-primary active:bg-surface-2'
                            }`}
                          >
                            {name}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Metric selector */}
              <div className="flex gap-2 mb-5">
                {(['weight', 'reps', 'volume'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setProgressMetric(m)}
                    className={`flex-1 py-2 rounded-lg text-xs font-display font-semibold uppercase tracking-wide border transition-colors ${
                      progressMetric === m
                        ? 'bg-accent-dim border-accent/40 text-accent'
                        : 'border-border text-muted bg-surface hover:text-secondary'
                    }`}
                  >
                    {m === 'volume' ? 'Volume' : m === 'weight' ? 'Weight' : 'Reps'}
                  </button>
                ))}
              </div>

              {/* Chart card */}
              <div className="bg-surface border border-border rounded-xl p-4">
                {loading ? (
                  <div className="h-52 flex items-center justify-center">
                    <span className="w-7 h-7 border-2 border-border-strong border-t-accent rounded-full animate-spin" />
                  </div>
                ) : (
                  <ProgressChart data={progressData} metric={progressMetric} />
                )}
              </div>

              {/* All exercises list */}
              <div className="mt-4 mb-2">
                <p className="text-2xs font-display uppercase tracking-[0.15em] text-secondary px-1 mb-3">
                  All exercises
                </p>
                <div className="bg-surface border border-border rounded-xl overflow-hidden">
                  {ALL_EXERCISE_NAMES.map((name, idx) => (
                    <button
                      key={name}
                      type="button"
                      onClick={() => setSelectedExercise(name)}
                      className={`w-full text-left px-4 py-3.5 flex items-center justify-between border-b border-border last:border-b-0 active:bg-surface-2 transition-colors ${
                        name === selectedExercise ? 'bg-accent-dim' : ''
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xs font-display text-muted w-5 text-right flex-shrink-0">
                          {idx + 1}
                        </span>
                        <span
                          className={`text-sm font-body ${
                            name === selectedExercise ? 'text-accent font-semibold' : 'text-primary'
                          }`}
                        >
                          {name}
                        </span>
                      </div>
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        className="text-muted flex-shrink-0"
                      >
                        <path d="M4.5 2.5L8 6l-3.5 3.5" />
                      </svg>
                    </button>
                  ))}
                </div>
              </div>

              <div className="h-4" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
