import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Exercise } from '../types'
import { FormAnimation } from './FormAnimation'
import { getExercisePose, usesPlaceholderPose } from '../data/exercisePoses'
import { getMachineImageFilename, getMachineInfo } from '../data/machineInfo'
import { PigMascot } from './PigMascot'

// ── Planet Fitness machine finder ────────────────────────────────────────────

function PlanetFitnessSection({ exercise }: { exercise: Exercise }) {
  const info = getMachineInfo(exercise.id)
  const [imgError, setImgError] = useState(false)
  const filename = getMachineImageFilename(exercise.id)

  useEffect(() => {
    setImgError(false)
  }, [exercise.id])

  const available = exercise.hasPlanetFitness
  const notAvailable = !available || exercise.id === 'hanging-knee-raise'

  return (
    <div className="px-5 pt-5">
      <div className="flex items-center gap-2 mb-3">
        <span
          className={`w-2 h-2 rounded-full flex-shrink-0 ${notAvailable ? 'bg-danger' : 'bg-accent'}`}
        />
        <p
          className={`text-2xs font-display font-bold uppercase tracking-[0.16em] ${
            notAvailable ? 'text-danger' : 'text-accent'
          }`}
        >
          {notAvailable ? 'Not Reliably at Planet Fitness' : 'Available at Planet Fitness'}
        </p>
      </div>

      <div
        className={`rounded-xl overflow-hidden border ${
          notAvailable ? 'border-danger/20' : 'border-white/10'
        }`}
        style={{ background: notAvailable ? 'rgba(239,68,68,0.06)' : 'rgba(255,255,255,0.04)' }}
      >
        <div className="px-4 pt-4 pb-3">
          <p className="text-2xs font-display uppercase tracking-[0.14em] text-secondary mb-1">
            {notAvailable ? 'Substitute with' : 'Look for this machine'}
          </p>
          <p className="text-base font-display font-bold text-primary leading-snug">
            {info?.machineName ?? (notAvailable ? 'Ab Crunch Machine (substitute)' : exercise.name)}
          </p>
          {info?.locationHint && (
            <p className="text-xs text-secondary font-body mt-1.5 leading-relaxed">
              {info.locationHint}
            </p>
          )}
        </div>

        {info?.imageUrl && !imgError ? (
          <div className="w-full overflow-hidden bg-black/20" style={{ maxHeight: 220 }}>
            <img
              src={info.imageUrl}
              alt={info.machineName}
              className="w-full h-full object-cover object-center"
              style={{ maxHeight: 220, minHeight: 160 }}
              onError={() => setImgError(true)}
            />
          </div>
        ) : (
          <div
            className="mx-4 mb-4 rounded-xl flex flex-col items-center justify-center gap-2 px-4 py-6 text-center"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px dashed rgba(255,255,255,0.12)' }}
          >
            <p className="text-xs text-muted font-body">
              {filename ? 'Photo not added yet' : 'No photo available'}
            </p>
            {filename && (
              <code className="text-2xs text-secondary bg-surface-3 px-2 py-1 rounded">
                public/machines/{filename}
              </code>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

// ──────────────────────────────────────────────────────────────────────────────

interface InfoModalProps {
  exercise: Exercise | null
  onClose: () => void
}

export function InfoModal({ exercise, onClose }: InfoModalProps) {
  const [poseTab, setPoseTab] = useState<'animation' | 'pose'>('animation')
  const [poseError, setPoseError] = useState(false)

  useEffect(() => {
    if (exercise) {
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
          <motion.div
            className="fixed inset-0 bg-black/75 z-40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />

          <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pointer-events-none md:pl-56">
            <motion.div
              key={exercise.id}
              className="w-full max-w-[480px] md:max-w-lg pointer-events-auto"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            >
              <div className="bg-surface rounded-t-2xl overflow-hidden max-h-[90dvh] flex flex-col">
              <div className="flex justify-center pt-3 pb-1 flex-shrink-0">
                <div className="w-10 h-1 rounded-full bg-surface-3" />
              </div>

              <div className="overflow-y-auto">
                <div className="px-5 pt-3 pb-4 border-b border-border">
                  <p className="text-2xs font-display tracking-[0.15em] uppercase text-secondary mb-1">
                    {exercise.muscleGroup}
                  </p>
                  <h2 className="text-xl font-display font-semibold text-primary leading-tight">
                    {exercise.name}
                  </h2>
                </div>

                {/* Form animation ↔ pig pose */}
                <div className="bg-base/50">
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

                  <div className="flex justify-center items-center py-6 px-8 min-h-[180px]">
                    {poseTab === 'animation' ? (
                      <div
                        key={`form-${exercise.id}-${exercise.animationType}`}
                        className="form-animation-wrap w-40 h-40"
                      >
                        <FormAnimation type={exercise.animationType} />
                      </div>
                    ) : (
                      <div
                        key={`pose-${exercise.id}`}
                        className="w-44 h-44 flex items-center justify-center"
                      >
                        {usesPlaceholderPose(exercise.id) ? (
                          <PigMascot variant="idle" size={176} className="drop-shadow-lg" />
                        ) : !poseError ? (
                          <img
                            src={getExercisePose(exercise.id)}
                            alt={`Pig demonstrating ${exercise.name}`}
                            className="w-full h-full object-contain"
                            onError={() => setPoseError(true)}
                          />
                        ) : (
                          <div className="flex flex-col items-center gap-2 text-center">
                            <div className="w-10 h-10 rounded-full border-2 border-dashed border-muted flex items-center justify-center">
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                className="text-muted"
                              >
                                <rect x="2" y="2" width="12" height="12" rx="2" />
                                <path d="M2 10l3-3 2 2 3-4 4 5" />
                              </svg>
                            </div>
                            <p className="text-xs text-muted font-body leading-snug">
                              Pose image missing or failed to load.
                              <br />
                              Drop your file at
                              <br />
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

                <PlanetFitnessSection exercise={exercise} />

                <div className="px-5 pt-2 pb-4">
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
