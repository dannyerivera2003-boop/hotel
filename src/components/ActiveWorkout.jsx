import { useState, useEffect, useRef, useCallback } from 'react'
import { EXERCISES, GROUP_COLORS } from '../utils/exercises'

function formatTime(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0')
  const s = (seconds % 60).toString().padStart(2, '0')
  return `${m}:${s}`
}

export default function ActiveWorkout({ workout, onUpdateSet, onAddSet, onRemoveSet, onAddExercise, onFinish, onDiscard }) {
  const [elapsed, setElapsed] = useState(() => Math.floor((Date.now() - workout.startTime) / 1000))
  const [restTimer, setRestTimer] = useState(null)
  const [showPicker, setShowPicker] = useState(false)
  const [pickerSearch, setPickerSearch] = useState('')
  const [showDiscard, setShowDiscard] = useState(false)

  useEffect(() => {
    const id = setInterval(() => setElapsed(Math.floor((Date.now() - workout.startTime) / 1000)), 1000)
    return () => clearInterval(id)
  }, [workout.startTime])

  useEffect(() => {
    if (!restTimer || restTimer <= 0) return
    const id = setTimeout(() => setRestTimer(r => (r > 0 ? r - 1 : null)), 1000)
    return () => clearTimeout(id)
  }, [restTimer])

  const toggleSet = useCallback((ei, si, current) => {
    onUpdateSet(ei, si, { completed: !current })
    if (!current) setRestTimer(90)
  }, [onUpdateSet])

  const completedCount = workout.exercises.reduce(
    (sum, ex) => sum + ex.sets.filter(s => s.completed).length, 0
  )
  const totalCount = workout.exercises.reduce((sum, ex) => sum + ex.sets.length, 0)

  const filteredExercises = EXERCISES.filter(ex => {
    const q = pickerSearch.toLowerCase()
    const used = new Set(workout.exercises.map(e => e.exerciseId))
    return !used.has(ex.id) && (!q || ex.name.toLowerCase().includes(q))
  }).slice(0, 25)

  return (
    <div className="min-h-screen bg-zinc-950 pb-32">
      {/* Rest timer banner */}
      {restTimer !== null && restTimer > 0 && (
        <div className="fixed top-0 left-0 right-0 z-50 bg-emerald-600 flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <TimerIcon />
            <span className="text-sm font-semibold text-white">Rest: {formatTime(restTimer)}</span>
          </div>
          <div className="flex items-center gap-3">
            <div
              className="h-1 bg-white/30 rounded-full overflow-hidden"
              style={{ width: 80 }}
            >
              <div
                className="h-full bg-white rounded-full transition-all duration-1000"
                style={{ width: `${(restTimer / 90) * 100}%` }}
              />
            </div>
            <button onClick={() => setRestTimer(null)} className="text-white/70 hover:text-white">
              <XIcon />
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <div className={`px-4 max-w-md mx-auto ${restTimer ? 'pt-20' : 'pt-14'}`}>
        <div className="flex items-start justify-between mb-1">
          <div>
            <h1 className="text-2xl font-bold">{workout.name}</h1>
            <div className="flex items-center gap-3 mt-1">
              <span className="text-sm text-zinc-400 tabular-nums">{formatTime(elapsed)}</span>
              <span className="text-sm text-zinc-600">·</span>
              <span className="text-sm text-zinc-400">{completedCount}/{totalCount} sets</span>
            </div>
          </div>
          <button
            onClick={() => setShowDiscard(true)}
            className="p-2 text-zinc-500 hover:text-white"
          >
            <XIcon />
          </button>
        </div>

        {/* Progress bar */}
        <div className="mt-3 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-violet-600 rounded-full transition-all duration-300"
            style={{ width: totalCount > 0 ? `${(completedCount / totalCount) * 100}%` : '0%' }}
          />
        </div>
      </div>

      {/* Exercise list */}
      <div className="px-4 max-w-md mx-auto mt-6 space-y-4">
        {workout.exercises.map((ex, ei) => {
          const info = EXERCISES.find(e => e.id === ex.exerciseId)
          const c = info ? GROUP_COLORS[info.muscleGroup] : null
          const doneCount = ex.sets.filter(s => s.completed).length

          return (
            <div key={`${ex.exerciseId}-${ei}`} className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
              <div className="px-4 py-3 flex items-center justify-between border-b border-zinc-800">
                <div>
                  <p className="font-semibold text-white">{ex.name}</p>
                  {c && (
                    <span className={`text-[10px] font-medium ${c.text}`}>{info?.muscleGroup}</span>
                  )}
                </div>
                <span className="text-xs text-zinc-500">{doneCount}/{ex.sets.length}</span>
              </div>

              {/* Sets header */}
              <div className="grid grid-cols-[2rem_1fr_1fr_2.5rem] gap-2 px-4 py-2 border-b border-zinc-800/50">
                <span className="text-[10px] text-zinc-600 text-center">#</span>
                <span className="text-[10px] text-zinc-600 text-center">Weight (lbs)</span>
                <span className="text-[10px] text-zinc-600 text-center">Reps</span>
                <span className="text-[10px] text-zinc-600 text-center">Done</span>
              </div>

              {/* Sets */}
              {ex.sets.map((set, si) => (
                <div
                  key={si}
                  className={`grid grid-cols-[2rem_1fr_1fr_2.5rem] gap-2 px-4 py-2 items-center transition-colors ${
                    set.completed ? 'bg-emerald-500/5' : ''
                  }`}
                >
                  <span className="text-xs text-zinc-500 text-center tabular-nums">{si + 1}</span>
                  <input
                    type="number"
                    value={set.weight}
                    onChange={e => onUpdateSet(ei, si, { weight: Number(e.target.value) })}
                    min={0}
                    className={`bg-zinc-800 rounded-lg py-2 text-sm text-white text-center focus:outline-none focus:ring-1 focus:ring-violet-600 tabular-nums transition-colors ${
                      set.completed ? 'opacity-60' : ''
                    }`}
                  />
                  <input
                    type="number"
                    value={set.reps}
                    onChange={e => onUpdateSet(ei, si, { reps: Number(e.target.value) })}
                    min={0}
                    className={`bg-zinc-800 rounded-lg py-2 text-sm text-white text-center focus:outline-none focus:ring-1 focus:ring-violet-600 tabular-nums transition-colors ${
                      set.completed ? 'opacity-60' : ''
                    }`}
                  />
                  <button
                    onClick={() => toggleSet(ei, si, set.completed)}
                    className={`w-8 h-8 mx-auto rounded-lg flex items-center justify-center transition-all ${
                      set.completed
                        ? 'bg-emerald-500 text-white'
                        : 'bg-zinc-800 text-zinc-600 hover:text-white'
                    }`}
                  >
                    <CheckIcon />
                  </button>
                </div>
              ))}

              {/* Add / Remove set */}
              <div className="px-4 py-2 flex gap-2 border-t border-zinc-800/50">
                <button
                  onClick={() => onAddSet(ei)}
                  className="flex-1 py-1.5 text-xs text-zinc-500 hover:text-violet-400 flex items-center justify-center gap-1 rounded-lg hover:bg-zinc-800 transition-colors"
                >
                  <PlusIcon />
                  Add Set
                </button>
                {ex.sets.length > 1 && (
                  <button
                    onClick={() => onRemoveSet(ei, ex.sets.length - 1)}
                    className="flex-1 py-1.5 text-xs text-zinc-500 hover:text-red-400 flex items-center justify-center gap-1 rounded-lg hover:bg-zinc-800 transition-colors"
                  >
                    <MinusIcon />
                    Remove Set
                  </button>
                )}
              </div>
            </div>
          )
        })}

        {/* Add exercise button */}
        {showPicker ? (
          <div>
            <div className="relative">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input
                autoFocus
                value={pickerSearch}
                onChange={e => setPickerSearch(e.target.value)}
                placeholder="Search exercises..."
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-9 pr-10 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-violet-600 transition-colors"
              />
              <button
                onClick={() => { setShowPicker(false); setPickerSearch('') }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
              >
                <XIcon />
              </button>
            </div>
            <div className="mt-1 bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden divide-y divide-zinc-800 max-h-64 overflow-y-auto">
              {filteredExercises.map(ex => {
                const c = GROUP_COLORS[ex.muscleGroup]
                return (
                  <button
                    key={ex.id}
                    onClick={() => { onAddExercise(ex.id); setShowPicker(false); setPickerSearch('') }}
                    className="w-full flex items-center justify-between px-4 py-3 hover:bg-zinc-800 transition-colors text-left"
                  >
                    <div>
                      <p className="text-sm text-white">{ex.name}</p>
                      <p className="text-xs text-zinc-500">{ex.equipment}</p>
                    </div>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full ${c?.bg} ${c?.text}`}>{ex.muscleGroup}</span>
                  </button>
                )
              })}
            </div>
          </div>
        ) : (
          <button
            onClick={() => setShowPicker(true)}
            className="w-full border border-dashed border-zinc-700 hover:border-violet-600 text-zinc-500 hover:text-violet-400 rounded-xl py-3 text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <PlusIcon />
            Add Exercise
          </button>
        )}
      </div>

      {/* Finish button */}
      <div className="fixed bottom-0 left-0 right-0 bg-zinc-950/95 backdrop-blur border-t border-zinc-800 p-4">
        <div className="max-w-md mx-auto">
          <button
            onClick={onFinish}
            className="w-full py-3.5 bg-violet-600 hover:bg-violet-500 active:scale-[0.99] transition-all text-white font-bold text-base rounded-xl"
          >
            Finish Workout
          </button>
        </div>
      </div>

      {/* Discard confirm */}
      {showDiscard && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 max-w-sm w-full">
            <h3 className="text-lg font-bold mb-2">Discard Workout?</h3>
            <p className="text-zinc-400 text-sm mb-6">All progress will be lost.</p>
            <div className="flex gap-3">
              <button onClick={() => setShowDiscard(false)} className="flex-1 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-semibold transition-colors">
                Keep Going
              </button>
              <button onClick={onDiscard} className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-semibold transition-colors">
                Discard
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function CheckIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  )
}

function PlusIcon() {
  return (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" d="M12 5v14M5 12h14" />
    </svg>
  )
}

function MinusIcon() {
  return (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" d="M5 12h14" />
    </svg>
  )
}

function XIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  )
}

function TimerIcon() {
  return (
    <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <circle cx="12" cy="13" r="8" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4l2 2M10 3h4M12 3v2" />
    </svg>
  )
}

function SearchIcon({ className }) {
  return (
    <svg className={`w-4 h-4 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <circle cx="11" cy="11" r="8" /><path strokeLinecap="round" d="M21 21l-4.35-4.35" />
    </svg>
  )
}
