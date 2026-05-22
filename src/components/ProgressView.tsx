import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAllLogs } from '../hooks/useAllLogs'
import { useSessionSets } from '../hooks/useSessionSets'
import { ProgressExercisesPanel } from './ProgressExercisesPanel'
import type { WorkoutType } from '../types'
import type { SessionSummary } from '../hooks/useAllLogs'

// ── Config ─────────────────────────────────────────────────────────────────

const WORKOUT_CONFIG: Record<WorkoutType, {
  label: string
  subtitle: string
  gradient: string
  accent: string
  dot: string
}> = {
  pull: {
    label: 'PULL',
    subtitle: 'Back · Biceps · Forearms',
    gradient: 'linear-gradient(145deg, #FF2D78 0%, #9C27B0 100%)',
    accent: '#f8bbd0',
    dot: '#f48fb1',
  },
  legs: {
    label: 'LEGS',
    subtitle: 'Quads · Calves · Core',
    gradient: 'linear-gradient(145deg, #0288D1 0%, #1A237E 100%)',
    accent: '#b3e5fc',
    dot: '#81d4fa',
  },
  push: {
    label: 'PUSH',
    subtitle: 'Chest · Shoulders · Triceps',
    gradient: 'linear-gradient(145deg, #FF6D00 0%, #B71C1C 100%)',
    accent: '#ffe0b2',
    dot: '#ffcc80',
  },
}

const WORKOUT_TYPES: WorkoutType[] = ['pull', 'legs', 'push']

const DAYS_SHORT = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']
const DAYS_MIN = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
const MONTHS_FULL = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

// ── Helpers ────────────────────────────────────────────────────────────────

function isoDate(d: Date) {
  return d.toISOString().slice(0, 10)
}

function today() {
  return isoDate(new Date())
}

function daysInMonth(y: number, m: number) {
  return new Date(y, m + 1, 0).getDate()
}

function firstDayOfMonth(y: number, m: number) {
  return new Date(y, m, 1).getDay()
}

function addDays(base: Date, n: number) {
  const d = new Date(base)
  d.setDate(d.getDate() + n)
  return d
}

// ── Week strip ─────────────────────────────────────────────────────────────

interface WeekStripProps {
  accent: string
  dot: string
  datesWithLogs: Set<string>
  sessionsByDate: Map<string, SessionSummary>
  onSelectDay: (date: string) => void
  selectedDay: string | null
}

function WeekStrip({ accent, dot, datesWithLogs, sessionsByDate, onSelectDay, selectedDay }: WeekStripProps) {
  const todayStr = today()
  // Show 14 days: 7 before today + today + 6 after
  const base = new Date()
  const days = Array.from({ length: 14 }, (_, i) => addDays(base, i - 7))

  return (
    <div className="overflow-x-auto pb-1 -mx-1">
      <div className="flex gap-1 min-w-max px-1">
        {days.map((d) => {
          const ds = isoDate(d)
          const hasLog = datesWithLogs.has(ds)
          const isToday = ds === todayStr
          const isSelected = selectedDay === ds
          const session = sessionsByDate.get(ds)

          return (
            <button
              key={ds}
              type="button"
              onClick={() => hasLog && onSelectDay(ds)}
              className="flex flex-col items-center gap-1 rounded-xl py-2 px-2 w-9 flex-shrink-0 transition-colors"
              style={{
                background: isSelected
                  ? 'rgba(255,255,255,0.22)'
                  : isToday
                    ? 'rgba(255,255,255,0.12)'
                    : 'transparent',
              }}
            >
              <span className="text-[10px] font-display" style={{ color: isToday ? 'white' : 'rgba(255,255,255,0.4)' }}>
                {DAYS_SHORT[d.getDay()]}
              </span>
              <span
                className="text-sm font-display font-bold"
                style={{
                  color: isToday
                    ? 'white'
                    : hasLog
                      ? 'rgba(255,255,255,0.9)'
                      : 'rgba(255,255,255,0.28)',
                }}
              >
                {d.getDate()}
              </span>
              {/* dot — colored by session type */}
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{
                  background: hasLog
                    ? session
                      ? WORKOUT_CONFIG[session.workoutType].dot
                      : dot
                    : 'transparent',
                }}
              />
            </button>
          )
        })}
      </div>
    </div>
  )
}

