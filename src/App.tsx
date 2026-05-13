import { useState, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { AppView } from './types'
import { HomeView } from './components/HomeView'
import { WorkoutView } from './components/WorkoutView'
import { ProgressView } from './components/ProgressView'
import { Navigation, DesktopSidebar } from './components/Navigation'
import { PRCelebration } from './components/PRCelebration'

const VIEW_ORDER: Record<AppView, number> = { home: 0, train: 1, progress: 2 }

const slideVariants = {
  enter: (dir: number) => ({
    x: dir >= 0 ? '100%' : '-100%',
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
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
    /* ── Root: mobile = column stack, desktop = row with sidebar ── */
    <div className="flex flex-col md:flex-row bg-base" style={{ height: '100dvh', minHeight: '100svh' }}>

      {/* Desktop sidebar */}
      <DesktopSidebar activeView={view} onChange={navigateTo} />

      {/* Main content column */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">

        {/* View area */}
        <div className="flex-1 min-h-0 relative overflow-hidden">
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.div
              key={view}
              className="absolute inset-0 flex flex-col md:overflow-y-auto"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
            >
              {/* Desktop: centered content container */}
              <div className="flex flex-col flex-1 min-h-0 md:max-w-3xl md:mx-auto md:w-full">
                {view === 'home' && (
                  <HomeView onStartTraining={() => navigateTo('train')} />
                )}
                {view === 'train' && (
                  <WorkoutView onPR={handlePR} />
                )}
                {view === 'progress' && <ProgressView />}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mobile bottom nav */}
        <Navigation activeView={view} onChange={navigateTo} />
      </div>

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
