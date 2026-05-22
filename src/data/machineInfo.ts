// Maps exercise IDs → Planet Fitness machine name, location hint, and photo.
// Photos live in /public/machines/ — drop your files there and the app
// picks them up automatically. Supported extensions: jpg, jpeg, png, webp.

export interface MachineInfo {
  machineName: string
  locationHint: string
  /** Path relative to /public  e.g. '/machines/gravitron.jpg' */
  imageUrl: string | null
}

export const MACHINE_INFO: Record<string, MachineInfo> = {
  'assisted-pullup': {
    machineName: 'Gravitron / Assisted Pull-Up & Dip Machine',
    locationHint: 'Strength section — tall unit with steps on both sides',
    imageUrl: '/machines/gravitron.jpg',
  },
  'lat-pulldown': {
    machineName: 'Lat Pulldown Machine',
    locationHint: 'Cable / strength section — seat with overhead bar',
    imageUrl: '/machines/lat-pulldown.jpg',
  },
  'seated-cable-row': {
    machineName: 'Low Cable Row Station',
    locationHint: 'Cable section — seated, foot platform, cable at floor level',
    imageUrl: '/machines/cable-row.jpg',
  },
  'face-pull': {
    machineName: 'Cable Machine — Rope Attachment, High Pulley',
    locationHint: 'Cable crossover tower — set pulley to upper-chest height',
    imageUrl: '/machines/cable-machine.jpg',
  },
  'hammer-curl': {
    machineName: 'Dumbbell Rack',
    locationHint: 'Free weights section — any neutral-grip dumbbells',
    imageUrl: '/machines/dumbbell-rack.jpg',
  },
  'wrist-curl': {
    machineName: 'Dumbbell Rack + Flat Bench',
    locationHint: 'Free weights section — light dumbbells, sit on a bench',
    imageUrl: '/machines/dumbbell-rack.jpg',
  },
  'leg-press': {
    machineName: 'Leg Press Machine',
    locationHint: 'Selectorized strength section — large reclined sled machine',
    imageUrl: '/machines/leg-press.jpg',
  },
  'leg-extension': {
    machineName: 'Leg Extension Machine',
    locationHint: 'Lower body section — seat with ankle roller pad in front',
    imageUrl: '/machines/leg-extension.jpg',
  },
  'calf-raise': {
    machineName: 'Seated Calf Raise Machine',
    locationHint: 'Lower body section — knee pads, balls of feet on edge of platform',
    imageUrl: '/machines/calf-raise.jpg',
  },
  'ab-machine': {
    machineName: 'Ab Crunch Machine',
    locationHint: 'Core / ab section — chest handles, weight stack behind seat',
    imageUrl: '/machines/ab-machine.jpg',
  },
  'hanging-knee-raise': {
    machineName: 'Not reliably at Planet Fitness',
    locationHint: 'Most PF locations lack a captain\'s chair — substitute with the Ab Crunch Machine',
    imageUrl: null,
  },
  'ab-crunch': {
    machineName: 'Ab Crunch Machine or Stretching Mat',
    locationHint: 'Core section — use the machine with resistance or the mat for bodyweight',
    imageUrl: '/machines/ab-machine.jpg',
  },
  'smith-incline': {
    machineName: 'Smith Machine + Adjustable Bench',
    locationHint: 'Smith machine area — set bench to 30–45°, slide it under the bar',
    imageUrl: '/machines/smith-machine.jpg',
  },
  'db-shoulder-press': {
    machineName: 'Adjustable Bench + Dumbbell Rack',
    locationHint: 'Free weights section — set bench upright to 90°',
    imageUrl: '/machines/dumbbell-rack.jpg',
  },
  'dips': {
    machineName: 'Gravitron / Assisted Pull-Up & Dip Machine',
    locationHint: 'Same machine as pull-ups — grab the dip handles (wider, lower)',
    imageUrl: '/machines/gravitron.jpg',
  },
  'lateral-raise': {
    machineName: 'Dumbbell Rack',
    locationHint: 'Free weights section — go lighter than you think you need',
    imageUrl: '/machines/dumbbell-rack.jpg',
  },
  'tricep-pushdown': {
    machineName: 'Cable Machine — High Pulley',
    locationHint: 'Cable section — set pulley to highest position, rope or straight bar',
    imageUrl: '/machines/cable-machine.jpg',
  },
  'ab-crunch-pull': {
    machineName: 'Ab Crunch Machine or Stretching Mat',
    locationHint: 'Core section — use the machine with resistance or the mat for bodyweight',
    imageUrl: '/machines/ab-machine.jpg',
  },
  'ab-crunch-legs': {
    machineName: 'Ab Crunch Machine or Stretching Mat',
    locationHint: 'Core section — use the machine with resistance or the mat for bodyweight',
    imageUrl: '/machines/ab-machine.jpg',
  },
  'ab-crunch-push': {
    machineName: 'Ab Crunch Machine or Stretching Mat',
    locationHint: 'Core section — use the machine with resistance or the mat for bodyweight',
    imageUrl: '/machines/ab-machine.jpg',
  },
  'ab-crunch-end': {
    machineName: 'Ab Crunch Machine or Stretching Mat',
    locationHint: 'Core section — use the machine with resistance or the mat for bodyweight',
    imageUrl: '/machines/ab-machine.jpg',
  },
}

/** Filename hint for empty machine photo state */
export function getMachineImageFilename(exerciseId: string): string | null {
  const url = MACHINE_INFO[exerciseId]?.imageUrl
  if (!url) return null
  return url.split('/').pop() ?? null
}

export function getMachineInfo(exerciseId: string): MachineInfo | null {
  return MACHINE_INFO[exerciseId] ?? null
}
