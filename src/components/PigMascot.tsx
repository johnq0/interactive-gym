interface PigMascotProps {
  variant?: 'idle' | 'celebrate'
  size?: number
  className?: string
}

export function PigMascot({ variant = 'idle', size = 160, className = '' }: PigMascotProps) {
  if (variant === 'celebrate') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        className={className}
        aria-hidden="true"
        style={{ animation: 'pigCelebrate 0.6s cubic-bezier(0.36, 0.07, 0.19, 0.97) infinite' }}
      >
        {/* Left ear */}
        <ellipse cx="67" cy="42" rx="18" ry="20" fill="#FFD4BE" />
        <ellipse cx="67" cy="44" rx="11" ry="13" fill="#FFB4A0" />
        {/* Right ear */}
        <ellipse cx="133" cy="42" rx="18" ry="20" fill="#FFD4BE" />
        <ellipse cx="133" cy="44" rx="11" ry="13" fill="#FFB4A0" />
        {/* Head */}
        <ellipse cx="100" cy="72" rx="38" ry="34" fill="#FFE4D2" />
        {/* Happy eyes (closed/squinting in celebration) */}
        <path d="M85 64 Q90 58 95 64" stroke="#1A1A1A" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M105 64 Q110 58 115 64" stroke="#1A1A1A" strokeWidth="3" fill="none" strokeLinecap="round" />
        {/* Cheeks — extra flush with excitement */}
        <ellipse cx="75" cy="76" rx="12" ry="8" fill="rgba(255,120,100,0.45)" />
        <ellipse cx="125" cy="76" rx="12" ry="8" fill="rgba(255,120,100,0.45)" />
        {/* Big smile */}
        <path d="M82 88 Q100 102 118 88" stroke="#1A1A1A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        {/* Snout */}
        <ellipse cx="100" cy="86" rx="18" ry="14" fill="#FFBFA8" />
        <ellipse cx="93" cy="87" rx="5" ry="4" fill="#E8907A" />
        <ellipse cx="107" cy="87" rx="5" ry="4" fill="#E8907A" />
        {/* Body */}
        <ellipse cx="100" cy="145" rx="30" ry="28" fill="#FFE4D2" />
        {/* Arms raised! */}
        <ellipse cx="55" cy="108" rx="12" ry="8" fill="#FFE4D2" transform="rotate(-70 55 108)" />
        <ellipse cx="145" cy="108" rx="12" ry="8" fill="#FFE4D2" transform="rotate(70 145 108)" />
        {/* Hands */}
        <circle cx="46" cy="92" r="8" fill="#FFE4D2" />
        <circle cx="154" cy="92" r="8" fill="#FFE4D2" />
        {/* Legs */}
        <ellipse cx="86" cy="172" rx="12" ry="8" fill="#FFE4D2" />
        <ellipse cx="114" cy="172" rx="12" ry="8" fill="#FFE4D2" />
        {/* Tail */}
        <path d="M128 138 Q142 128 138 118" stroke="#FFBFA8" strokeWidth="4" fill="none" strokeLinecap="round" />
        {/* Accent dot forehead */}
        <circle cx="100" cy="48" r="6" fill="#C8FF00" opacity="0.9" />
      </svg>
    )
  }

  // Idle variant — the whole component gets the float animation
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 210"
      className={className}
      aria-hidden="true"
      style={{ animation: 'pigFloat 3.2s ease-in-out infinite' }}
    >
      {/* Body (breathes slightly via pigBreath transform-origin center) */}
      <g style={{ animation: 'pigBreath 3.2s ease-in-out infinite', transformOrigin: '100px 148px' }}>
        <ellipse cx="100" cy="148" rx="32" ry="28" fill="#FFE4D2" />
        {/* Left arm */}
        <ellipse cx="60" cy="138" rx="12" ry="8" fill="#FFE4D2" transform="rotate(-20 60 138)" />
        {/* Right arm */}
        <ellipse cx="140" cy="138" rx="12" ry="8" fill="#FFE4D2" transform="rotate(20 140 138)" />
        {/* Tail */}
        <path d="M130 140 Q144 130 140 120" stroke="#FFBFA8" strokeWidth="4" fill="none" strokeLinecap="round" />
        {/* Legs */}
        <ellipse cx="87" cy="174" rx="12" ry="8" fill="#FFE4D2" />
        <ellipse cx="113" cy="174" rx="12" ry="8" fill="#FFE4D2" />
      </g>
      {/* Left ear */}
      <ellipse cx="67" cy="42" rx="18" ry="20" fill="#FFD4BE" />
      <ellipse cx="67" cy="44" rx="11" ry="13" fill="#FFB4A0" />
      {/* Right ear */}
      <ellipse cx="133" cy="42" rx="18" ry="20" fill="#FFD4BE" />
      <ellipse cx="133" cy="44" rx="11" ry="13" fill="#FFB4A0" />
      {/* Head */}
      <ellipse cx="100" cy="72" rx="38" ry="34" fill="#FFE4D2" />
      {/* Eyes */}
      <circle cx="86" cy="64" r="5.5" fill="#1A1A1A" />
      <circle cx="114" cy="64" r="5.5" fill="#1A1A1A" />
      <circle cx="88" cy="62" r="2" fill="white" />
      <circle cx="116" cy="62" r="2" fill="white" />
      {/* Cheeks */}
      <ellipse cx="73" cy="75" rx="10" ry="7" fill="rgba(255,150,120,0.32)" />
      <ellipse cx="127" cy="75" rx="10" ry="7" fill="rgba(255,150,120,0.32)" />
      {/* Snout */}
      <ellipse cx="100" cy="86" rx="18" ry="14" fill="#FFBFA8" />
      <ellipse cx="93" cy="87" rx="5" ry="4" fill="#E8907A" />
      <ellipse cx="107" cy="87" rx="5" ry="4" fill="#E8907A" />
      {/* Accent dot on forehead */}
      <circle cx="100" cy="48" r="6" fill="#C8FF00" opacity="0.9" />
    </svg>
  )
}
