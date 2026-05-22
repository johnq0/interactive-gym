import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PigMascot } from './PigMascot'

interface PRCelebrationProps {
  visible: boolean
  exerciseName: string
  weight: number | null
  onDismiss: () => void
}

// Sparkle positions radiating out from center
const SPARKLES = [
  { x: -80, y: -60, delay: 0 },
  { x: 80, y: -60, delay: 0.08 },
  { x: -90, y: 10, delay: 0.04 },
  { x: 90, y: 10, delay: 0.12 },
  { x: -50, y: 80, delay: 0.16 },
  { x: 50, y: 80, delay: 0.06 },
  { x: 0, y: -100, delay: 0.1 },
  { x: 0, y: 100, delay: 0.14 },
]

function Sparkle({ x, y, delay }: { x: number; y: number; delay: number }) {
  return (
    <motion.div
      className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full bg-accent"
      initial={{ x, y, scale: 0, opacity: 1 }}
      animate={{ x: x * 1.6, y: y * 1.6, scale: [0, 1.4, 0], opacity: [1, 1, 0] }}
      transition={{ duration: 0.8, delay, ease: 'easeOut' }}
      style={{ marginLeft: -4, marginTop: -4 }}
    />
  )
}

export function PRCelebration({ visible, exerciseName, weight, onDismiss }: PRCelebrationProps) {
  useEffect(() => {
    if (!visible) return
    const t = setTimeout(onDismiss, 3000)
    return () => clearTimeout(t)
  }, [visible, onDismiss])

  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onDismiss}
          />

          {/* Content */}
          <motion.div
            className="fixed inset-0 z-50 flex flex-col items-center justify-center pointer-events-none md:pl-56"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {/* Sparkles */}
            <div className="relative">
              {SPARKLES.map((s, i) => (
                <Sparkle key={i} {...s} />
              ))}

              {/* Pig celebration */}
              <motion.div
                initial={{ scale: 0.5, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.5, y: 20 }}
                transition={{ type: 'spring', damping: 14, stiffness: 260 }}
              >
                <PigMascot variant="celebrate" size={160} />
              </motion.div>
            </div>

            {/* PR badge */}
            <motion.div
              className="mt-4 text-center px-6"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
            >
              <p className="text-2xs font-display font-semibold tracking-[0.25em] uppercase text-accent mb-2">
                New Personal Record
              </p>
              <p className="text-4xl font-display font-extrabold text-primary leading-none mb-1">
                {weight != null ? `${weight} lb` : 'Bodyweight'}
              </p>
              <p className="text-sm font-body text-secondary mt-2">{exerciseName}</p>
            </motion.div>

            {/* Dismiss hint */}
            <motion.p
              className="mt-8 text-2xs text-muted font-body"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              Tap anywhere to continue
            </motion.p>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
