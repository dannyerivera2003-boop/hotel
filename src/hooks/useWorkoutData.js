import { useState, useEffect, useRef, useCallback } from 'react'
import { EXERCISES, DEFAULT_PLANS } from '../utils/exercises'
import { storage } from '../utils/storage'

function getExerciseName(id) {
  return EXERCISES.find(e => e.id === id)?.name || id
}

export function useWorkoutData() {
  const [plans, setPlans] = useState(() => storage.plans.load() || DEFAULT_PLANS)
  const [history, setHistory] = useState(() => storage.history.load())
  const [activeWorkout, setActiveWorkout] = useState(() => storage.activeWorkout.load())

  const activeWorkoutRef = useRef(activeWorkout)
  useEffect(() => { activeWorkoutRef.current = activeWorkout }, [activeWorkout])

  useEffect(() => { storage.plans.save(plans) }, [plans])
  useEffect(() => { storage.history.save(history) }, [history])
  useEffect(() => { storage.activeWorkout.save(activeWorkout) }, [activeWorkout])

  const startWorkout = useCallback((plan) => {
    const workout = {
      id: crypto.randomUUID(),
      planId: plan.id || null,
      name: plan.name,
      startTime: Date.now(),
      exercises: plan.exercises.map(ex => ({
        exerciseId: ex.exerciseId,
        name: getExerciseName(ex.exerciseId),
        sets: Array.from({ length: ex.sets }, () => ({
          reps: ex.reps,
          weight: ex.weight,
          completed: false,
        })),
      })),
    }
    setActiveWorkout(workout)
  }, [])

  const updateSet = useCallback((exerciseIdx, setIdx, updates) => {
    setActiveWorkout(prev => {
      if (!prev) return prev
      const exercises = prev.exercises.map((ex, ei) =>
        ei !== exerciseIdx ? ex : {
          ...ex,
          sets: ex.sets.map((s, si) => si !== setIdx ? s : { ...s, ...updates }),
        }
      )
      return { ...prev, exercises }
    })
  }, [])

  const addSet = useCallback((exerciseIdx) => {
    setActiveWorkout(prev => {
      if (!prev) return prev
      const exercises = prev.exercises.map((ex, ei) => {
        if (ei !== exerciseIdx) return ex
        const last = ex.sets[ex.sets.length - 1] || { reps: 10, weight: 0 }
        return { ...ex, sets: [...ex.sets, { reps: last.reps, weight: last.weight, completed: false }] }
      })
      return { ...prev, exercises }
    })
  }, [])

  const removeSet = useCallback((exerciseIdx, setIdx) => {
    setActiveWorkout(prev => {
      if (!prev) return prev
      const exercises = prev.exercises.map((ex, ei) =>
        ei !== exerciseIdx ? ex : { ...ex, sets: ex.sets.filter((_, si) => si !== setIdx) }
      )
      return { ...prev, exercises }
    })
  }, [])

  const addExerciseToWorkout = useCallback((exerciseId) => {
    const ex = EXERCISES.find(e => e.id === exerciseId)
    if (!ex) return
    setActiveWorkout(prev => {
      if (!prev) return prev
      return {
        ...prev,
        exercises: [...prev.exercises, {
          exerciseId: ex.id,
          name: ex.name,
          sets: [{ reps: 10, weight: 0, completed: false }],
        }],
      }
    })
  }, [])

  const finishWorkout = useCallback(() => {
    const prev = activeWorkoutRef.current
    if (!prev) return
    const duration = Math.max(1, Math.round((Date.now() - prev.startTime) / 60000))
    const completedSets = prev.exercises.flatMap(ex => ex.sets.filter(s => s.completed))
    const totalVolume = completedSets.reduce((sum, s) => sum + s.reps * s.weight, 0)
    const log = {
      id: prev.id,
      planId: prev.planId,
      name: prev.name,
      date: Date.now(),
      duration,
      exercises: prev.exercises
        .map(ex => ({
          exerciseId: ex.exerciseId,
          name: ex.name,
          sets: ex.sets.filter(s => s.completed).map(s => ({ reps: s.reps, weight: s.weight })),
        }))
        .filter(ex => ex.sets.length > 0),
      totalVolume,
      totalSets: completedSets.length,
    }
    setHistory(h => [log, ...h])
    setActiveWorkout(null)
  }, [])

  const discardWorkout = useCallback(() => setActiveWorkout(null), [])

  const createPlan = useCallback((data) => {
    const plan = { ...data, id: crypto.randomUUID() }
    setPlans(prev => [...prev, plan])
    return plan
  }, [])

  const updatePlan = useCallback((id, updates) => {
    setPlans(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p))
  }, [])

  const deletePlan = useCallback((id) => {
    setPlans(prev => prev.filter(p => p.id !== id))
  }, [])

  const deleteHistoryEntry = useCallback((id) => {
    setHistory(prev => prev.filter(h => h.id !== id))
  }, [])

  return {
    plans, history, activeWorkout,
    startWorkout, updateSet, addSet, removeSet, addExerciseToWorkout,
    finishWorkout, discardWorkout,
    createPlan, updatePlan, deletePlan, deleteHistoryEntry,
  }
}