// ── Month calendar ─────────────────────────────────────────────────────────

interface MonthCalendarProps {
  year: number
  month: number
  onPrev: () => void
  onNext: () => void
  datesWithLogs: Set<string>
  sessionsByDate: Map<string, SessionSummary>
  onSelectDay: (date: string) => void
  selectedDay: string | null
}

function MonthCalendar({
  year, month, onPrev, onNext,
  datesWithLogs, sessionsByDate,
  onSelectDay, selectedDay,
}: MonthCalendarProps) {
  const todayStr = today()
  const totalDays = daysInMonth(year, month)
  const firstDay = firstDayOfMonth(year, month)
  const cells = [...Array(firstDay).fill(null), ...Array.from({ length: totalDays }, (_, i) => i + 1)]
  // Pad to full weeks
  while (cells.length % 7 !== 0) cells.push(null)

  return (
    <div>
      {/* Month nav */}
      <div className="flex items-center justify-between mb-3">
        <button type="button" onClick={onPrev} className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.1)' }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round"><path d="M9 2L4 7l5 5" /></svg>
        </button>
        <p className="text-sm font-display font-bold text-white">{MONTHS_FULL[month]} {year}</p>
        <button type="button" onClick={onNext} className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.1)' }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round"><path d="M5 2l5 5-5 5" /></svg>
        </button>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 mb-1">
        {DAYS_MIN.map((d) => (
          <div key={d} className="text-center text-[10px] font-display text-white/35 py-1">{d}</div>
        ))}
      </div>

      {/* Cells */}
      <div className="grid grid-cols-7 gap-y-1">
        {cells.map((day, idx) => {
          if (!day) return <div key={`pad-${idx}`} />
          const ds = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
          const hasLog = datesWithLogs.has(ds)
          const isToday = ds === todayStr
          const isSelected = selectedDay === ds
          const session = sessionsByDate.get(ds)

          return (
            <button
              key={ds}
              type="button"
              onClick={() => hasLog && onSelectDay(ds)}
              className="flex flex-col items-center gap-0.5 py-1 rounded-lg"
              style={{
                background: isSelected
                  ? 'rgba(255,255,255,0.2)'
                  : isToday
                    ? 'rgba(255,255,255,0.1)'
                    : 'transparent',
              }}
            >
              <span
                className="text-xs font-display font-semibold"
                style={{
                  color: isToday
                    ? 'white'
                    : hasLog
                      ? 'rgba(255,255,255,0.9)'
                      : 'rgba(255,255,255,0.3)',
                }}
              >
                {day}
              </span>
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{
                  background: hasLog
                    ? session
                      ? WORKOUT_CONFIG[session.workoutType].dot
                      : 'rgba(255,255,255,0.4)'
                    : 'transparent',
                }}
              />
            </button>
          )
        })}
      </div>
    </div>
  )
}

// ── Session detail panel ───────────────────────────────────────────────────

