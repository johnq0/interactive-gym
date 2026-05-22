import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { HeroTreadmillPig } from './HeroTreadmillPig'
import { ExercisePreviewSheet } from './ExercisePreviewSheet'
import { WORKOUT_EXERCISES } from '../data/exercises'
import type { WorkoutType } from '../types'
import { WORKOUT_THEME } from '../data/workoutTheme'

interface HomeViewProps {
  onStartTraining: () => void
}

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const SPLIT_CYCLE: WorkoutType[] = ['pull', 'legs', 'push', 'pull', 'legs']

function getSuggestedSplit(): WorkoutType {
  const doy = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000)
  return SPLIT_CYCLE[doy % SPLIT_CYCLE.length]
}

function formatTime(d: Date) {
  let h = d.getHours()
  const m = d.getMinutes()
  const ap = h >= 12 ? 'PM' : 'AM'
  h = h % 12 || 12
  return `${h}:${String(m).padStart(2, '0')} ${ap}`
}

const WORKOUT_CARD_CONFIG: Record<WorkoutType, {
  label: string
  subtitle: string
  accent: string
  illustration: 'pull' | 'legs' | 'push'
}> = {
  pull: {
    label: 'PULL',
    subtitle: 'Back · Biceps · Forearms',
    accent: WORKOUT_THEME.pull.accent,
    illustration: 'pull',
  },
  legs: {
    label: 'LEGS',
    subtitle: 'Quads · Calves · Core',
    accent: WORKOUT_THEME.legs.accent,
    illustration: 'legs',
  },
  push: {
    label: 'PUSH',
    subtitle: 'Chest · Shoulders · Triceps',
    accent: WORKOUT_THEME.push.accent,
    illustration: 'push',
  },
}

const CARD_IMAGES: Record<'pull' | 'legs' | 'push', string> = {
  pull: '/home-card-pull.png',
  legs: '/home-card-leg.png',
  push: '/home-card-push.png',
}

const CARD_ART =
  'h-[140px] w-auto max-w-[90%] object-contain object-bottom drop-shadow-sm'

function CardIllustration({ type }: { type: 'pull' | 'legs' | 'push' }) {
  return (
    <div className="flex justify-center items-end h-full pb-1 px-2">
      <img
        src={CARD_IMAGES[type]}
        alt=""
        draggable={false}
        className={`${CARD_ART}${type !== 'legs' ? ' translate-y-2.5' : ''}`}
      />
    </div>
  )
}

interface WorkoutTypeCardProps {
  type: WorkoutType
  onNavigate: () => void
}

