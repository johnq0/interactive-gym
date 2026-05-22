import { motion } from 'framer-motion'
import type { AppView } from '../types'

interface NavigationProps {
  activeView: AppView
  onChange: (view: AppView) => void
}

const NAV_ITEMS: { view: AppView; label: string; icon: JSX.Element }[] = [
  {
    view: 'home',
    label: 'Home',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor">
        <path d="M3 9.5L11 3l8 6.5V19a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
        <path d="M8 20v-8h6v8" />
      </svg>
    ),
  },
  {
    view: 'train',
    label: 'Train',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor">
        <circle cx="5" cy="11" r="2" />
        <circle cx="17" cy="11" r="2" />
        <path d="M7 11h8" />
        <path d="M2 11h1M19 11h1" />
        <rect x="9" y="7" width="4" height="8" rx="1" />
      </svg>
    ),
  },
  {
    view: 'progress',
    label: 'Progress',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor">
        <polyline points="3 17 8 11 12 14 17 7" />
        <path d="M17 7h3v3" />
      </svg>
    ),
  },
]

// ── Desktop sidebar ────────────────────────────────────────────────────────

export function DesktopSidebar({ activeView, onChange }: NavigationProps) {
  return (
    <aside className="hidden md:flex flex-col w-56 border-r border-border bg-base flex-shrink-0 h-dvh h-screen sticky top-0">
      {/* Logo */}
      <div className="px-6 pt-8 pb-6 border-b border-border">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center flex-shrink-0">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" strokeWidth="2.2" stroke="white" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="3.5" cy="8" r="1.5" />
              <circle cx="12.5" cy="8" r="1.5" />
              <path d="M5 8h6" />
              <path d="M1 8h1M14 8h1" />
              <rect x="6.5" y="5" width="3" height="6" rx="0.75" />
            </svg>
          </div>
          <span className="font-display font-black text-lg text-primary tracking-tight">PORK</span>
        </div>
        <p className="text-2xs text-muted font-body mt-2">Your workout tracker</p>
      </div>

      {/* Nav links */}
      <nav className="flex flex-col gap-1 px-3 py-4 flex-1">
        {NAV_ITEMS.map(({ view, label, icon }) => {
          const isActive = activeView === view
          return (
            <button
              key={view}
              type="button"
              onClick={() => onChange(view)}
              className="relative flex items-center gap-3 px-3 py-2.5 rounded-xl w-full text-left transition-colors"
              style={{
                background: isActive ? 'rgba(255,45,120,0.12)' : 'transparent',
                color: isActive ? '#FF2D78' : 'var(--color-secondary)',
              }}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-xl"
                  style={{ background: 'rgba(255,45,120,0.1)', border: '1px solid rgba(255,45,120,0.2)' }}
                  transition={{ type: 'spring', damping: 28, stiffness: 280 }}
                />
              )}
              <span className="relative z-10 flex-shrink-0">{icon}</span>
              <span className="relative z-10 text-sm font-display font-semibold">{label}</span>
            </button>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="px-5 pb-6 border-t border-border pt-4">
        <p className="text-[11px] text-muted font-body">
          Built for the gym.<br />
          <span className="text-accent/60">5-day split</span>
        </p>
      </div>
    </aside>
  )
}

// ── Mobile bottom nav ──────────────────────────────────────────────────────

export function Navigation({ activeView, onChange }: NavigationProps) {
  return (
    <nav
      className="md:hidden flex-shrink-0 flex items-center justify-around px-4 pb-safe"
      style={{
        background: 'rgba(14,14,14,0.82)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        borderTop: '1px solid rgba(255,255,255,0.07)',
        height: 70,
      }}
    >
      {NAV_ITEMS.map(({ view, label, icon }) => {
        const isActive = activeView === view
        return (
          <button
            key={view}
            type="button"
            onClick={() => onChange(view)}
            className="relative flex flex-col items-center gap-1 py-2 px-5 rounded-2xl transition-colors"
            style={{ color: isActive ? '#FF2D78' : 'rgba(255,255,255,0.38)' }}
          >
            {isActive && (
              <motion.div
                layoutId="nav-active-pill"
                className="absolute inset-0 rounded-2xl"
                style={{ background: 'rgba(255,45,120,0.1)' }}
                transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              />
            )}
            <span className="relative z-10">{icon}</span>
            <span
              className="relative z-10 text-[10px] font-display font-semibold tracking-wide"
              style={{ color: isActive ? '#FF2D78' : 'rgba(255,255,255,0.38)' }}
            >
              {label}
            </span>
          </button>
        )
      })}
    </nav>
  )
}
