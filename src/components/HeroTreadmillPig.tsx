const FRAMES = [
  '/home-hero-run-1.png',
  '/home-hero-run-2.png',
  '/home-hero-run-3.png',
] as const

interface HeroTreadmillPigProps {
  /** Fixed width in px — used for compact spots (e.g. workout cards) */
  size?: number
  className?: string
  /** hero = large, centered, scales with the card. card = small fixed size */
  layout?: 'hero' | 'card'
}

/** Cycles 3 PNG run frames from /public/home-hero-run-*.png */
export function HeroTreadmillPig({
  size = 260,
  className = '',
  layout = 'card',
}: HeroTreadmillPigProps) {
  if (layout === 'hero') {
    return (
      <div
        className={`hero-treadmill-pig relative select-none w-full max-w-md mx-auto h-[clamp(240px,44vw,380px)] md:h-full md:max-h-[280px] md:max-w-none ${className}`}
        aria-hidden="true"
      >
        {FRAMES.map((src) => (
          <img
            key={src}
            src={src}
            alt=""
            draggable={false}
            className="hero-treadmill-pig__frame absolute inset-0 w-full h-full object-contain object-center"
          />
        ))}
      </div>
    )
  }

  if (layout === 'card') {
    return (
      <div
        className={`hero-treadmill-pig relative select-none h-[140px] w-auto max-w-[90%] aspect-[7/5] drop-shadow-sm ${className}`}
        aria-hidden="true"
      >
        {FRAMES.map((src) => (
          <img
            key={src}
            src={src}
            alt=""
            draggable={false}
            className="hero-treadmill-pig__frame absolute inset-0 w-full h-full object-contain object-center"
          />
        ))}
      </div>
    )
  }

  const h = Math.round(size * 0.72)

  return (
    <div
      className={`hero-treadmill-pig relative select-none ${className}`}
      style={{ width: size, height: h }}
      aria-hidden="true"
    >
      {FRAMES.map((src) => (
        <img
          key={src}
          src={src}
          alt=""
          draggable={false}
          className="hero-treadmill-pig__frame absolute inset-0 w-full h-full object-contain object-bottom"
        />
      ))}
    </div>
  )
}
