import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import type { WorkoutType } from '../types'

export interface SessionSummary {
  date: string
  workoutType: WorkoutType
  setCount: number
  totalVolume: number
  exercises: string[]
}

export function useAllLogs(year: number, month: number) {
  const [datesWithLogs, setDatesWithLogs] = useState<Set<string>>(new Set())
  const [sessionSummaries, setSessionSummaries] = useState<SessionSummary[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetch = async () => {
      setLoading(true)

      // Build date range for the month
      const startDate = `${year}-${String(month + 1).padStart(2, '0')}-01`
      const lastDay = new Date(year, month + 1, 0).getDate()
      const endDate = `${year}-${String(month + 1).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`

      const { data, error } = await supabase
        .from('set_logs')
        .select('exercise_name, workout_type, weight, reps, logged_at')
        .gte('logged_at', startDate)
        .lte('logged_at', endDate)
        .order('logged_at', { ascending: true })

      if (error || !data) {
        setLoading(false)
        return
      }

      const dateSet = new Set<string>()
      const byDate = new Map<
        string,
        { workout_type: WorkoutType; sets: { exercise: string; weight: number | null; reps: number }[] }
      >()

      for (const row of data) {
        const d = row.logged_at as string
        dateSet.add(d)
        if (!byDate.has(d)) {
          byDate.set(d, { workout_type: row.workout_type as WorkoutType, sets: [] })
        }
        byDate.get(d)!.sets.push({
          exercise: row.exercise_name as string,
          weight: row.weight as number | null,
          reps: row.reps as number,
        })
      }

      const summaries: SessionSummary[] = []
      byDate.forEach((val, date) => {
        const exerciseSet = new Set(val.sets.map((s) => s.exercise))
        const totalVolume = val.sets.reduce((acc, s) => acc + (s.weight ?? 0) * s.reps, 0)
        summaries.push({
          date,
          workoutType: val.workout_type,
          setCount: val.sets.length,
          totalVolume,
          exercises: Array.from(exerciseSet),
        })
      })

      // Most recent first
      summaries.sort((a, b) => b.date.localeCompare(a.date))

      setDatesWithLogs(dateSet)
      setSessionSummaries(summaries)
      setLoading(false)
    }

    fetch()
  }, [year, month])

  return { datesWithLogs, sessionSummaries, loading }
}
