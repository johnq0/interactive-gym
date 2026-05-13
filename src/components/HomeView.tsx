import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { PigMascot } from './PigMascot'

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
  const day = new Date().getDay()
  return GREETINGS[day % GREETINGS.length]
}

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const SPLIT_LABELS: Record<string, string> = {
  pull: 'Pull Day — Back & Biceps',
  legs: 'Legs Day — Quads & Calves',
  push: 'Push Day — Chest & Tris',
}
const SPLIT_CYCLE = ['pull', 'legs', 'push', 'pull', 'legs']

function getSuggestedSplit() {
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000,
  )
  return SPLIT_CYCLE[dayOfYear % SPLIT_CYCLE.length]
}

function formatTime(d: Date) {
  let hours = d.getHours()
  const minutes = d.getMinutes()
  const ampm = hours >= 12 ? 'PM' : 'AM'
  hours = hours % 12 || 12
  return `${hours}:${String(minutes).padStart(2, '0')} ${ampm}`
}

export function HomeView({ onStartTraining }: HomeViewProps) {
  const [greetingVisible, setGreetingVisible] = useState(false)
  const [now, setNow] = useState(() => new Date())

  // Tick every second
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const t = setTimeout(() => setGreetingVisible(true), 600)
    return () => clearTimeout(t)
  }, [])

  const dateStr = `${DAYS_OF_WEEK[now.getDay()]}, ${MONTHS[now.getMonth()]} ${now.getDate()}`
  const suggestedSplit = getSuggestedSplit()

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      {/* ── Top bar ── */}
      <div className="px-5 pt-5 pb-2 flex-shrink-0">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-2xs font-display tracking-[0.18em] uppercase text-secondary">
              {dateStr}
            </p>
            <h1 className="text-3xl font-display font-bold text-primary mt-0.5 leading-tight">
              Home
            </h1>
          </div>

          {/* Live clock */}
          <div className="mt-1 text-right">
            <p className="text-2xl font-display font-bold text-primary tabular-nums leading-none">
              {formatTime(now)}
            </p>
            <p className="text-2xs font-display uppercase tracking-[0.14em] text-muted mt-0.5">
              Local Time
            </p>
          </div>
        </div>
      </div>

      {/* ── Scrollable content ── */}
      <div className="flex-1 overflow-y-auto px-5 pb-safe">
        {/* Hero section */}
        <div className="mt-3 mb-5 flex flex-col items-center">
          {/* Pig mascot */}
          <div className="relative">
            <PigMascot variant="idle" size={176} />
            {/* Subtle glow behind pig */}
            <div
              className="absolute inset-0 rounded-full pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(255,45,120,0.09) 0%, transparent 70%)',
              }}
            />
          </div>

          {/* Greeting text — animates in */}
          <div className="h-8 flex items-center mt-1">
            {greetingVisible && (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                className="text-base font-display font-semibold text-secondary text-center"
              >
                {getTodayGreeting()}
              </motion.p>
            )}
          </div>
        </div>

        {/* ── Program card ── */}
        <motion.button
          type="button"
          onClick={onStartTraining}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15, ease: 'easeOut' }}
          whileTap={{ scale: 0.97 }}
          className="w-full text-left rounded-2xl bg-surface border border-border overflow-hidden active:bg-surface-2 transition-colors"
        >
          {/* Accent stripe at top */}
          <div className="h-1 bg-accent w-full" />

          <div className="px-5 pt-5 pb-6">
            <p className="text-2xs font-display font-semibold tracking-[0.18em] uppercase text-secondary mb-2">
              Current Program
            </p>

            <h2 className="text-4xl font-display font-extrabold text-primary leading-none tracking-tight mb-1">
              FINGER
            </h2>

            <div className="w-8 h-0.5 bg-accent my-4" />

            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xs text-muted font-display uppercase tracking-wide mb-0.5">
                  Today
                </p>
                <p className="text-sm font-display font-semibold text-primary">
                  {SPLIT_LABELS[suggestedSplit]}
                </p>
              </div>

              {/* Arrow CTA */}
              <div className="w-11 h-11 rounded-full bg-accent flex items-center justify-center flex-shrink-0 ml-4">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  stroke="white"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3.5 9h11M9.5 3.5L15 9l-5.5 5.5" />
                </svg>
              </div>
            </div>
          </div>
        </motion.button>

        {/* ── Quick stats row ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.28, ease: 'easeOut' }}
          className="mt-4 grid grid-cols-2 gap-3"
        >
          <div className="bg-surface border border-border rounded-xl px-4 py-4">
            <p className="text-2xs font-display uppercase tracking-wide text-muted mb-1">Split</p>
            <p className="text-base font-display font-bold text-primary">Pull · Legs · Push</p>
          </div>
          <div className="bg-surface border border-border rounded-xl px-4 py-4">
            <p className="text-2xs font-display uppercase tracking-wide text-muted mb-1">
              Frequency
            </p>
            <p className="text-base font-display font-bold text-primary">5-Day Cycle</p>
          </div>
        </motion.div>

        <div className="h-6" />
      </div>
    </div>
  )
}
