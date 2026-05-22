import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { SetLog } from '../types'

export interface LastSessionSummary {
  date: string
  sets: SetLog[]
  maxWeight: number | null
  maxReps: number
  totalVolume: number
}

function summarizeSets(sets: SetLog[], date: string): LastSessionSummary {
  const maxWeight = sets.reduce<number | null>((best, s) => {
    if (s.weight == null) return best
    return best == null ? s.weight : Math.max(best, s.weight)
  }, null)
  const maxReps = Math.max(...sets.map((s) => s.reps), 0)
  const totalVolume = sets.reduce((acc, s) => acc + (s.weight ?? 0) * s.reps, 0)
  return { date, sets, maxWeight, maxReps, totalVolume }
}

/** Most recent session before today for one exercise */
export function useLastSession(exerciseName: string) {
  const [summary, setSummary] = useState<LastSessionSummary | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!exerciseName) return

    const today = new Date().toISOString().split('T')[0]

    const fetchLast = async () => {
      setLoading(true)

      const { data: dateRow, error: dateErr } = await supabase
        .from('set_logs')
        .select('logged_at')
        .eq('exercise_name', exerciseName)
        .lt('logged_at', today)
        .order('logged_at', { ascending: false })
        .limit(1)
        .maybeSingle()

      if (dateErr || !dateRow) {
        setSummary(null)
        setLoading(false)
        return
      }

      const lastDate = dateRow.logged_at as string

      const { data: sets, error: setsErr } = await supabase
        .from('set_logs')
        .select('*')
        .eq('exercise_name', exerciseName)
        .eq('logged_at', lastDate)
        .order('set_number', { ascending: true })

      if (setsErr || !sets?.length) {
        setSummary(null)
      } else {
        setSummary(summarizeSets(sets as SetLog[], lastDate))
      }
      setLoading(false)
    }

    fetchLast()
  }, [exerciseName])

  return { summary, loading }
}

/** Batch fetch last sessions for all exercises on a workout day */
export function useWorkoutLastSessions(exerciseNames: string[]) {
  const [byExercise, setByExercise] = useState<Map<string, LastSessionSummary>>(new Map())
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!exerciseNames.length) return

    const today = new Date().toISOString().split('T')[0]

    const fetchAll = async () => {
      setLoading(true)

      const { data, error } = await supabase
        .from('set_logs')
        .select('*')
        .in('exercise_name', exerciseNames)
        .lt('logged_at', today)
        .order('logged_at', { ascending: false })

      if (error || !data) {
        setByExercise(new Map())
        setLoading(false)
        return
      }

      const map = new Map<string, LastSessionSummary>()
      for (const name of exerciseNames) {
        const rows = (data as SetLog[]).filter((r) => r.exercise_name === name)
        if (!rows.length) continue
        const lastDate = rows[0].logged_at
        const sessionSets = rows.filter((r) => r.logged_at === lastDate)
        map.set(name, summarizeSets(sessionSets, lastDate))
      }

      setByExercise(map)
      setLoading(false)
    }

    fetchAll()
  }, [exerciseNames.join('|')])

  return { byExercise, loading }
}

export function formatSessionSets(summary: LastSessionSummary): string {
  return summary.sets
    .map((s) => (s.weight != null ? `${s.weight}×${s.reps}` : `${s.reps} reps`))
    .join(', ')
}

export function formatShortDate(dateStr: string): string {
  const d = new Date(dateStr + 'T12:00:00')
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}
