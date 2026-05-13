import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { PigMascot } from './PigMascot'
import { ExercisePreviewSheet } from './ExercisePreviewSheet'
import { WORKOUT_EXERCISES } from '../data/exercises'
import type { WorkoutType } from '../types'

interface HomeViewProps {
  onStartTraining: () => void
}

const GREETINGS = [
  'Ready to move?',
  'Time to work.',
  "Let's get after it.",
  'The bar is waiting.',
  'No excuses today.',
]
function getTodayGreeting() {
  return GREETINGS[new Date().getDay() % GREETINGS.length]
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
  label: string; subtitle: string; gradient: string; accent: string; glow: string
}> = {
  pull: {
    label: 'PULL',
    subtitle: 'Back · Biceps · Forearms',
    gradient: 'linear-gradient(145deg, #FF2D78 0%, #9C27B0 100%)',
    accent: '#f8bbd0',
    glow: 'rgba(255,45,120,0.45)',
  },
  legs: {
    label: 'LEGS',
    subtitle: 'Quads · Calves · Core',
    gradient: 'linear-gradient(145deg, #0288D1 0%, #1A237E 100%)',
    accent: '#b3e5fc',
    glow: 'rgba(2,136,209,0.45)',
  },
  push: {
    label: 'PUSH',
    subtitle: 'Chest · Shoulders · Triceps',
    gradient: 'linear-gradient(145deg, #FF6D00 0%, #B71C1C 100%)',
    accent: '#ffe0b2',
    glow: 'rgba(255,109,0,0.45)',
  },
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
      className="w-full rounded-2xl overflow-hidden relative text-left"
      style={{ background: cfg.gradient, height: 180 }}
    >
      {/* Radial glow center */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 70% 50%, ${cfg.glow} 0%, transparent 65%)`,
        }}
      />

      {/* Giant background label */}
      <span
        className="absolute inset-0 flex items-center justify-center font-display font-black text-white select-none pointer-events-none"
        style={{ fontSize: 96, opacity: 0.08, letterSpacing: '-0.04em' }}
      >
        {cfg.label}
      </span>

      {/* Content */}
      <div className="absolute inset-0 p-5 flex flex-col justify-between">
        <div>
          <p className="text-xs font-display uppercase tracking-[0.18em]" style={{ color: cfg.accent, opacity: 0.85 }}>
            {cfg.subtitle}
          </p>
          <p className="text-4xl font-display font-black text-white mt-1 leading-none tracking-tight">
            {cfg.label}
          </p>
        </div>

        {/* Bottom row */}
        <div className="flex items-center justify-between">
          <span
            className="text-xs font-display font-semibold px-3 py-1.5 rounded-full"
            style={{ background: 'rgba(0,0,0,0.25)', color: cfg.accent }}
          >
            {count} exercises
          </span>
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{ background: 'rgba(255,255,255,0.2)' }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M8 3l5 5-5 5" />
            </svg>
          </div>
        </div>
      </div>
    </motion.button>
  )
}

export function HomeView({ onStartTraining }: HomeViewProps) {
  const [now, setNow] = useState(() => new Date())
  const [greetingVisible, setGreetingVisible] = useState(false)
  const [showExercises, setShowExercises] = useState(false)
  const suggestedSplit = getSuggestedSplit()

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const t = setTimeout(() => setGreetingVisible(true), 600)
    return () => clearTimeout(t)
  }, [])

  const dateStr = `${DAYS[now.getDay()]}, ${MONTHS[now.getMonth()]} ${now.getDate()}`

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      {/* Top bar */}
      <div className="px-5 pt-5 pb-3 flex-shrink-0">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-2xs font-display tracking-[0.18em] uppercase text-secondary">{dateStr}</p>
            <h1 className="text-3xl font-display font-bold text-primary mt-0.5 leading-tight">Home</h1>
          </div>
          {/* Live clock */}
          <div className="text-right mt-1">
            <p className="text-2xl font-display font-bold text-primary tabular-nums leading-none">
              {formatTime(now)}
            </p>
            <p className="text-2xs font-display uppercase tracking-[0.14em] text-muted mt-0.5">
              Local Time
            </p>
          </div>
        </div>
      </div>

      {/* Scrollable body */}
      <div className="flex-1 overflow-y-auto">
        {/* ── HERO PROGRAM CARD ── */}
        <div className="px-4 mb-4">
          {/*
            Mobile  : pig fills the top, text overlaid at the bottom (min-h-[360px])
            Desktop : pig on the right, text on the left (min-h-[260px])
          */}
          <div
            className="relative rounded-2xl overflow-hidden min-h-[360px] md:min-h-[260px]"
            style={{
              background: 'linear-gradient(135deg, #0d0d1a 0%, #1a0a2e 40%, #2d0a50 100%)',
            }}
          >
            {/* Ambient glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 30%, rgba(255,45,120,0.22) 0%, transparent 60%)',
              }}
            />

            {/* ── PIG ──
                Mobile  : centered horizontally, upper 60% of the card
                Desktop : right half, bottom-aligned
            */}
            <div
              className="absolute left-0 right-0 top-0 flex justify-center items-start pt-6 pointer-events-none
                         md:left-auto md:right-0 md:bottom-0 md:top-0 md:w-[50%] md:items-end md:justify-center md:pt-0"
            >
              {greetingVisible && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: 'easeOut' }}
                >
                  {/* Mobile: bigger pig centred; Desktop: slightly smaller */}
                  <span className="block md:hidden">
                    <PigMascot variant="idle" size={270} />
                  </span>
                  <span className="hidden md:block">
                    <PigMascot variant="idle" size={220} />
                  </span>
                </motion.div>
              )}
            </div>

            {/* ── TEXT ──
                Mobile  : absolute bottom, full width, gradient overlay beneath text
                Desktop : absolute left half, full height, flex-col
            */}
            <div
              className="absolute bottom-0 left-0 right-0 z-10 p-5
                         md:right-auto md:top-0 md:w-[58%] md:flex md:flex-col md:justify-between"
            >
              {/* Gradient only on mobile — fades from opaque black at bottom to transparent at top */}
              <div
                className="absolute inset-0 -z-10 pointer-events-none md:hidden"
                style={{
                  background:
                    'linear-gradient(to top, rgba(13,5,26,1) 0%, rgba(13,5,26,0.92) 40%, rgba(13,5,26,0.6) 65%, transparent 100%)',
                }}
              />

              {/* Content */}
              <div>
                <p className="text-2xs font-display font-semibold tracking-[0.2em] uppercase text-accent/80 mb-1">
                  Current Program
                </p>
                <h2 className="text-4xl font-display font-black text-white leading-none tracking-tight">
                  FINGER
                </h2>

                {/* Stats — hide the long ones on mobile to keep it clean */}
                <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
                  <span className="text-xs font-body text-white/55">5-Day Program</span>
                  <span className="text-xs font-body text-white/35 hidden md:inline">·</span>
                  <span className="text-xs font-body text-white/55 hidden md:inline">Pull ×2 · Legs ×2 · Push ×1</span>
                  <span className="text-xs font-body text-white/35 hidden md:inline">·</span>
                  <span className="text-xs font-body text-white/55 hidden md:inline">45–60 min / session</span>
                </div>

                <p className="mt-1.5 text-xs font-body text-white/40 leading-relaxed hidden md:block">
                  Strength training for rock climbing — pull, push, and leg drive.
                </p>
              </div>

              {/* Buttons + badge */}
              <div className="mt-3 md:mt-4">
                <div className="flex flex-wrap gap-2 mb-2.5">
                  <motion.button
                    type="button"
                    onClick={onStartTraining}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 bg-accent text-white text-xs font-display font-bold px-4 py-2.5 rounded-full"
                  >
                    Go
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 6h8M6 2l4 4-4 4" />
                    </svg>
                  </motion.button>
                  <motion.button
                    type="button"
                    onClick={() => setShowExercises(true)}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 border border-white/20 text-white/70 text-xs font-display font-semibold px-4 py-2.5 rounded-full"
                  >
                    View exercises
                  </motion.button>
                </div>

                <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-3 py-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                  <span className="text-2xs font-display font-semibold text-white/80 uppercase tracking-wide">
                    Today: {suggestedSplit.charAt(0).toUpperCase() + suggestedSplit.slice(1)} Day
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── WORKOUT SECTIONS ── */}
        <div className="px-4 pb-2">
          <p className="text-2xs font-display font-semibold tracking-[0.15em] uppercase text-secondary mb-3">
            Workouts
          </p>
          {/* Mobile: stacked — Desktop: grid */}
          <div className="flex flex-col gap-3 md:grid md:grid-cols-3">
            {(['pull', 'legs', 'push'] as WorkoutType[]).map((type) => (
              <WorkoutTypeCard key={type} type={type} onNavigate={onStartTraining} />
            ))}
          </div>
        </div>

        {/* ── ADD NEW PROGRAM (WIP) ── */}
        <div className="px-4 mt-3 mb-6">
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
