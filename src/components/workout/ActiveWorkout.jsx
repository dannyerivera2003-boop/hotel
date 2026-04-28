import { useState, useEffect } from 'react'
import { CheckIcon, PlusIcon, XIcon } from './icons'

function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60)
  const s = totalSeconds % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

function parseTargetReps(repsStr) {
  const parts = repsStr.split(/[-–—]/)
  return parseInt(parts[parts.length - 1]) || 10
}

function initExercises(dayExercises) {
  return dayExercises.map((ex) => ({
    ...ex,
    setRows: Array.from({ length: ex.sets }, (_, i) => ({
      id: i,
      weight: ex.weight,
      reps: parseTargetReps(ex.reps),
      done: false,
    })),
  }))
}

export default function ActiveWorkout({ workout, onFinish }) {
  const { program, day } = workout
  const [seconds, setSeconds] = useState(0)
  const [exercises, setExercises] = useState(() => initExercises(day.exercises))

  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(id)
  }, [])

  const totalSets = exercises.reduce((sum, ex) => sum + ex.setRows.length, 0)
  const doneSets = exercises.reduce((sum, ex) => sum + ex.setRows.filter((s) => s.done).length, 0)
  const progress = totalSets > 0 ? (doneSets / totalSets) * 100 : 0

  function toggleSet(exId, rowId) {
    setExercises((prev) =>
      prev.map((ex) =>
        ex.id !== exId
          ? ex
          : { ...ex, setRows: ex.setRows.map((s) => (s.id === rowId ? { ...s, done: !s.done } : s)) }
      )
    )
  }

  function updateSet(exId, rowId, field, value) {
    setExercises((prev) =>
      prev.map((ex) =>
        ex.id !== exId
          ? ex
          : { ...ex, setRows: ex.setRows.map((s) => (s.id === rowId ? { ...s, [field]: value } : s)) }
      )
    )
  }

  function addSet(exId) {
    setExercises((prev) =>
      prev.map((ex) => {
        if (ex.id !== exId) return ex
        const last = ex.setRows[ex.setRows.length - 1]
        return {
          ...ex,
          setRows: [
            ...ex.setRows,
            { id: ex.setRows.length, weight: last?.weight ?? 0, reps: last?.reps ?? 10, done: false },
          ],
        }
      })
    )
  }

  return (
    <div className="flex flex-col h-screen bg-cream-100">
      {/* Header */}
      <div className="flex-none bg-white border-b border-cream-300 px-6 py-4">
        <div className="flex items-center justify-between max-w-2xl mx-auto">
          <div>
            <p className="text-xs text-slate-400 font-medium">{program.name}</p>
            <h1 className="text-lg font-bold text-slate-800">{day.name}</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-center">
              <p className="text-xl font-mono font-bold text-slate-800 tabular-nums">
                {formatTime(seconds)}
              </p>
              <p className="text-xs text-slate-400">
                {doneSets}/{totalSets} sets
              </p>
            </div>
            <button
              onClick={onFinish}
              className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-4 py-2.5 rounded-xl text-sm transition-colors"
            >
              <CheckIcon className="w-4 h-4" />
              Finish
            </button>
          </div>
        </div>

        {/* Progress bar */}
        <div className="max-w-2xl mx-auto mt-3">
          <div className="h-1.5 bg-cream-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-xs text-slate-400 mt-1 text-right">{Math.round(progress)}% complete</p>
        </div>
      </div>

      {/* Exercise list */}
      <div className="flex-1 overflow-y-auto py-6">
        <div className="max-w-2xl mx-auto px-6 space-y-5">
          {exercises.map((ex, exIdx) => {
            const exDone = ex.setRows.every((s) => s.done)
            return (
              <div key={ex.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
                {/* Exercise header */}
                <div
                  className={`px-5 py-4 border-b border-cream-100 flex items-center gap-3 ${
                    exDone ? 'bg-emerald-50' : ''
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center flex-none ${
                      exDone
                        ? 'bg-emerald-500 text-white'
                        : 'bg-orange-100 text-orange-600'
                    }`}
                  >
                    {exDone ? <CheckIcon className="w-3.5 h-3.5" /> : exIdx + 1}
                  </span>
                  <h3 className={`font-semibold ${exDone ? 'text-emerald-700' : 'text-slate-800'}`}>
                    {ex.name}
                  </h3>
                  {exDone && (
                    <span className="ml-auto text-xs font-medium text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-full">
                      Done
                    </span>
                  )}
                </div>

                {/* Sets */}
                <div className="px-5 pt-3 pb-4">
                  {/* Column labels */}
                  <div className="grid grid-cols-[2rem_1fr_5rem_5rem_2.5rem] gap-2 text-xs font-semibold text-slate-400 mb-2 px-1">
                    <span>SET</span>
                    <span />
                    <span className="text-center">LBS</span>
                    <span className="text-center">REPS</span>
                    <span />
                  </div>

                  <div className="space-y-2">
                    {ex.setRows.map((set) => (
                      <div
                        key={set.id}
                        className={`grid grid-cols-[2rem_1fr_5rem_5rem_2.5rem] gap-2 items-center rounded-lg px-1 py-1 transition-colors ${
                          set.done ? 'bg-emerald-50' : ''
                        }`}
                      >
                        <span
                          className={`text-sm font-semibold text-center ${
                            set.done ? 'text-emerald-600' : 'text-slate-400'
                          }`}
                        >
                          {set.id + 1}
                        </span>
                        <span className="text-xs text-slate-400 truncate">
                          {set.weight > 0 ? `prev ${set.weight} lbs` : 'bodyweight'}
                        </span>
                        <input
                          type="number"
                          value={set.weight}
                          onChange={(e) => updateSet(ex.id, set.id, 'weight', Number(e.target.value))}
                          disabled={set.done}
                          className={`text-sm text-center rounded-lg border py-1.5 w-full font-medium focus:outline-none transition-colors ${
                            set.done
                              ? 'border-emerald-200 bg-emerald-50 text-emerald-700 cursor-default'
                              : 'border-cream-300 bg-cream-50 text-slate-700 focus:border-orange-400'
                          }`}
                        />
                        <input
                          type="number"
                          value={set.reps}
                          onChange={(e) => updateSet(ex.id, set.id, 'reps', Number(e.target.value))}
                          disabled={set.done}
                          className={`text-sm text-center rounded-lg border py-1.5 w-full font-medium focus:outline-none transition-colors ${
                            set.done
                              ? 'border-emerald-200 bg-emerald-50 text-emerald-700 cursor-default'
                              : 'border-cream-300 bg-cream-50 text-slate-700 focus:border-orange-400'
                          }`}
                        />
                        <button
                          onClick={() => toggleSet(ex.id, set.id)}
                          className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                            set.done
                              ? 'bg-emerald-500 text-white'
                              : 'bg-cream-200 text-slate-400 hover:bg-cream-300'
                          }`}
                        >
                          <CheckIcon className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => addSet(ex.id)}
                    className="flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-orange-500 mt-3 py-1 transition-colors"
                  >
                    <PlusIcon className="w-3.5 h-3.5" />
                    Add set
                  </button>
                </div>
              </div>
            )
          })}

          {/* Finish at bottom */}
          <button
            onClick={onFinish}
            className="w-full flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3.5 rounded-2xl transition-colors shadow-sm"
          >
            <CheckIcon className="w-4 h-4" />
            Finish Workout
          </button>
        </div>
      </div>
    </div>
  )
}
