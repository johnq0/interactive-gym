interface AnimatedTreadmillLegsProps {
  size?: number
  className?: string
}

/** Chibi-style running legs on a treadmill — reference hero visual */
export function AnimatedTreadmillLegs({ size = 280, className = '' }: AnimatedTreadmillLegsProps) {
  const h = Math.round(size * 0.72)
  return (
    <svg
      width={size}
      height={h}
      viewBox="0 0 280 200"
      className={className}
      aria-hidden="true"
    >
      {/* Treadmill base */}
      <rect x="20" y="148" width="240" height="28" rx="8" fill="#2a2a32" />
      <rect x="28" y="154" width="224" height="16" rx="4" fill="#1a1a22" />
      {/* Belt stripes — scroll animation */}
      <g className="treadmill-belt">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <rect
            key={i}
            x={36 + i * 28}
            y="158"
            width="14"
            height="8"
            rx="2"
            fill="#3a3a44"
            opacity="0.7"
          />
        ))}
      </g>
      {/* Console post */}
      <rect x="228" y="88" width="12" height="62" rx="3" fill="#333340" />
      <rect x="218" y="82" width="32" height="18" rx="4" fill="#444450" />

      {/* Left leg group */}
      <g className="run-leg-left" style={{ transformOrigin: '118px 130px' }}>
        {/* Shorts */}
        <path
          d="M108 108 Q118 98 128 108 L130 128 Q118 132 106 128 Z"
          fill="#FF2D78"
          stroke="#C02060"
          strokeWidth="1.5"
        />
        {/* Thigh */}
        <ellipse cx="118" cy="118" rx="14" ry="22" fill="#FFD4C2" stroke="#C05030" strokeWidth="1.5" />
        {/* Calf / shoe */}
        <g className="run-calf-left" style={{ transformOrigin: '118px 140px' }}>
          <ellipse cx="118" cy="142" rx="10" ry="18" fill="#FFD4C2" stroke="#C05030" strokeWidth="1.5" />
          <ellipse cx="118" cy="162" rx="16" ry="10" fill="#C8FF00" stroke="#8AB800" strokeWidth="1.5" />
          <ellipse cx="118" cy="164" rx="18" ry="6" fill="#333" />
        </g>
      </g>

      {/* Right leg group — offset phase via CSS */}
      <g className="run-leg-right" style={{ transformOrigin: '162px 130px' }}>
        <path
          d="M152 108 Q162 98 172 108 L174 128 Q162 132 150 128 Z"
          fill="#FF2D78"
          stroke="#C02060"
          strokeWidth="1.5"
        />
        <ellipse cx="162" cy="118" rx="14" ry="22" fill="#FFD4C2" stroke="#C05030" strokeWidth="1.5" />
        <g className="run-calf-right" style={{ transformOrigin: '162px 140px' }}>
          <ellipse cx="162" cy="142" rx="10" ry="18" fill="#FFD4C2" stroke="#C05030" strokeWidth="1.5" />
          <ellipse cx="162" cy="162" rx="16" ry="10" fill="#C8FF00" stroke="#8AB800" strokeWidth="1.5" />
          <ellipse cx="162" cy="164" rx="18" ry="6" fill="#333" />
        </g>
      </g>
    </svg>
  )
}
