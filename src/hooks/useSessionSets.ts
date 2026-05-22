import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { SetLog } from '../types'

/** All sets logged on a specific date, grouped by exercise */
export function useSessionSets(date: string | null) {
  const [setsByExercise, setSetsByExercise] = useState<Map<string, SetLog[]>>(new Map())
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!date) {
      setSetsByExercise(new Map())
      return
    }

    const fetchSets = async () => {
      setLoading(true)
      const { data, error } = await supabase
        .from('set_logs')
        .select('*')
        .eq('logged_at', date)
        .order('exercise_name')
        .order('set_number', { ascending: true })

      if (error || !data) {
        setSetsByExercise(new Map())
        setLoading(false)
        return
      }

      const map = new Map<string, SetLog[]>()
      for (const row of data as SetLog[]) {
        const list = map.get(row.exercise_name) ?? []
        list.push(row)
        map.set(row.exercise_name, list)
      }
      setSetsByExercise(map)
      setLoading(false)
    }

    fetchSets()
  }, [date])

  return { setsByExercise, loading }
}
