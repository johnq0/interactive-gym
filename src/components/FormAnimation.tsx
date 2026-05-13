import type { AnimationType } from '../types'

interface FormAnimationProps {
  type: AnimationType
}

const STROKE = '#FF2D78'
const STROKE_DIM = 'rgba(255,45,120,0.3)'
const DUR = '2s'

export function FormAnimation({ type }: FormAnimationProps) {
  const baseProps = {
    stroke: STROKE,
    strokeWidth: 2.2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none',
  }

  const dimProps = { ...baseProps, stroke: STROKE_DIM }

  switch (type) {
    case 'pullup':
      return (
        <svg viewBox="0 0 100 120" className="w-full h-full" aria-hidden="true">
          {/* Bar */}
          <line x1="20" y1="12" x2="80" y2="12" {...baseProps} strokeWidth={3} />
          {/* Body group — animates up/down */}
          <g style={{ animation: `pullUpBody ${DUR} ease-in-out infinite`, transformOrigin: '50px 30px' }}>
            {/* Arms */}
            <line x1="38" y1="12" x2="38" y2="30" {...baseProps} />
            <line x1="62" y1="12" x2="62" y2="30" {...baseProps} />
            {/* Head */}
            <circle cx="50" cy="36" r="7" {...baseProps} />
            {/* Torso */}
            <line x1="50" y1="43" x2="50" y2="72" {...baseProps} />
            {/* Hips */}
            <line x1="40" y1="60" x2="60" y2="60" {...dimProps} />
            {/* Legs */}
            <line x1="44" y1="72" x2="38" y2="95" {...baseProps} />
            <line x1="56" y1="72" x2="62" y2="95" {...baseProps} />
            {/* Feet */}
            <line x1="38" y1="95" x2="34" y2="100" {...baseProps} />
            <line x1="62" y1="95" x2="66" y2="100" {...baseProps} />
          </g>
          {/* Motion arrows */}
          <line x1="10" y1="55" x2="10" y2="35" stroke={STROKE_DIM} strokeWidth={1.5} strokeDasharray="3 3" />
          <polyline points="7,38 10,33 13,38" fill="none" stroke={STROKE_DIM} strokeWidth={1.5} />
        </svg>
      )

    case 'latPulldown':
      return (
        <svg viewBox="0 0 100 120" className="w-full h-full" aria-hidden="true">
          {/* Overhead cable */}
          <line x1="50" y1="0" x2="50" y2="8" {...dimProps} />
          {/* Pulley */}
          <circle cx="50" cy="10" r="4" {...baseProps} fill="none" />
          {/* Bar — animates down */}
          <g style={{ animation: `latPullBar ${DUR} ease-in-out infinite`, transformOrigin: '50px 20px' }}>
            <line x1="22" y1="20" x2="78" y2="20" {...baseProps} strokeWidth={2.5} />
            {/* Hands */}
            <circle cx="22" cy="20" r="3" {...baseProps} />
            <circle cx="78" cy="20" r="3" {...baseProps} />
            {/* Arms */}
            <line x1="22" y1="20" x2="36" y2="40" {...baseProps} />
            <line x1="78" y1="20" x2="64" y2="40" {...baseProps} />
          </g>
          {/* Seated body — static */}
          <circle cx="50" cy="47" r="7" {...baseProps} />
          <line x1="50" y1="54" x2="50" y2="80" {...baseProps} />
          {/* Bench */}
          <line x1="30" y1="80" x2="70" y2="80" {...baseProps} strokeWidth={2.5} />
          {/* Legs */}
          <line x1="44" y1="80" x2="38" y2="100" {...baseProps} />
          <line x1="56" y1="80" x2="62" y2="100" {...baseProps} />
          {/* Feet */}
          <line x1="38" y1="100" x2="30" y2="104" {...baseProps} />
          <line x1="62" y1="100" x2="70" y2="104" {...baseProps} />
          {/* Cable */}
          <line x1="50" y1="10" x2="50" y2="14" {...dimProps} strokeDasharray="2 2" />
        </svg>
      )

    case 'seatedRow':
      return (
        <svg viewBox="0 0 110 120" className="w-full h-full" aria-hidden="true">
          {/* Cable machine */}
          <rect x="2" y="20" width="10" height="80" {...baseProps} rx="2" />
          <circle cx="7" cy="65" r="5" {...baseProps} />
          {/* Rope — animates */}
          <g style={{ animation: `rowArms ${DUR} ease-in-out infinite`, transformOrigin: '7px 65px' }}>
            <line x1="7" y1="65" x2="45" y2="68" {...baseProps} strokeDasharray="3 2" />
          </g>
          {/* Seated person */}
          <circle cx="62" cy="44" r="8" {...baseProps} />
          <line x1="62" y1="52" x2="62" y2="82" {...baseProps} />
          {/* Bench */}
          <line x1="48" y1="82" x2="86" y2="82" {...baseProps} strokeWidth={2.5} />
          {/* Foot platform */}
          <line x1="14" y1="105" x2="45" y2="105" {...baseProps} strokeWidth={2} />
          {/* Legs */}
          <line x1="56" y1="82" x2="30" y2="105" {...baseProps} />
          <line x1="68" y1="82" x2="42" y2="105" {...baseProps} />
          {/* Arms — animate */}
          <g style={{ animation: `rowArms ${DUR} ease-in-out infinite`, transformOrigin: '62px 60px' }}>
            <line x1="62" y1="60" x2="45" y2="68" {...baseProps} />
            <line x1="45" y1="68" x2="30" y2="68" {...baseProps} />
          </g>
        </svg>
      )

    case 'facePull':
      return (
        <svg viewBox="0 0 110 120" className="w-full h-full" aria-hidden="true">
          {/* Cable machine */}
          <rect x="2" y="10" width="10" height="50" {...baseProps} rx="2" />
          <circle cx="7" cy="35" r="5" {...baseProps} />
          {/* Rope — animates length */}
          <g style={{ animation: `facePullRope ${DUR} ease-in-out infinite`, transformOrigin: '7px 35px' }}>
            <line x1="7" y1="35" x2="55" y2="40" {...baseProps} strokeDasharray="3 2" />
            <line x1="7" y1="35" x2="55" y2="30" {...baseProps} strokeDasharray="3 2" />
          </g>
          {/* Standing person */}
          <circle cx="76" cy="34" r="8" {...baseProps} />
          <line x1="76" y1="42" x2="76" y2="74" {...baseProps} />
          {/* Arms pulling back — wide elbows */}
          <g style={{ animation: `facePullRope ${DUR} ease-in-out infinite`, transformOrigin: '76px 52px' }}>
            <line x1="76" y1="52" x2="55" y2="40" {...baseProps} />
            <line x1="76" y1="52" x2="55" y2="30" {...baseProps} />
          </g>
          {/* Legs */}
          <line x1="70" y1="74" x2="65" y2="105" {...baseProps} />
          <line x1="82" y1="74" x2="87" y2="105" {...baseProps} />
          <line x1="65" y1="105" x2="58" y2="108" {...baseProps} />
          <line x1="87" y1="105" x2="94" y2="108" {...baseProps} />
        </svg>
      )

    case 'curl':
      return (
        <svg viewBox="0 0 80 120" className="w-full h-full" aria-hidden="true">
          {/* Standing person */}
          <circle cx="40" cy="18" r="8" {...baseProps} />
          <line x1="40" y1="26" x2="40" y2="60" {...baseProps} />
          {/* Shoulder point */}
          <line x1="28" y1="34" x2="52" y2="34" {...dimProps} />
          {/* Right arm — static */}
          <line x1="28" y1="34" x2="22" y2="55" {...baseProps} />
          <line x1="22" y1="55" x2="20" y2="72" {...baseProps} />
          {/* Left arm — curls */}
          <line x1="52" y1="34" x2="58" y2="55" {...baseProps} />
          <g style={{ animation: `curlArm ${DUR} ease-in-out infinite`, transformOrigin: '58px 55px' }}>
            <line x1="58" y1="55" x2="60" y2="72" {...baseProps} />
            {/* Dumbbell */}
            <rect x="55" y="70" width="10" height="4" {...baseProps} rx="2" />
            <line x1="57" y1="70" x2="57" y2="66" {...baseProps} />
            <line x1="63" y1="70" x2="63" y2="66" {...baseProps} />
          </g>
          {/* Left dumbbell static */}
          <rect x="15" y="70" width="10" height="4" {...baseProps} rx="2" />
          <line x1="17" y1="70" x2="17" y2="66" {...baseProps} />
          <line x1="23" y1="70" x2="23" y2="66" {...baseProps} />
          {/* Legs */}
          <line x1="34" y1="60" x2="30" y2="90" {...baseProps} />
          <line x1="46" y1="60" x2="50" y2="90" {...baseProps} />
          <line x1="30" y1="90" x2="24" y2="95" {...baseProps} />
          <line x1="50" y1="90" x2="56" y2="95" {...baseProps} />
        </svg>
      )

    case 'wristCurl':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          {/* Bench */}
          <rect x="15" y="55" width="70" height="8" {...baseProps} rx="3" />
          {/* Forearm — flat on bench */}
          <line x1="20" y1="52" x2="65" y2="52" {...baseProps} strokeWidth={3} />
          {/* Wrist + hand — animates */}
          <g style={{ animation: `wristFlick ${DUR} ease-in-out infinite`, transformOrigin: '65px 52px' }}>
            <line x1="65" y1="52" x2="78" y2="48" {...baseProps} />
            {/* Dumbbell */}
            <rect x="74" y="44" width="12" height="4" {...baseProps} rx="2" />
            <line x1="76" y1="44" x2="76" y2="40" {...baseProps} />
            <line x1="84" y1="44" x2="84" y2="40" {...baseProps} />
          </g>
          {/* Sitting knees hint */}
          <line x1="25" y1="63" x2="25" y2="90" {...dimProps} />
          <line x1="55" y1="63" x2="55" y2="90" {...dimProps} />
          {/* Label line */}
          <line x1="20" y1="75" x2="70" y2="75" stroke="none" />
        </svg>
      )

    case 'legPress':
      return (
        <svg viewBox="0 0 120 110" className="w-full h-full" aria-hidden="true">
          {/* Machine seat / back */}
          <rect x="10" y="55" width="40" height="30" {...baseProps} rx="4" />
          {/* Sled track */}
          <line x1="50" y1="30" x2="115" y2="80" {...baseProps} strokeWidth={2} />
          {/* Sled platform — animates */}
          <g style={{ animation: `legPressLegs ${DUR} ease-in-out infinite`, transformOrigin: '50px 65px' }}>
            <rect x="70" y="35" width="35" height="10" {...baseProps} rx="3" />
            {/* Upper legs */}
            <line x1="50" y1="60" x2="75" y2="45" {...baseProps} strokeWidth={2.5} />
            <line x1="50" y1="70" x2="75" y2="55" {...baseProps} strokeWidth={2.5} />
            {/* Lower legs */}
            <line x1="75" y1="45" x2="80" y2="40" {...baseProps} />
            <line x1="75" y1="55" x2="80" y2="50" {...baseProps} />
          </g>
          {/* Body / head */}
          <circle cx="20" cy="48" r="8" {...baseProps} />
          <line x1="20" y1="56" x2="20" y2="75" {...baseProps} />
        </svg>
      )

    case 'legExtension':
      return (
        <svg viewBox="0 0 100 120" className="w-full h-full" aria-hidden="true">
          {/* Machine frame */}
          <rect x="10" y="45" width="40" height="50" {...baseProps} rx="4" />
          {/* Seat */}
          <rect x="12" y="60" width="36" height="8" {...baseProps} rx="2" fill={STROKE_DIM} />
          {/* Seated person */}
          <circle cx="30" cy="48" r="8" {...baseProps} />
          <line x1="30" y1="56" x2="30" y2="68" {...baseProps} />
          {/* Thighs — static */}
          <line x1="30" y1="68" x2="55" y2="68" {...baseProps} strokeWidth={2.5} />
          <line x1="30" y1="72" x2="55" y2="72" {...baseProps} strokeWidth={2.5} />
          {/* Lower leg — animates up */}
          <g style={{ animation: `legExtendKnee ${DUR} ease-in-out infinite`, transformOrigin: '55px 70px' }}>
            <line x1="55" y1="70" x2="75" y2="100" {...baseProps} strokeWidth={2.5} />
            {/* Pad */}
            <line x1="70" y1="98" x2="80" y2="103" {...baseProps} strokeWidth={3} />
            {/* Foot */}
            <line x1="75" y1="100" x2="82" y2="105" {...baseProps} />
          </g>
          {/* Machine pivot */}
          <circle cx="55" cy="70" r="4" {...baseProps} />
          {/* Weight stack hint */}
          <rect x="65" y="50" width="12" height="30" {...dimProps} rx="2" />
        </svg>
      )

    case 'calfRaise':
      return (
        <svg viewBox="0 0 80 120" className="w-full h-full" aria-hidden="true">
          {/* Standing person */}
          <circle cx="40" cy="14" r="8" {...baseProps} />
          <line x1="40" y1="22" x2="40" y2="58" {...baseProps} />
          <line x1="28" y1="32" x2="52" y2="32" {...dimProps} />
          {/* Arms at sides */}
          <line x1="28" y1="32" x2="24" y2="55" {...baseProps} />
          <line x1="52" y1="32" x2="56" y2="55" {...baseProps} />
          {/* Upper legs */}
          <line x1="34" y1="58" x2="30" y2="80" {...baseProps} />
          <line x1="46" y1="58" x2="50" y2="80" {...baseProps} />
          {/* Lower legs + heels — animate up */}
          <g style={{ animation: `calfHeelRise ${DUR} ease-in-out infinite`, transformOrigin: '40px 80px' }}>
            <line x1="30" y1="80" x2="28" y2="105" {...baseProps} />
            <line x1="50" y1="80" x2="52" y2="105" {...baseProps} />
            {/* Feet on toes */}
            <line x1="28" y1="105" x2="22" y2="108" {...baseProps} />
            <line x1="52" y1="105" x2="58" y2="108" {...baseProps} />
          </g>
          {/* Platform edge */}
          <line x1="10" y1="110" x2="70" y2="110" {...baseProps} strokeWidth={2} />
          {/* Motion arrows */}
          <polyline points="15,90 12,84 9,90" fill="none" stroke={STROKE_DIM} strokeWidth={1.5} />
          <line x1="12" y1="105" x2="12" y2="82" stroke={STROKE_DIM} strokeWidth={1.5} strokeDasharray="3 3" />
        </svg>
      )

    case 'abMachine':
      return (
        <svg viewBox="0 0 100 120" className="w-full h-full" aria-hidden="true">
          {/* Machine seat + back */}
          <rect x="20" y="60" width="60" height="40" {...baseProps} rx="4" />
          <rect x="22" y="62" width="56" height="8" {...baseProps} rx="2" fill={STROKE_DIM} />
          {/* Seated person — torso animates */}
          <circle cx="50" cy="44" r="8" {...baseProps} />
          <g style={{ animation: `abCrunchTorso ${DUR} ease-in-out infinite`, transformOrigin: '50px 62px' }}>
            <line x1="50" y1="52" x2="50" y2="70" {...baseProps} />
            {/* Arms gripping handles */}
            <line x1="50" y1="56" x2="36" y2="50" {...baseProps} />
            <line x1="50" y1="56" x2="64" y2="50" {...baseProps} />
            {/* Handle pads */}
            <circle cx="34" cy="48" r="3" {...baseProps} />
            <circle cx="66" cy="48" r="3" {...baseProps} />
          </g>
          {/* Legs over pad */}
          <line x1="44" y1="70" x2="35" y2="95" {...baseProps} />
          <line x1="56" y1="70" x2="65" y2="95" {...baseProps} />
        </svg>
      )

    case 'hangingKneeRaise':
      return (
        <svg viewBox="0 0 100 130" className="w-full h-full" aria-hidden="true">
          {/* Bar */}
          <line x1="15" y1="10" x2="85" y2="10" {...baseProps} strokeWidth={3} />
          {/* Arms */}
          <line x1="35" y1="10" x2="35" y2="28" {...baseProps} />
          <line x1="65" y1="10" x2="65" y2="28" {...baseProps} />
          {/* Head */}
          <circle cx="50" cy="34" r="8" {...baseProps} />
          {/* Torso */}
          <line x1="50" y1="42" x2="50" y2="72" {...baseProps} />
          {/* Hips */}
          <line x1="40" y1="65" x2="60" y2="65" {...dimProps} />
          {/* Upper legs — static position */}
          <line x1="43" y1="72" x2="37" y2="88" {...baseProps} />
          <line x1="57" y1="72" x2="63" y2="88" {...baseProps} />
          {/* Lower legs / knees — animate up */}
          <g style={{ animation: `hangingKneeLift ${DUR} ease-in-out infinite`, transformOrigin: '40px 88px' }}>
            <line x1="37" y1="88" x2="33" y2="110" {...baseProps} />
            <line x1="33" y1="110" x2="29" y2="118" {...baseProps} />
          </g>
          <g style={{ animation: `hangingKneeLift ${DUR} ease-in-out infinite`, transformOrigin: '63px 88px' }}>
            <line x1="63" y1="88" x2="67" y2="110" {...baseProps} />
            <line x1="67" y1="110" x2="71" y2="118" {...baseProps} />
          </g>
        </svg>
      )

    case 'crunch':
      return (
        <svg viewBox="0 0 120 100" className="w-full h-full" aria-hidden="true">
          {/* Floor */}
          <line x1="5" y1="90" x2="115" y2="90" {...baseProps} strokeWidth={2} />
          {/* Lower legs — static on floor */}
          <line x1="55" y1="90" x2="80" y2="80" {...baseProps} strokeWidth={2.5} />
          <line x1="55" y1="90" x2="60" y2="70" {...baseProps} strokeWidth={2.5} />
          {/* Upper legs up to knees */}
          <line x1="35" y1="90" x2="55" y2="80" {...baseProps} strokeWidth={2.5} />
          <line x1="35" y1="90" x2="40" y2="70" {...baseProps} strokeWidth={2.5} />
          {/* Torso — crunches upward */}
          <g style={{ animation: `abCrunchTorso ${DUR} ease-in-out infinite`, transformOrigin: '35px 88px' }}>
            <line x1="35" y1="88" x2="12" y2="80" {...baseProps} strokeWidth={2.5} />
            {/* Head */}
            <circle cx="8" cy="75" r="7" {...baseProps} />
            {/* Arms at head */}
            <line x1="12" y1="78" x2="20" y2="72" {...baseProps} />
            <line x1="12" y1="82" x2="20" y2="86" {...baseProps} />
          </g>
          {/* Motion arc */}
          <path d="M 30,82 Q 18,65 10,70" fill="none" stroke={STROKE_DIM} strokeWidth={1.5} strokeDasharray="3 3" />
        </svg>
      )

    case 'inclinePress':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
          {/* Incline bench */}
          <line x1="10" y1="100" x2="90" y2="65" {...baseProps} strokeWidth={3} />
          <line x1="10" y1="100" x2="10" y2="112" {...baseProps} strokeWidth={2} />
          <line x1="90" y1="65" x2="95" y2="75" {...baseProps} strokeWidth={2} />
          {/* Bench leg */}
          <line x1="50" y1="83" x2="50" y2="112" {...dimProps} strokeWidth={2} />
          {/* Person lying on bench */}
          {/* Head */}
          <circle cx="15" cy="90" r="7" {...baseProps} />
          {/* Torso */}
          <line x1="20" y1="93" x2="75" y2="68" {...baseProps} strokeWidth={2.5} />
          {/* Hips */}
          <line x1="75" y1="68" x2="80" y2="78" {...dimProps} />
          {/* Bar — animates up */}
          <g style={{ animation: `pressBench ${DUR} ease-in-out infinite`, transformOrigin: '50px 68px' }}>
            <line x1="25" y1="72" x2="75" y2="58" {...baseProps} strokeWidth={3} />
            {/* Weight plates */}
            <rect x="14" y="70" width="6" height="10" {...baseProps} rx="2" />
            <rect x="82" y="52" width="6" height="10" {...baseProps} rx="2" />
          </g>
          {/* Arms connecting torso to bar */}
          <g style={{ animation: `pressBench ${DUR} ease-in-out infinite`, transformOrigin: '45px 75px' }}>
            <line x1="38" y1="82" x2="38" y2="73" {...baseProps} />
            <line x1="58" y1="73" x2="58" y2="64" {...baseProps} />
          </g>
        </svg>
      )

    case 'shoulderPress':
      return (
        <svg viewBox="0 0 100 120" className="w-full h-full" aria-hidden="true">
          {/* Seated on bench */}
          <line x1="25" y1="90" x2="75" y2="90" {...baseProps} strokeWidth={3} />
          {/* Head */}
          <circle cx="50" cy="32" r="8" {...baseProps} />
          {/* Torso */}
          <line x1="50" y1="40" x2="50" y2="72" {...baseProps} />
          {/* Arms + dumbbells — animate press up */}
          <g style={{ animation: `shoulderPressArms ${DUR} ease-in-out infinite`, transformOrigin: '50px 52px' }}>
            {/* Left arm */}
            <line x1="42" y1="52" x2="28" y2="60" {...baseProps} />
            <line x1="28" y1="60" x2="20" y2="52" {...baseProps} />
            {/* Left dumbbell */}
            <rect x="14" y="48" width="12" height="5" {...baseProps} rx="2" />
            <line x1="16" y1="48" x2="16" y2="44" {...baseProps} />
            <line x1="24" y1="48" x2="24" y2="44" {...baseProps} />
            {/* Right arm */}
            <line x1="58" y1="52" x2="72" y2="60" {...baseProps} />
            <line x1="72" y1="60" x2="80" y2="52" {...baseProps} />
            {/* Right dumbbell */}
            <rect x="74" y="48" width="12" height="5" {...baseProps} rx="2" />
            <line x1="76" y1="48" x2="76" y2="44" {...baseProps} />
            <line x1="84" y1="48" x2="84" y2="44" {...baseProps} />
          </g>
          {/* Legs */}
          <line x1="44" y1="72" x2="38" y2="90" {...baseProps} />
          <line x1="56" y1="72" x2="62" y2="90" {...baseProps} />
          <line x1="38" y1="90" x2="30" y2="100" {...baseProps} />
          <line x1="62" y1="90" x2="70" y2="100" {...baseProps} />
        </svg>
      )

    case 'dips':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
          {/* Dip bars */}
          <line x1="20" y1="30" x2="20" y2="80" {...baseProps} strokeWidth={3} />
          <line x1="100" y1="30" x2="100" y2="80" {...baseProps} strokeWidth={3} />
          <line x1="10" y1="30" x2="30" y2="30" {...baseProps} strokeWidth={2} />
          <line x1="90" y1="30" x2="110" y2="30" {...baseProps} strokeWidth={2} />
          {/* Person — body animates down */}
          <g style={{ animation: `dipBody ${DUR} ease-in-out infinite`, transformOrigin: '60px 45px' }}>
            {/* Head */}
            <circle cx="60" cy="20" r="8" {...baseProps} />
            {/* Torso */}
            <line x1="60" y1="28" x2="60" y2="58" {...baseProps} />
            {/* Arms */}
            <line x1="60" y1="40" x2="20" y2="38" {...baseProps} />
            <line x1="60" y1="40" x2="100" y2="38" {...baseProps} />
            {/* Legs bent */}
            <line x1="54" y1="58" x2="45" y2="80" {...baseProps} />
            <line x1="66" y1="58" x2="75" y2="80" {...baseProps} />
            {/* Shins tucked back */}
            <line x1="45" y1="80" x2="48" y2="68" {...baseProps} />
            <line x1="75" y1="80" x2="72" y2="68" {...baseProps} />
          </g>
        </svg>
      )

    case 'lateralRaise':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
          {/* Standing person */}
          <circle cx="60" cy="18" r="8" {...baseProps} />
          <line x1="60" y1="26" x2="60" y2="62" {...baseProps} />
          {/* Arms — animate up */}
          <g style={{ animation: `lateralRaiseArms ${DUR} ease-in-out infinite`, transformOrigin: '60px 36px' }}>
            {/* Left arm */}
            <line x1="52" y1="36" x2="20" y2="52" {...baseProps} />
            {/* Left dumbbell */}
            <rect x="12" y="50" width="12" height="5" {...baseProps} rx="2" />
            {/* Right arm */}
            <line x1="68" y1="36" x2="100" y2="52" {...baseProps} />
            {/* Right dumbbell */}
            <rect x="96" y="50" width="12" height="5" {...baseProps} rx="2" />
          </g>
          {/* Legs */}
          <line x1="54" y1="62" x2="50" y2="92" {...baseProps} />
          <line x1="66" y1="62" x2="70" y2="92" {...baseProps} />
          <line x1="50" y1="92" x2="44" y2="98" {...baseProps} />
          <line x1="70" y1="92" x2="76" y2="98" {...baseProps} />
        </svg>
      )

    case 'tricepPushdown':
      return (
        <svg viewBox="0 0 100 120" className="w-full h-full" aria-hidden="true">
          {/* Cable overhead */}
          <line x1="50" y1="0" x2="50" y2="10" {...dimProps} />
          <circle cx="50" cy="12" r="4" {...baseProps} />
          {/* Cable down */}
          <line x1="50" y1="16" x2="50" y2="40" {...dimProps} strokeDasharray="2 2" />
          {/* Bar attachment */}
          <line x1="35" y1="40" x2="65" y2="40" {...baseProps} strokeWidth={2.5} />
          {/* Standing person */}
          <circle cx="50" cy="20" r="7" {...baseProps} />
          <line x1="50" y1="27" x2="50" y2="60" {...baseProps} />
          {/* Shoulders */}
          <line x1="38" y1="34" x2="62" y2="34" {...dimProps} />
          {/* Upper arms — pinned to sides */}
          <line x1="38" y1="34" x2="36" y2="52" {...baseProps} />
          <line x1="62" y1="34" x2="64" y2="52" {...baseProps} />
          {/* Forearms — animate down */}
          <g style={{ animation: `tricepPushForearm ${DUR} ease-in-out infinite`, transformOrigin: '36px 52px' }}>
            <line x1="36" y1="52" x2="35" y2="72" {...baseProps} />
          </g>
          <g style={{ animation: `tricepPushForearm ${DUR} ease-in-out infinite`, transformOrigin: '64px 52px' }}>
            <line x1="64" y1="52" x2="65" y2="72" {...baseProps} />
          </g>
          {/* Legs */}
          <line x1="44" y1="60" x2="40" y2="88" {...baseProps} />
          <line x1="56" y1="60" x2="60" y2="88" {...baseProps} />
          <line x1="40" y1="88" x2="34" y2="94" {...baseProps} />
          <line x1="60" y1="88" x2="66" y2="94" {...baseProps} />
        </svg>
      )

    default:
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <circle cx="50" cy="25" r="8" {...baseProps} />
          <line x1="50" y1="33" x2="50" y2="65" {...baseProps} />
          <line x1="30" y1="45" x2="70" y2="45" {...baseProps} />
          <line x1="44" y1="65" x2="38" y2="88" {...baseProps} />
          <line x1="56" y1="65" x2="62" y2="88" {...baseProps} />
        </svg>
      )
  }
}