function SessionDetail({ summary }: { summary: SessionSummary }) {
  const cfg = WORKOUT_CONFIG[summary.workoutType]
  const dateObj = new Date(summary.date + 'T12:00:00')
  const label = dateObj.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
  const { setsByExercise, loading } = useSessionSets(summary.date)

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.2 }}
      className="mt-3 rounded-xl p-3"
      style={{ background: 'rgba(0,0,0,0.25)' }}
    >
      <div className="flex items-center justify-between mb-2">
        <p className="text-xs font-display font-bold text-white">{label}</p>
        <span className="text-[10px] font-display font-semibold px-2 py-0.5 rounded-full" style={{ background: cfg.accent + '30', color: cfg.accent }}>
          {cfg.label}
        </span>
      </div>
      <div className="flex gap-4 mb-3">
        <div>
          <p className="text-[10px] text-white/40">Sets</p>
          <p className="text-sm font-display font-bold text-white">{summary.setCount}</p>
        </div>
        <div>
          <p className="text-[10px] text-white/40">Volume</p>
          <p className="text-sm font-display font-bold text-white">
            {summary.totalVolume > 0 ? `${summary.totalVolume.toLocaleString()} lb` : '—'}
          </p>
        </div>
      </div>

      {loading ? (
        <p className="text-[10px] text-white/50">Loading sets…</p>
      ) : (
        <div className="space-y-2 max-h-40 overflow-y-auto">
          {Array.from(setsByExercise.entries()).map(([name, sets]) => (
            <div key={name} className="rounded-lg px-2 py-1.5" style={{ background: 'rgba(255,255,255,0.06)' }}>
              <p className="text-[10px] font-display font-semibold text-white/90 truncate">{name}</p>
              <p className="text-[10px] font-body text-white/55 mt-0.5">
                {sets.map((s) => (s.weight != null ? `${s.weight}×${s.reps}` : `${s.reps} reps`)).join(' · ')}
              </p>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  )
}

// ── Expandable workout card ────────────────────────────────────────────────

interface WorkoutCardProps {
  type: WorkoutType
  isExpanded: boolean
  isHidden: boolean
  onToggle: () => void
  datesWithLogs: Set<string>
  sessionsByDate: Map<string, SessionSummary>
  calMonth: { year: number; month: number }
  onCalPrev: () => void
  onCalNext: () => void
}

function WorkoutCard({
  type, isExpanded, isHidden,
  onToggle, datesWithLogs, sessionsByDate,
  calMonth, onCalPrev, onCalNext,
}: WorkoutCardProps) {
  const cfg = WORKOUT_CONFIG[type]
  const [showFullCal, setShowFullCal] = useState(false)
  const [selectedDay, setSelectedDay] = useState<string | null>(null)

  const daySession = selectedDay ? sessionsByDate.get(selectedDay) ?? null : null

  // Count sessions for this type
  const typeSessionCount = Array.from(sessionsByDate.values()).filter(
    (s) => s.workoutType === type
  ).length

  return (
    <motion.div
      layout
      animate={{ flex: isExpanded ? 6 : 1 }}
      transition={{ type: 'spring', damping: 26, stiffness: 200 }}
      style={{
        overflow: 'hidden',
        minHeight: 0,
        borderRadius: '1rem',
        background: cfg.gradient,
        cursor: isExpanded ? 'default' : 'pointer',
        position: 'relative',
      }}
      onClick={!isExpanded ? onToggle : undefined}
    >
      {/* Glow blob */}
      <div
        style={{
          position: 'absolute',
          right: 24,
          top: '50%',
          transform: 'translateY(-50%)',
          width: 80,
          height: 80,
          borderRadius: '50%',
          background: cfg.accent,
          opacity: 0.12,
          filter: 'blur(24px)',
          pointerEvents: 'none',
        }}
      />

      <div className="flex flex-col h-full px-4 py-3 relative z-10">
        {/* Header row — always visible */}
        <div className="flex items-center justify-between flex-shrink-0">
          <div>
            <p className="text-[10px] font-display uppercase tracking-[0.16em] text-white/50">
              {cfg.subtitle}
            </p>
            <p className="text-xl font-display font-black text-white leading-tight">
              {cfg.label}
            </p>
          </div>

          {isExpanded ? (
            <button
              type="button"
              onClick={onToggle}
              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: 'rgba(255,255,255,0.15)' }}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round"><path d="M11 3L3 11M3 3l8 8" /></svg>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              {typeSessionCount > 0 && (
                <span
                  className="text-[10px] font-display font-bold px-2 py-0.5 rounded-full"
                  style={{ background: cfg.accent + '30', color: cfg.accent }}
                >
                  {typeSessionCount} sessions
                </span>
              )}
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center"
                style={{ background: 'rgba(255,255,255,0.12)' }}
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round"><path d="M2 6h8M6 2l4 4-4 4" /></svg>
              </div>
            </div>
          )}
        </div>

        {/* Expanded content */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, delay: 0.1 }}
              className="flex-1 min-h-0 overflow-y-auto mt-3"
            >
              {/* Week / Month toggle */}
              <div className="flex items-center gap-2 mb-3">
                <button
                  type="button"
                  onClick={() => { setShowFullCal(false); setSelectedDay(null) }}
                  className="text-xs font-display font-semibold px-3 py-1 rounded-full transition-colors"
                  style={{
                    background: !showFullCal ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.06)',
                    color: !showFullCal ? 'white' : 'rgba(255,255,255,0.5)',
                  }}
                >
                  Week
                </button>
                <button
                  type="button"
                  onClick={() => { setShowFullCal(true); setSelectedDay(null) }}
                  className="text-xs font-display font-semibold px-3 py-1 rounded-full transition-colors"
                  style={{
                    background: showFullCal ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.06)',
                    color: showFullCal ? 'white' : 'rgba(255,255,255,0.5)',
                  }}
                >
                  Month
                </button>
              </div>

              <AnimatePresence mode="wait">
                {!showFullCal ? (
                  <motion.div
                    key="week"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.18 }}
                  >
                    <WeekStrip
                      accent={cfg.accent}
                      dot={cfg.dot}
                      datesWithLogs={datesWithLogs}
                      sessionsByDate={sessionsByDate}
                      onSelectDay={setSelectedDay}
                      selectedDay={selectedDay}
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="month"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.18 }}
                  >
                    <MonthCalendar
                      year={calMonth.year}
                      month={calMonth.month}
                      onPrev={onCalPrev}
                      onNext={onCalNext}
                      datesWithLogs={datesWithLogs}
                      sessionsByDate={sessionsByDate}
                      onSelectDay={setSelectedDay}
                      selectedDay={selectedDay}
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Session detail */}
              <AnimatePresence>
                {selectedDay && daySession && (
                  <SessionDetail key={selectedDay} summary={daySession} />
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

// ── Main view ──────────────────────────────────────────────────────────────

export function ProgressView() {
  const now = new Date()
  const [viewTab, setViewTab] = useState<'sessions' | 'exercises'>('sessions')
  const [calMonth, setCalMonth] = useState({ year: now.getFullYear(), month: now.getMonth() })
  const [expanded, setExpanded] = useState<WorkoutType | null>(null)

  const { datesWithLogs, sessionSummaries, loading } = useAllLogs(calMonth.year, calMonth.month)

  const sessionsByDate = new Map<string, SessionSummary>(sessionSummaries.map((s) => [s.date, s]))

  const handleToggle = useCallback((type: WorkoutType) => {
    setExpanded((prev) => (prev === type ? null : type))
  }, [])

  const handleCalPrev = useCallback(() => {
    setCalMonth((prev) => {
      const d = new Date(prev.year, prev.month - 1, 1)
      return { year: d.getFullYear(), month: d.getMonth() }
    })
  }, [])

  const handleCalNext = useCallback(() => {
    setCalMonth((prev) => {
      const d = new Date(prev.year, prev.month + 1, 1)
      return { year: d.getFullYear(), month: d.getMonth() }
    })
  }, [])

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <div className="px-5 pt-5 pb-3 flex-shrink-0">
        <p className="text-2xs font-display tracking-[0.18em] uppercase text-secondary">
          {MONTHS_FULL[now.getMonth()]} {now.getFullYear()}
        </p>
        <h1 className="text-3xl font-display font-bold text-primary mt-0.5 leading-tight">Progress</h1>
        {loading && viewTab === 'sessions' && (
          <p className="text-2xs text-muted mt-1">Loading logs…</p>
        )}

        <div className="flex rounded-lg bg-surface-3 p-0.5 mt-4">
          {(['sessions', 'exercises'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setViewTab(tab)}
              className={`flex-1 py-2 rounded-md text-xs font-display font-semibold tracking-wide uppercase transition-colors ${
                viewTab === tab
                  ? 'bg-surface-2 text-primary shadow-sm'
                  : 'text-muted hover:text-secondary'
              }`}
            >
              {tab === 'sessions' ? 'Sessions' : 'Exercises'}
            </button>
          ))}
        </div>
      </div>

      {viewTab === 'exercises' ? (
        <ProgressExercisesPanel />
      ) : (
        <div
          className="flex-1 min-h-0 flex flex-col gap-2 px-4 pb-4"
          style={{ overflowY: expanded ? 'hidden' : 'visible' }}
        >
          {WORKOUT_TYPES.map((type) => (
            <WorkoutCard
              key={type}
              type={type}
              isExpanded={expanded === type}
              isHidden={expanded !== null && expanded !== type}
              onToggle={() => handleToggle(type)}
              datesWithLogs={datesWithLogs}
              sessionsByDate={sessionsByDate}
              calMonth={calMonth}
              onCalPrev={handleCalPrev}
              onCalNext={handleCalNext}
            />
          ))}

          <div className="pb-safe h-2 flex-shrink-0" />
        </div>
      )}
    </div>
  )
}
