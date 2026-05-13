import type { AppView } from '../types'

interface NavigationProps {
  activeView: AppView
  onChange: (view: AppView) => void
}

export function Navigation({ activeView, onChange }: NavigationProps) {
  return (
    <nav className="flex-shrink-0 bg-surface border-t border-border pb-safe">
      <div className="flex items-stretch h-16">
        <NavItem
          label="Home"
          active={activeView === 'home'}
          onClick={() => onChange('home')}
          icon={
            <svg
              width="22"
              height="22"
              viewBox="0 0 22 22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 9.5L11 3l8 6.5V19a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
              <path d="M8 20v-8h6v8" />
            </svg>
          }
        />
        <NavItem
          label="Train"
          active={activeView === 'train'}
          onClick={() => onChange('train')}
          icon={
            <svg
              width="22"
              height="22"
              viewBox="0 0 22 22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            >
              <path d="M3 11h2m12 0h2M5 11V7.5h2v7H5V11zm10 0V7.5h2v7h-2V11zm-8 0h8" />
            </svg>
          }
        />
        <NavItem
          label="Progress"
          active={activeView === 'progress'}
          onClick={() => onChange('progress')}
          icon={
            <svg
              width="22"
              height="22"
              viewBox="0 0 22 22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 16l4.5-5 4 3.5 4.5-7L20 10" />
              <path d="M3 19h16" strokeWidth="1.4" />
            </svg>
          }
        />
      </div>
    </nav>
  )
}

function NavItem({
  label,
  active,
  onClick,
  icon,
}: {
  label: string
  active: boolean
  onClick: () => void
  icon: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex-1 flex flex-col items-center justify-center gap-1 transition-colors ${
        active ? 'text-accent' : 'text-muted active:text-secondary'
      }`}
    >
      {icon}
      <span
        className={`text-2xs font-display font-semibold uppercase tracking-[0.1em] ${
          active ? 'text-accent' : 'text-muted'
        }`}
      >
        {label}
      </span>
    </button>
  )
}