function WorkoutTypeCard({ type, onNavigate }: WorkoutTypeCardProps) {
  const cfg = WORKOUT_CARD_CONFIG[type]
  const count = WORKOUT_EXERCISES[type].length

  return (
    <motion.button
      type="button"
      onClick={onNavigate}
      whileTap={{ scale: 0.97 }}
      className="w-full rounded-2xl overflow-hidden relative text-left flex flex-col"
      style={{ background: WORKOUT_THEME[type].gradient, minHeight: 220 }}
    >
      {/* Illustration zone — top ~55% */}
      <div className="relative flex-1 min-h-[120px]">
        <span
          className="absolute top-4 right-4 font-display font-black text-white/15 select-none pointer-events-none text-5xl tracking-tighter"
        >
          {cfg.label}
        </span>
        <CardIllustration type={cfg.illustration} />
      </div>

      {/* Label block — bottom, reference-style white strip feel */}
      <div
        className="px-5 py-4 flex items-center justify-between"
        style={{ background: 'rgba(0,0,0,0.22)' }}
      >
        <div>
          <p className="text-2xs font-display uppercase tracking-[0.16em]" style={{ color: cfg.accent, opacity: 0.9 }}>
            {cfg.subtitle}
          </p>
          <p className="text-2xl font-display font-black text-white leading-none mt-0.5">{cfg.label}</p>
          <p className="text-xs font-body mt-1" style={{ color: cfg.accent, opacity: 0.75 }}>
            {count} exercises
          </p>
        </div>
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
          style={{ background: 'rgba(255,255,255,0.2)' }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 8h10M8 3l5 5-5 5" />
          </svg>
        </div>
      </div>
    </motion.button>
  )
}

export function HomeView({ onStartTraining }: HomeViewProps) {
  const [now, setNow] = useState(() => new Date())
  const [heroVisible, setHeroVisible] = useState(false)
  const [showExercises, setShowExercises] = useState(false)
  const suggestedSplit = getSuggestedSplit()

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 400)
    return () => clearTimeout(t)
  }, [])

  const dateStr = `${DAYS[now.getDay()]}, ${MONTHS[now.getMonth()]} ${now.getDate()}`
  const splitLabel = suggestedSplit.charAt(0).toUpperCase() + suggestedSplit.slice(1)

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      {/* Top bar */}
      <div className="px-5 pt-5 pb-3 flex-shrink-0">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-2xs font-display tracking-[0.18em] uppercase text-secondary">{dateStr}</p>
            <h1 className="text-3xl font-display font-bold text-primary mt-0.5 leading-tight">Home</h1>
          </div>
          <div className="text-right mt-1">
            <p className="text-2xl font-display font-bold text-primary tabular-nums leading-none">
              {formatTime(now)}
            </p>
            <p className="text-2xs font-display uppercase tracking-[0.14em] text-muted mt-0.5">Local Time</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* ── HERO — vibrant blue card, reference layout ── */}
        <div className="px-4 mb-5">
          <div
            className="relative rounded-2xl overflow-hidden shadow-lg"
            style={{
              background: 'linear-gradient(145deg, #0099FF 0%, #0066CC 55%, #004499 100%)',
            }}
          >
            {/* Mobile: visual top, text bottom in white strip */}
            <div className="flex flex-col md:flex-row md:min-h-[300px] lg:min-h-[320px]">
              {/* Visual — treadmill pig */}
              <div className="relative flex justify-center items-center w-full min-h-[260px] sm:min-h-[300px] md:w-[46%] md:min-h-0 md:py-6 md:px-4 md:self-stretch">
                {heroVisible && (
                  <motion.div
                    className="w-full h-full flex items-center justify-center px-2 sm:px-4"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                  >
                    <HeroTreadmillPig layout="hero" className="md:h-full md:max-h-[280px]" />
                  </motion.div>
                )}
              </div>

              {/* Text — bottom on mobile, right column on desktop */}
              <div className="relative z-10 p-5 md:flex md:flex-col md:justify-center md:w-[54%] md:py-8 md:pr-6 bg-white/10 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none rounded-t-2xl md:rounded-none -mt-2 md:mt-0">
                <p className="text-2xs font-display font-bold tracking-[0.2em] uppercase text-white/70 mb-1">
                  Current Program
                </p>
                <h2 className="text-4xl md:text-5xl font-display font-black text-white leading-none tracking-tight">
                  FINGER
                </h2>
                <p className="mt-2 text-sm font-body text-white/85 leading-snug">
                  5-Day Program · Pull×2 · Legs×2 · Push×1 · 45–60 min
                </p>
                <p className="mt-1.5 text-xs font-body text-white/60 leading-relaxed hidden sm:block">
                  Strength training for rock climbing — pull, push, and leg drive.
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  <motion.button
                    type="button"
                    onClick={onStartTraining}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 bg-white text-[#0066CC] text-xs font-display font-bold px-5 py-2.5 rounded-full shadow-md"
                  >
                    Go
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 6h8M6 2l4 4-4 4" />
                    </svg>
                  </motion.button>
                  <motion.button
                    type="button"
                    onClick={() => setShowExercises(true)}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 border-2 border-white/40 text-white text-xs font-display font-semibold px-4 py-2.5 rounded-full"
                  >
                    View exercises
                  </motion.button>
                </div>

                <div className="mt-3 inline-flex items-center gap-2 bg-black/20 rounded-full px-3 py-1.5 w-fit">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  <span className="text-2xs font-display font-semibold text-white uppercase tracking-wide">
                    Today: {splitLabel} Day
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Workouts */}
        <div className="px-4 pb-2">
          <p className="text-sm font-display font-bold text-primary mb-3">
            On Demand <span className="text-accent">Workouts</span>
          </p>
          <div className="flex flex-col gap-4 md:grid md:grid-cols-3 md:gap-3">
            {(['pull', 'legs', 'push'] as WorkoutType[]).map((type) => (
              <WorkoutTypeCard key={type} type={type} onNavigate={onStartTraining} />
            ))}
          </div>
        </div>

        {/* WIP placeholder */}
        <div className="px-4 mt-4 mb-6">
          <div className="rounded-2xl border-2 border-dashed border-surface-3 p-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl border-2 border-dashed border-muted flex items-center justify-center flex-shrink-0">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="text-muted">
                <path d="M9 3v12M3 9h12" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-display font-semibold text-secondary">Add New Program</p>
              <p className="text-2xs text-muted font-body mt-0.5">Work in progress</p>
            </div>
            <span className="ml-auto text-2xs font-display font-bold text-muted bg-surface-3 px-2.5 py-1 rounded-full flex-shrink-0">
              Soon
            </span>
          </div>
        </div>

        <div className="pb-safe h-4" />
      </div>

      <ExercisePreviewSheet
        workoutType={suggestedSplit}
        visible={showExercises}
        onClose={() => setShowExercises(false)}
      />
    </div>
  )
}
