import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Exercise } from '../types'
import { FormAnimation } from './FormAnimation'
import { getExercisePose } from '../data/exercisePoses'

interface InfoModalProps {
  exercise: Exercise | null
  onClose: () => void
}

export function InfoModal({ exercise, onClose }: InfoModalProps) {
  const [poseTab, setPoseTab] = useState<'animation' | 'pose'>('animation')
  const [poseError, setPoseError] = useState(false)

  useEffect(() => {
    if (exercise) {
      // Reset tabs when exercise changes
      setPoseTab('animation')
      setPoseError(false)
    }
  }, [exercise?.id])

  useEffect(() => {
    if (!exercise) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [exercise, onClose])

  return (
    <AnimatePresence>
      {exercise && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/75 z-40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />

          {/* Sheet */}
          <motion.div
            className="fixed bottom-0 left-0 right-0 z-50 max-w-[480px] mx-auto"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
          >
            <div className="bg-surface rounded-t-2xl overflow-hidden max-h-[90dvh] flex flex-col">
              {/* Drag handle */}
              <div className="flex justify-center pt-3 pb-1 flex-shrink-0">
                <div className="w-10 h-1 rounded-full bg-surface-3" />
              </div>

              {/* Scrollable content */}
              <div className="overflow-y-auto">
                {/* Header */}
                <div className="px-5 pt-3 pb-5 border-b border-border">
                  <p className="text-2xs font-display tracking-[0.15em] uppercase text-secondary mb-1">
                    {exercise.muscleGroup}
                  </p>
                  <h2 className="text-xl font-display font-semibold text-primary leading-tight">
                    {exercise.name}
                  </h2>
                </div>

                {/* Visual section — toggle between form animation and pig pose */}
                <div className="bg-base/50">
                  {/* Tab toggle */}
                  <div className="flex border-b border-border">
                    {(['animation', 'pose'] as const).map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setPoseTab(tab)}
                        className={`flex-1 py-2.5 text-xs font-display font-semibold uppercase tracking-wide transition-colors border-b-2 -mb-px ${
                          poseTab === tab
                            ? 'text-primary border-accent'
                            : 'text-muted border-transparent'
                        }`}
                      >
                        {tab === 'animation' ? 'Form Guide' : 'Pig Pose'}
                      </button>
                    ))}
                  </div>

                  {/* Content */}
                  <div className="flex justify-center items-center py-6 px-8 min-h-[180px]">
                    {poseTab === 'animation' ? (
                      <div className="w-40 h-40">
                        <FormAnimation type={exercise.animationType} />
                      </div>
                    ) : (
                      <div className="w-44 h-44 flex items-center justify-center">
                        {!poseError ? (
                          <img
                            src={getExercisePose(exercise.id)}
                            alt={`Pig demonstrating ${exercise.name}`}
                            className="w-full h-full object-contain"
                            onError={() => setPoseError(true)}
                          />
                        ) : (
                          <div className="flex flex-col items-center gap-2 text-center">
                            <div className="w-10 h-10 rounded-full border-2 border-dashed border-muted flex items-center justify-center">
                              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="text-muted">
                                <rect x="2" y="2" width="12" height="12" rx="2" />
                                <path d="M2 10l3-3 2 2 3-4 4 5" />
                              </svg>
                            </div>
                            <p className="text-xs text-muted font-body leading-snug">
                              Pose image coming soon.
                              <br />
                              Drop your file at<br />
                              <code className="text-2xs text-secondary bg-surface-3 px-1 py-0.5 rounded">
                                /public/poses/{exercise.id}.png
                              </code>
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Planet Fitness badge */}
                <div className="px-5 pt-5">
                  <div
                    className={`flex items-start gap-3 rounded-lg p-3.5 ${
                      exercise.hasPlanetFitness
                        ? 'bg-accent-dim border border-accent/20'
                        : 'bg-danger/10 border border-danger/20'
                    }`}
                  >
                    <div
                      className={`mt-0.5 w-2 h-2 rounded-full flex-shrink-0 ${
                        exercise.hasPlanetFitness ? 'bg-accent' : 'bg-danger'
                      }`}
                    />
                    <div>
                      <p
                        className={`text-xs font-display font-semibold tracking-wide uppercase mb-1 ${
                          exercise.hasPlanetFitness ? 'text-accent' : 'text-danger'
                        }`}
                      >
                        {exercise.hasPlanetFitness
                          ? 'Available at Planet Fitness'
                          : 'Not at Planet Fitness'}
                      </p>
                      <p className="text-sm text-secondary leading-relaxed">
                        {exercise.planetFitnessNote}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Instructions */}
                <div className="px-5 pt-5 pb-4">
                  <p className="text-2xs font-display font-semibold tracking-[0.15em] uppercase text-secondary mb-3">
                    How to do it
                  </p>
                  <ol className="space-y-2.5">
                    {exercise.instructions.map((step, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="font-display font-bold text-accent text-sm flex-shrink-0 w-5 pt-0.5">
                          {i + 1}.
                        </span>
                        <p className="text-sm text-primary/90 leading-relaxed">{step}</p>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Form cues */}
                <div className="px-5 pb-6 pt-2">
                  <p className="text-2xs font-display font-semibold tracking-[0.15em] uppercase text-secondary mb-3">
                    Key cues
                  </p>
                  <div className="space-y-2">
                    {exercise.formCues.map((cue, i) => (
                      <div key={i} className="flex items-start gap-2.5">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                        <p className="text-sm text-primary/80 leading-relaxed">{cue}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Safe area bottom */}
                <div className="pb-safe" />
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
