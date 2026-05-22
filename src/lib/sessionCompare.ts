import type { LastSessionSummary } from '../hooks/useLastSession'
import type { SetLog } from '../types'

export type SessionDelta = 'up' | 'down' | 'flat' | 'none'

export function todayMaxWeight(sets: SetLog[]): number | null {
  const weights = sets.map((s) => s.weight).filter((w): w is number => w != null && w > 0)
  return weights.length ? Math.max(...weights) : null
}

export function compareWeightDelta(
  todaySets: SetLog[],
  lastSession: LastSessionSummary | null | undefined,
): { delta: SessionDelta; label: string } {
  if (!lastSession) return { delta: 'none', label: '' }

  const todayMax = todayMaxWeight(todaySets)
  const lastMax = lastSession.maxWeight

  if (todaySets.length === 0) {
    if (lastMax != null) {
      return {
        delta: 'none',
        label: `Last: ${lastMax} lb · ${formatSetsShort(lastSession.sets)}`,
      }
    }
    return { delta: 'none', label: `Last: ${formatSetsShort(lastSession.sets)}` }
  }

  if (todayMax != null && lastMax != null) {
    const diff = todayMax - lastMax
    if (diff > 0) return { delta: 'up', label: `+${diff} lb vs last` }
    if (diff < 0) return { delta: 'down', label: `${diff} lb vs last` }
    return { delta: 'flat', label: 'Same weight as last' }
  }

  return { delta: 'none', label: '' }
}

function formatSetsShort(sets: SetLog[]): string {
  return sets.map((s) => (s.weight != null ? `${s.weight}×${s.reps}` : `${s.reps} reps`)).join(', ')
}

export function countWorkoutDeltas(
  exercises: { name: string; sets: SetLog[] }[],
  lastByExercise: Map<string, LastSessionSummary>,
): { up: number; down: number; flat: number } {
  let up = 0
  let down = 0
  let flat = 0

  for (const { name, sets } of exercises) {
    if (sets.length === 0) continue
    const { delta } = compareWeightDelta(sets, lastByExercise.get(name))
    if (delta === 'up') up++
    else if (delta === 'down') down++
    else if (delta === 'flat') flat++
  }

  return { up, down, flat }
}
