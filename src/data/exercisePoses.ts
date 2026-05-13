/**
 * Maps exercise IDs to their pig-pose illustration paths.
 * All currently point to the placeholder — drop in real pose images
 * at /public/poses/<filename> and update the mapping below.
 *
 * Naming convention: /poses/<exercise-id>.png (or .svg)
 */

const PLACEHOLDER = '/poses/placeholder.svg'

export const EXERCISE_POSES: Record<string, string> = {
  'assisted-pullup': PLACEHOLDER,
  'lat-pulldown': PLACEHOLDER,
  'seated-cable-row': PLACEHOLDER,
  'face-pull': PLACEHOLDER,
  'hammer-curl': PLACEHOLDER,
  'wrist-curl': PLACEHOLDER,
  'leg-press': PLACEHOLDER,
  'leg-extension': PLACEHOLDER,
  'calf-raise': PLACEHOLDER,
  'ab-machine': PLACEHOLDER,
  'hanging-knee-raise': PLACEHOLDER,
  'smith-incline': PLACEHOLDER,
  'db-shoulder-press': PLACEHOLDER,
  dips: PLACEHOLDER,
  'lateral-raise': PLACEHOLDER,
  'tricep-pushdown': PLACEHOLDER,
  'ab-crunch': PLACEHOLDER,
  'ab-crunch-pull': PLACEHOLDER,
  'ab-crunch-legs': PLACEHOLDER,
  'ab-crunch-push': PLACEHOLDER,
  'ab-crunch-end': PLACEHOLDER,
}

export function getExercisePose(exerciseId: string): string {
  return EXERCISE_POSES[exerciseId] ?? PLACEHOLDER
}
