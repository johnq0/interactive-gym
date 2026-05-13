import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAllLogs } from '../hooks/useAllLogs'
import type { SessionSummary } from '../hooks/useAllLogs'

const DAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]
const WORKOUT_COLORS: Record<string, string> = {
  pull: 'text-blue-400',
  legs: 'text-purple-400',
  push: 'text-orange-400',
}
const WORKOUT_BG: Record<string, string> = {
  pull: 'bg-blue-400/15 border-blue-400/25',
  legs: 'bg-purple-400/15 border-purple-400/25',
  push: 'bg-orange-400/15 border-orange-400/25',
}

function formatSessionDate(dateStr: string) {
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
}

function SessionCard({ session }: { session: SessionSummary }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      className="bg-surface border border-border rounded-xl overflow-hidden"
    >
      {/* Card header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <div>
          <p className="text-2xs text-secondary font-display uppercase tracking-wide">
            {formatSessionDate(session.date)}
          </p>
          <span
            className={`inline-block mt-1 text-2xs font-display font-bold uppercase tracking-wide px-2 py-0.5 rounded-full border ${WORKOUT_BG[session.workoutType]}`}
          >
            <span className={WORKOUT_COLORS[session.workoutType]}>
              {session.workoutType.charAt(0).toUpperCase() + session.workoutType.slice(1)}
            </span>
          </span>
        </div>
        <div className="text-right">
          <p className="text-lg font-display font-bold text-primary">{session.setCount}</p>
          <p className="text-2xs text-muted font-body">sets</p>
        </div>
      </div>

      {/* Exercises list */}
      <div className="px-4 py-3">
        <div className="flex flex-wrap gap-1.5">
          {session.exercises.map((ex, i) => (
            <span
              key={i}
              className="text-2xs font-body text-secondary bg-surface-3 rounded-full px-2.5 py-1"
            >
              {ex}
            </span>
          ))}
        </div>
        {session.totalVolume > 0 && (
          <p className="text-2xs text-muted font-display mt-2">
            {session.totalVolume.toFixed(0)} lb total volume
          </p>
        )}
      </div>
    </motion.div>
  )
}

export function ProgressCalendar() {
  const today = new Date()
  const [year, setYear] = useState(today.getFullYear())
  const [month, setMonth] = useState(today.getMonth())
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const summariesRef = useRef<HTMLDivElement>(null)

  const { datesWithLogs, sessionSummaries, loading } = useAllLogs(year, month)

  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const todayStr = today.toISOString().split('T')[0]

  const prevMonth = () => {
    if (month === 0) { setYear(y => y - 1); setMonth(11) }
    else setMonth(m => m - 1)
  }
  const nextMonth = () => {
    if (month === 11) { setYear(y => y + 1); setMonth(0) }
    else setMonth(m => m + 1)
  }

  const handleDayTap = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    if (!datesWithLogs.has(dateStr)) return
    setSelectedDate(dateStr)
    setTimeout(() => {
      summariesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 50)
  }

  const filteredSummaries = selectedDate
    ? sessionSummaries.filter((s) => s.date === selectedDate)
    : sessionSummaries

  const isCurrentMonth = year === today.getFullYear() && month === today.getMonth()

  return (
    <div className="space-y-4">
      {/* Calendar card */}
      <div className="bg-surface border border-border rounded-xl overflow-hidden">
        {/* Month navigation */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <button
            type="button"
            onClick={prevMonth}
            className="w-9 h-9 flex items-center justify-center rounded-lg text-secondary active:bg-surface-3 transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M10 3L5 8l5 5" />
            </svg>
          </button>
          <p className="text-sm font-display font-semibold text-primary tracking-wide">
            {MONTH_NAMES[month]} {year}
          </p>
          <button
            type="button"
            onClick={nextMonth}
            disabled={isCurrentMonth}
            className="w-9 h-9 flex items-center justify-center rounded-lg text-secondary active:bg-surface-3 disabled:opacity-30 transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M6 3l5 5-5 5" />
            </svg>
          </button>
        </div>

        {/* Day-of-week headers */}
        <div className="grid grid-cols-7 border-b border-border">
          {DAY_LABELS.map((label, i) => (
            <div key={i} className="text-center py-2">
              <span className="text-2xs font-display font-semibold uppercase tracking-wide text-muted">
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* Day grid */}
        <div className="grid grid-cols-7">
          {/* Empty cells for first row */}
          {Array.from({ length: firstDay }).map((_, i) => (
            <div key={`e-${i}`} className="h-10" />
          ))}

          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
            const hasLog = datesWithLogs.has(dateStr)
            const isToday = dateStr === todayStr
            const isSelected = selectedDate === dateStr

            return (
              <button
                key={day}
                type="button"
                onClick={() => handleDayTap(day)}
                disabled={!hasLog}
                className={`h-10 flex flex-col items-center justify-center gap-0.5 transition-colors relative ${
                  hasLog ? 'active:bg-surface-3' : 'cursor-default'
                } ${isSelected ? 'bg-accent-dim rounded' : ''}`}
              >
                <span
                  className={`text-sm font-display font-semibold leading-none ${
                    isToday
                      ? 'text-accent'
                      : hasLog
                      ? 'text-primary'
                      : 'text-muted'
                  }`}
                >
                  {day}
                </span>
                {/* Dot indicator for days with logs */}
                {hasLog && (
                  <span
                    className={`w-1 h-1 rounded-full ${isToday ? 'bg-accent' : 'bg-accent/60'}`}
                  />
                )}
              </button>
            )
          })}
        </div>

        {/* Legend */}
        <div className="px-4 py-2.5 border-t border-border flex items-center gap-3">
          {loading && (
            <span className="w-3 h-3 border border-border-strong border-t-accent rounded-full animate-spin" />
          )}
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="text-2xs text-muted font-body">Session logged</span>
          </div>
          {selectedDate && (
            <button
              type="button"
              onClick={() => setSelectedDate(null)}
              className="ml-auto text-2xs text-secondary font-display font-semibold underline"
            >
              Show all
            </button>
          )}
        </div>
      </div>

      {/* Session summaries */}
      <div ref={summariesRef}>
        <div className="flex items-center justify-between mb-3 px-0.5">
          <p className="text-2xs font-display font-semibold tracking-[0.15em] uppercase text-secondary">
            {selectedDate ? 'Session' : `Sessions — ${MONTH_NAMES[month]}`}
          </p>
          {filteredSummaries.length > 0 && (
            <span className="text-2xs text-muted font-body">{filteredSummaries.length} total</span>
          )}
        </div>

        <AnimatePresence mode="popLayout">
          {filteredSummaries.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-surface border border-border rounded-xl px-4 py-8 flex flex-col items-center gap-2"
            >
              <div className="w-8 h-8 rounded-full border-2 border-dashed border-muted flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="text-muted">
                  <circle cx="7" cy="7" r="5.5" />
                  <path d="M7 4v3.5l2 2" />
                </svg>
              </div>
              <p className="text-sm text-muted font-body text-center">
                {selectedDate ? 'No session on this day.' : 'No sessions this month yet.'}
              </p>
            </motion.div>
          ) : (
            <div className="space-y-3">
              {filteredSummaries.map((session) => (
                <SessionCard key={session.date} session={session} />
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
