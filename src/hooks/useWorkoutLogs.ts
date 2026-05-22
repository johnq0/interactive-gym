import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import type { SetLog, SetInput, WorkoutType, ProgressPoint } from '../types'

export function useWorkoutLogs(workoutType: WorkoutType) {
  const [todaySets, setTodaySets] = useState<SetLog[]>([])
  const [loading, setLoading] = useState(false)

  const today = new Date().toISOString().split('T')[0]

  const fetchTodaySets = useCallback(async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('set_logs')
      .select('*')
      .eq('workout_type', workoutType)
      .eq('logged_at', today)
      .order('created_at', { ascending: true })

    if (!error && data) {
      setTodaySets(data as SetLog[])
    }
    setLoading(false)
  }, [workoutType, today])

  useEffect(() => {
    fetchTodaySets()
  }, [fetchTodaySets])

  const addSet = useCallback(
    async (exerciseName: string, setInput: SetInput, setNumber: number) => {
      const newSet = {
        exercise_name: exerciseName,
        workout_type: workoutType,
        set_number: setNumber,
        weight: setInput.weight,
        reps: setInput.reps,
        logged_at: today,
      }

      // Optimistic update
      const optimisticId = `optimistic-${Date.now()}`
      const optimistic: SetLog = {
        ...newSet,
        id: optimisticId,
        created_at: new Date().toISOString(),
      }
      setTodaySets((prev) => [...prev, optimistic])

      const { data, error } = await supabase
        .from('set_logs')
        .insert(newSet)
        .select()
        .single()

      if (error || !data) {
        setTodaySets((prev) => prev.filter((s) => s.id !== optimisticId))
        const msg = error?.message ?? 'Could not save set. Check your connection and Supabase keys.'
        return { error: msg }
      }

      setTodaySets((prev) =>
        prev.map((s) => (s.id === optimisticId ? (data as SetLog) : s)),
      )

      // Check if this is a PR (only meaningful for weighted sets)
      let isPR = false
      if (setInput.weight !== null && setInput.weight > 0) {
        const { data: historical } = await supabase
          .from('set_logs')
          .select('weight')
          .eq('exercise_name', exerciseName)
          .lt('logged_at', today)
          .order('weight', { ascending: false })
          .limit(1)
          .maybeSingle()

        const historicalMax = (historical?.weight as number | null) ?? 0
        isPR = setInput.weight > historicalMax
      }

      return { set: data as SetLog, isPR }
    },
    [workoutType, today],
  )

  const deleteSet = useCallback(async (setId: string) => {
    setTodaySets((prev) => prev.filter((s) => s.id !== setId))
    const { error } = await supabase.from('set_logs').delete().eq('id', setId)
    if (error) {
      console.error('Error deleting set:', error)
      fetchTodaySets()
    }
  }, [fetchTodaySets])

  const getSetsForExercise = useCallback(
    (exerciseName: string) => {
      return todaySets
        .filter((s) => s.exercise_name === exerciseName)
        .sort((a, b) => a.set_number - b.set_number)
    },
    [todaySets],
  )

  return { todaySets, loading, addSet, deleteSet, getSetsForExercise, refetch: fetchTodaySets }
}

export function useExerciseProgress(exerciseName: string) {
  const [progressData, setProgressData] = useState<ProgressPoint[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!exerciseName) return

    const fetchProgress = async () => {
      setLoading(true)
      const { data, error } = await supabase
        .from('set_logs')
        .select('weight, reps, logged_at')
        .eq('exercise_name', exerciseName)
        .order('logged_at', { ascending: true })

      if (error || !data) {
        setLoading(false)
        return
      }

      // Group by date and calculate per-session stats
      const byDate = new Map<
        string,
        { weights: number[]; reps: number[]; volumes: number[] }
      >()

      for (const row of data) {
        const d = row.logged_at as string
        if (!byDate.has(d)) byDate.set(d, { weights: [], reps: [], volumes: [] })
        const entry = byDate.get(d)!
        const w = row.weight ?? 0
        const r = row.reps as number
        entry.weights.push(w)
        entry.reps.push(r)
        entry.volumes.push(w * r)
      }

      let allTimePRWeight = 0
      const points: ProgressPoint[] = []

      byDate.forEach((stats, date) => {
        const maxWeight = Math.max(...stats.weights)
        const maxReps = Math.max(...stats.reps)
        const totalVolume = stats.volumes.reduce((a, b) => a + b, 0)
        const isPR = maxWeight > allTimePRWeight
        if (isPR) allTimePRWeight = maxWeight
        points.push({ date, maxWeight, maxReps, totalVolume, isPR })
      })

      setProgressData(points)
      setLoading(false)
    }

    fetchProgress()
  }, [exerciseName])

  return { progressData, loading }
}
