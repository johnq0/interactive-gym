interface PigMascotProps {
  variant?: 'idle' | 'celebrate'
  size?: number
  className?: string
}

// Shared palette — warm chibi pig colors matching the reference images
const C = {
  body: '#FFD4C2',       // main skin
  bodyLight: '#FFE8DF',  // lighter highlight areas
  inner: '#FFBAA8',      // inner ears, snout base
  nostril: '#E8907A',    // nostrils
  outline: '#C05030',    // dark warm brown-pink outline
  eyeWhite: '#FFFFFF',
  eyePupil: '#1A0A06',
  shine: '#FFFFFF',
  cheek: 'rgba(240,80,80,0.28)',
  sweat: '#88CCFF',
  barbellBar: '#B0B0B8',
  barbellPlate: '#555560',
  barbellRing: '#404048',
  shadow: 'rgba(0,0,0,0.12)',
} as const

export function PigMascot({ variant = 'idle', size = 160, className = '' }: PigMascotProps) {
  if (variant === 'celebrate') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 210"
        className={className}
        aria-hidden="true"
        style={{ animation: 'pigCelebrate 0.55s cubic-bezier(0.36,0.07,0.19,0.97) infinite' }}
      >
        {/* Shadow */}
        <ellipse cx="100" cy="208" rx="48" ry="8" fill={C.shadow} />

        {/* ── BODY ── */}
        <ellipse cx="100" cy="162" rx="44" ry="38" fill={C.body} stroke={C.outline} strokeWidth="2.5" />
        {/* Belly highlight */}
        <ellipse cx="100" cy="158" rx="24" ry="20" fill={C.bodyLight} />

        {/* ── LEFT ARM raised high ── */}
        <ellipse cx="50" cy="118" rx="14" ry="26" fill={C.body} stroke={C.outline} strokeWidth="2.5" transform="rotate(-38 50 118)" />
        <circle cx="36" cy="98" r="12" fill={C.body} stroke={C.outline} strokeWidth="2.5" />

        {/* ── RIGHT ARM raised high ── */}
        <ellipse cx="150" cy="118" rx="14" ry="26" fill={C.body} stroke={C.outline} strokeWidth="2.5" transform="rotate(38 150 118)" />
        <circle cx="164" cy="98" r="12" fill={C.body} stroke={C.outline} strokeWidth="2.5" />

        {/* ── LEGS ── */}
        <ellipse cx="80" cy="200" rx="22" ry="14" fill={C.body} stroke={C.outline} strokeWidth="2.5" />
        <ellipse cx="120" cy="200" rx="22" ry="14" fill={C.body} stroke={C.outline} strokeWidth="2.5" />

        {/* ── TAIL ── */}
        <path d="M140 155 Q158 143 154 130 Q152 122 158 118" stroke={C.inner} strokeWidth="4" fill="none" strokeLinecap="round" />

        {/* ── EARS ── */}
        <ellipse cx="70" cy="64" rx="22" ry="26" fill={C.body} stroke={C.outline} strokeWidth="2.5" />
        <ellipse cx="70" cy="67" rx="13" ry="17" fill={C.inner} />
        <ellipse cx="130" cy="64" rx="22" ry="26" fill={C.body} stroke={C.outline} strokeWidth="2.5" />
        <ellipse cx="130" cy="67" rx="13" ry="17" fill={C.inner} />

        {/* ── HEAD ── */}
        <ellipse cx="100" cy="104" rx="48" ry="44" fill={C.body} stroke={C.outline} strokeWidth="2.5" />

        {/* ── EYES — star/happy squint ── */}
        {/* Left eye */}
        <circle cx="80" cy="94" r="11" fill={C.eyeWhite} stroke={C.outline} strokeWidth="1.5" />
        <circle cx="82" cy="95" r="6.5" fill={C.eyePupil} />
        <circle cx="84" cy="92" r="2.5" fill={C.shine} />
        <circle cx="79" cy="97" r="1.2" fill={C.shine} />
        {/* Right eye */}
        <circle cx="120" cy="94" r="11" fill={C.eyeWhite} stroke={C.outline} strokeWidth="1.5" />
        <circle cx="122" cy="95" r="6.5" fill={C.eyePupil} />
        <circle cx="124" cy="92" r="2.5" fill={C.shine} />
        <circle cx="119" cy="97" r="1.2" fill={C.shine} />

        {/* ── CHEEKS ── */}
        <ellipse cx="67" cy="108" rx="13" ry="9" fill={C.cheek} />
        <ellipse cx="133" cy="108" rx="13" ry="9" fill={C.cheek} />

        {/* ── SNOUT ── */}
        <ellipse cx="100" cy="120" rx="24" ry="17" fill={C.inner} stroke={C.outline} strokeWidth="2" />
        <ellipse cx="91" cy="122" rx="6.5" ry="5" fill={C.nostril} />
        <ellipse cx="109" cy="122" rx="6.5" ry="5" fill={C.nostril} />

        {/* ── BIG SMILE ── */}
        <path d="M78 132 Q100 148 122 132" stroke={C.outline} strokeWidth="3" fill="none" strokeLinecap="round" />

        {/* ── SPARKLE STARS around head ── */}
        <path d="M162 55 l3 8 3-8-8 3 8 3z" fill="#FF2D78" opacity="0.8" />
        <path d="M36 60 l2 6 2-6-6 2 6 2z" fill="#FF2D78" opacity="0.6" />
        <path d="M156 30 l2 5 2-5-5 2 5 2z" fill="#FFD4E8" opacity="0.9" />
      </svg>
    )
  }

  // ── IDLE variant — chibi pig doing overhead barbell press, happy face ──
  return (
    <div
      className={className}
      style={{
        width: size,
        height: size,
        display: 'inline-block',
        animation: 'pigFloat 3s ease-in-out infinite',
      }}
      aria-hidden="true"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 240"
        style={{
          display: 'block',
          animation: 'pigBreath 4s ease-in-out infinite',
        }}
      >
      {/* Ground shadow */}
      <ellipse cx="100" cy="237" rx="48" ry="7" fill={C.shadow} />

      {/* ── BARBELL (overhead) ── */}
      {/* Left outer collar ring */}
      <rect x="4" y="14" width="8" height="46" rx="4" fill={C.barbellRing} />
      {/* Left weight plate */}
      <rect x="12" y="18" width="20" height="38" rx="5" fill={C.barbellPlate} />
      {/* Left inner collar */}
      <rect x="32" y="26" width="8" height="22" rx="3" fill={C.barbellRing} />
      {/* Bar */}
      <rect x="40" y="30" width="120" height="12" rx="6" fill={C.barbellBar} />
      {/* Bar highlight */}
      <rect x="40" y="31" width="120" height="4" rx="3" fill="rgba(255,255,255,0.3)" />
      {/* Right inner collar */}
      <rect x="160" y="26" width="8" height="22" rx="3" fill={C.barbellRing} />
      {/* Right weight plate */}
      <rect x="168" y="18" width="20" height="38" rx="5" fill={C.barbellPlate} />
      {/* Right outer collar ring */}
      <rect x="188" y="14" width="8" height="46" rx="4" fill={C.barbellRing} />

      {/* ── LEFT ARM (raised, holding bar) ── */}
      {/* Upper arm */}
      <ellipse cx="52" cy="88" rx="14" ry="24" fill={C.body} stroke={C.outline} strokeWidth="2.5" transform="rotate(-18 52 88)" />
      {/* Forearm */}
      <ellipse cx="44" cy="58" rx="12" ry="18" fill={C.body} stroke={C.outline} strokeWidth="2.5" transform="rotate(-8 44 58)" />

      {/* ── RIGHT ARM (raised, holding bar) ── */}
      {/* Upper arm */}
      <ellipse cx="148" cy="88" rx="14" ry="24" fill={C.body} stroke={C.outline} strokeWidth="2.5" transform="rotate(18 148 88)" />
      {/* Forearm */}
      <ellipse cx="156" cy="58" rx="12" ry="18" fill={C.body} stroke={C.outline} strokeWidth="2.5" transform="rotate(8 156 58)" />

      {/* ── BODY ── */}
      <ellipse cx="100" cy="172" rx="46" ry="40" fill={C.body} stroke={C.outline} strokeWidth="2.5" />
      {/* Belly tummy highlight */}
      <ellipse cx="100" cy="168" rx="26" ry="22" fill={C.bodyLight} />

      {/* ── LEGS ── */}
      <ellipse cx="80" cy="213" rx="22" ry="14" fill={C.body} stroke={C.outline} strokeWidth="2.5" />
      <ellipse cx="120" cy="213" rx="22" ry="14" fill={C.body} stroke={C.outline} strokeWidth="2.5" />
      {/* Feet/hooves */}
      <ellipse cx="78" cy="222" rx="16" ry="9" fill={C.inner} stroke={C.outline} strokeWidth="2" />
      <ellipse cx="122" cy="222" rx="16" ry="9" fill={C.inner} stroke={C.outline} strokeWidth="2" />

      {/* ── TAIL ── */}
      <path d="M142 168 Q160 156 156 142 Q154 134 160 130" stroke={C.inner} strokeWidth="4.5" fill="none" strokeLinecap="round" />

      {/* ── EARS (behind head, drawn first) ── */}
      <ellipse cx="66" cy="72" rx="23" ry="27" fill={C.body} stroke={C.outline} strokeWidth="2.5" />
      <ellipse cx="66" cy="75" rx="14" ry="18" fill={C.inner} />
      <ellipse cx="134" cy="72" rx="23" ry="27" fill={C.body} stroke={C.outline} strokeWidth="2.5" />
      <ellipse cx="134" cy="75" rx="14" ry="18" fill={C.inner} />

      {/* ── HEAD ── */}
      <ellipse cx="100" cy="112" rx="50" ry="46" fill={C.body} stroke={C.outline} strokeWidth="2.5" />

      {/* ── EYES — large, happy, with multiple shine dots ── */}
      {/* Left eye */}
      <circle cx="80" cy="100" r="12" fill={C.eyeWhite} stroke={C.outline} strokeWidth="2" />
      <circle cx="82" cy="101" r="7" fill={C.eyePupil} />
      <circle cx="85" cy="97" r="3" fill={C.shine} />
      <circle cx="80" cy="103" r="1.4" fill={C.shine} />
      {/* Right eye */}
      <circle cx="120" cy="100" r="12" fill={C.eyeWhite} stroke={C.outline} strokeWidth="2" />
      <circle cx="122" cy="101" r="7" fill={C.eyePupil} />
      <circle cx="125" cy="97" r="3" fill={C.shine} />
      <circle cx="120" cy="103" r="1.4" fill={C.shine} />

      {/* ── CHEEKS ── */}
      <ellipse cx="66" cy="114" rx="13" ry="9" fill={C.cheek} />
      <ellipse cx="134" cy="114" rx="13" ry="9" fill={C.cheek} />

      {/* ── SNOUT ── */}
      <ellipse cx="100" cy="126" rx="26" ry="18" fill={C.inner} stroke={C.outline} strokeWidth="2.2" />
      {/* Snout highlight */}
      <ellipse cx="100" cy="121" rx="16" ry="7" fill="rgba(255,255,255,0.18)" />
      {/* Nostrils */}
      <ellipse cx="90" cy="128" rx="7" ry="5.5" fill={C.nostril} />
      <ellipse cx="110" cy="128" rx="7" ry="5.5" fill={C.nostril} />

      {/* ── HAPPY SMILE ── */}
      <path d="M79 140 Q100 156 121 140" stroke={C.outline} strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* Tiny teeth */}
      <path d="M88 140 Q100 148 112 140 L112 143 Q100 152 88 143Z" fill="white" />

      {/* ── SWEAT DROP (effort detail, charming) ── */}
      <path d="M138 72 Q141 63 145 72 Q143 79 138 72Z" fill={C.sweat} opacity="0.85" />
    </svg>
    </div>
  )
}
