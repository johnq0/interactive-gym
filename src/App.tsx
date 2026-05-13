import { useState, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { AppView } from './types'
import { HomeView } from './components/HomeView'
import { WorkoutView } from './components/WorkoutView'
import { ProgressView } from './components/ProgressView'
import { Navigation } from './components/Navigation'
import { PRCelebration } from './components/PRCelebration'

const VIEW_ORDER: Record<AppView, number> = { home: 0, train: 1, progress: 2 }

const slideVariants = {
  enter: (dir: number) => ({
    x: dir >= 0 ? '100%' : '-100%',
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (dir: number) => ({
    x: dir >= 0 ? '-100%' : '100%',
    opacity: 0,
  }),
}

interface PRInfo {
  exerciseName: string
  weight: number | null
}

export default function App() {
  const [view, setView] = useState<AppView>('home')
  const [direction, setDirection] = useState(1)
  const prevViewRef = useRef<AppView>('home')
  const [prInfo, setPrInfo] = useState<PRInfo | null>(null)
  const [prVisible, setPrVisible] = useState(false)

  const navigateTo = (newView: AppView) => {
    const dir = VIEW_ORDER[newView] >= VIEW_ORDER[prevViewRef.current] ? 1 : -1
    setDirection(dir)
    prevViewRef.current = newView
    setView(newView)
  }

  const handlePR = (exerciseName: string, weight: number | null) => {
    setPrInfo({ exerciseName, weight })
    setPrVisible(true)
  }

  return (
    <div className="flex flex-col h-dvh h-screen bg-base overflow-hidden">
      {/* View container */}
      <div className="flex-1 min-h-0 relative overflow-hidden">
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div
            key={view}
            className="absolute inset-0 flex flex-col"
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
          >
            {view === 'home' && (
              <HomeView onStartTraining={() => navigateTo('train')} />
            )}
            {view === 'train' && (
              <WorkoutView onPR={handlePR} />
            )}
            {view === 'progress' && <ProgressView />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom navigation */}
      <Navigation activeView={view} onChange={navigateTo} />

      {/* PR Celebration overlay */}
      <PRCelebration
        visible={prVisible}
        exerciseName={prInfo?.exerciseName ?? ''}
        weight={prInfo?.weight ?? null}
        onDismiss={() => setPrVisible(false)}
      />
    </div>
  )
}
