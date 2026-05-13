export type WorkoutType = 'pull' | 'legs' | 'push'

export type AnimationType =
  | 'pullup'
  | 'latPulldown'
  | 'seatedRow'
  | 'facePull'
  | 'curl'
  | 'wristCurl'
  | 'legPress'
  | 'legExtension'
  | 'calfRaise'
  | 'abMachine'
  | 'hangingKneeRaise'
  | 'crunch'
  | 'inclinePress'
  | 'shoulderPress'
  | 'dips'
  | 'lateralRaise'
  | 'tricepPushdown'

export interface Exercise {
  id: string
  name: string
  workoutType: WorkoutType
  muscleGroup: string
  animationType: AnimationType
  hasPlanetFitness: boolean
  planetFitnessNote: string
  instructions: string[]
  formCues: string[]
}

export interface SetLog {
  id: string
  exercise_name: string
  workout_type: WorkoutType
  set_number: number
  weight: number | null
  reps: number
  logged_at: string
  created_at: string
}

export interface SetInput {
  weight: number | null
  reps: number
}

export interface ProgressPoint {
  date: string
  maxWeight: number | null
  maxReps: number
  totalVolume: number
  isPR: boolean
}

export type AppView = 'home' | 'train' | 'progress'
