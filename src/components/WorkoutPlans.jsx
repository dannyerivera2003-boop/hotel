import { useState, useMemo } from 'react'
import { EXERCISES, GROUP_COLORS } from '../utils/exercises'

const EMPTY_PLAN = { name: '', description: '', exercises: [] }

export default function WorkoutPlans({ plans, onStartWorkout, onCreate, onUpdate, onDelete }) {
  const [modal, setModal] = useState(null) // null | { mode: 'create' | 'edit', form: {...} }
  const [exSearch, setExSearch] = useState('')
  const [showPicker, setShowPicker] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(null)

  const openCreate = () => setModal({ mode: 'create', form: { ...EMPTY_PLAN, exercises: [] } })
  const openEdit = (plan) => setModal({
    mode: 'edit',
    id: plan.id,
    form: { name: plan.name, description: plan.description, exercises: plan.exercises.map(e => ({ ...e })) },
  })
  const closeModal = () => { setModal(null); setExSearch(''); setShowPicker(false) }

  const setForm = (updates) => setModal(prev => ({ ...prev, form: { ...prev.form, ...updates } }))

  const updateExercise = (idx, key, val) => {
    const exercises = modal.form.exercises.map((ex, i) => i !== idx ? ex : { ...ex, [key]: Number(val) })
    setForm({ exercises })
  }

  const removeExercise = (idx) => {
    setForm({ exercises: modal.form.exercises.filter((_, i) => i !== idx) })
  }

  const addExercise = (ex) => {
    setForm({
      exercises: [...modal.form.exercises, { exerciseId: ex.id, sets: 3, reps: 10, weight: 0 }],
    })
    setExSearch('')
    setShowPicker(false)
  }

  const handleSave = () => {
    if (!modal.form.name.trim()) return
    if (modal.mode === 'create') {
      onCreate(modal.form)
    } else {
      onUpdate(modal.id, modal.form)
    }
    closeModal()
  }

  const filteredEx = useMemo(() => {
    const q = exSearch.toLowerCase()
    const used = new Set(modal?.form.exercises.map(e => e.exerciseId))
    return EXERCISES.filter(ex => !used.has(ex.id) && (!q || ex.name.toLowerCase().includes(q))).slice(0, 20)
  }, [exSearch, modal?.form.exercises])

  return (
    <div className="min-h-screen pb-24">
      <div className="pt-14 pb-4 px-4 max-w-md mx-auto flex items-center justify-between">
        <h1 className="text-2xl font-bold">Workout Plans</h1>
        <button
          onClick={openCreate}
          className="w-9 h-9 rounded-xl bg-violet-600 hover:bg-violet-500 flex items-center justify-center transition-colors"
        >
          <PlusIcon />
        </button>
      </div>

      <div className="px-4 max-w-md mx-auto space-y-3">
        {plans.map((plan, i) => (
          <div key={plan.id} className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
            <div className="p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="font-semibold text-white">{plan.name}</h2>
                  <p className="text-xs text-zinc-500 mt-0.5">{plan.description}</p>
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => openEdit(plan)}
                    className="p-2 text-zinc-500 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors"
                  >
                    <EditIcon />
                  </button>
                  <button
                    onClick={() => setConfirmDelete(plan.id)}
                    className="p-2 text-zinc-500 hover:text-red-400 hover:bg-zinc-800 rounded-lg transition-colors"
                  >
                    <TrashIcon />
                  </button>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {plan.exercises.slice(0, 5).map(({ exerciseId }) => {
                  const ex = EXERCISES.find(e => e.id === exerciseId)
                  if (!ex) return null
                  const c = GROUP_COLORS[ex.muscleGroup]
                  return (
                    <span key={exerciseId} className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${c?.bg} ${c?.text}`}>
                      {ex.name}
                    </span>
                  )
                })}
                {plan.exercises.length > 5 && (
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-500">
                    +{plan.exercises.length - 5}
                  </span>
                )}
              </div>

              <button
                onClick={() => onStartWorkout(plan)}
                className="mt-4 w-full bg-violet-600 hover:bg-violet-500 active:scale-[0.99] transition-all text-white text-sm font-semibold py-2.5 rounded-lg flex items-center justify-center gap-2"
              >
                <PlayIcon />
                Start Workout
              </button>
            </div>
          </div>
        ))}

        {plans.length === 0 && (
          <div className="text-center py-12">
            <p className="text-zinc-600 text-sm">No plans yet. Create one to get started.</p>
          </div>
        )}
      </div>

      {/* Plan editor modal */}
      {modal && (
        <div className="fixed inset-0 z-50 bg-black/80 flex flex-col">
          <div className="flex-1 overflow-y-auto">
            <div className="max-w-md mx-auto px-4 pt-8 pb-32">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">
                  {modal.mode === 'create' ? 'New Plan' : 'Edit Plan'}
                </h2>
                <button onClick={closeModal} className="p-2 text-zinc-400 hover:text-white">
                  <XIcon />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-xs text-zinc-500 uppercase tracking-wider font-semibold block mb-1.5">Plan Name</label>
                  <input
                    value={modal.form.name}
                    onChange={e => setForm({ name: e.target.value })}
                    placeholder="e.g. Push Day"
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-violet-600 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="text-xs text-zinc-500 uppercase tracking-wider font-semibold block mb-1.5">Description</label>
                  <input
                    value={modal.form.description}
                    onChange={e => setForm({ description: e.target.value })}
                    placeholder="e.g. Chest, Shoulders & Triceps"
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-violet-600 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none transition-colors"
                  />
                </div>

                {/* Exercise list */}
                <div>
                  <label className="text-xs text-zinc-500 uppercase tracking-wider font-semibold block mb-2">Exercises</label>
                  <div className="space-y-2">
                    {modal.form.exercises.map(({ exerciseId, sets, reps, weight }, idx) => {
                      const ex = EXERCISES.find(e => e.id === exerciseId)
                      const c = ex ? GROUP_COLORS[ex.muscleGroup] : null
                      return (
                        <div key={exerciseId} className="bg-zinc-900 border border-zinc-800 rounded-xl p-3">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <p className="text-sm font-medium text-white">{ex?.name || exerciseId}</p>
                              {c && <span className={`text-[10px] ${c.text}`}>{ex?.muscleGroup}</span>}
                            </div>
                            <button onClick={() => removeExercise(idx)} className="p-1 text-zinc-600 hover:text-red-400">
                              <XIcon small />
                            </button>
                          </div>
                          <div className="grid grid-cols-3 gap-2">
                            {[['sets', sets, 'Sets'], ['reps', reps, 'Reps'], ['weight', weight, 'lbs']].map(([key, val, label]) => (
                              <div key={key}>
                                <label className="text-[10px] text-zinc-600 block mb-1">{label}</label>
                                <input
                                  type="number"
                                  value={val}
                                  onChange={e => updateExercise(idx, key, e.target.value)}
                                  min={0}
                                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2 py-1.5 text-sm text-white text-center focus:outline-none focus:border-violet-600"
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  {/* Add exercise */}
                  {showPicker ? (
                    <div className="mt-2">
                      <div className="relative">
                        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                        <input
                          autoFocus
                          value={exSearch}
                          onChange={e => setExSearch(e.target.value)}
                          placeholder="Search exercises..."
                          className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-9 pr-10 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-violet-600 transition-colors"
                        />
                        <button
                          onClick={() => { setShowPicker(false); setExSearch('') }}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
                        >
                          <XIcon small />
                        </button>
                      </div>
                      <div className="mt-1 bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden max-h-52 overflow-y-auto divide-y divide-zinc-800">
                        {filteredEx.map(ex => {
                          const c = GROUP_COLORS[ex.muscleGroup]
                          return (
                            <button
                              key={ex.id}
                              onClick={() => addExercise(ex)}
                              className="w-full flex items-center justify-between px-4 py-2.5 hover:bg-zinc-800 transition-colors text-left"
                            >
                              <div>
                                <p className="text-sm text-white">{ex.name}</p>
                                <p className="text-xs text-zinc-500">{ex.equipment}</p>
                              </div>
                              <span className={`text-[10px] px-2 py-0.5 rounded-full ${c?.bg} ${c?.text}`}>{ex.muscleGroup}</span>
                            </button>
                          )
                        })}
                        {filteredEx.length === 0 && (
                          <p className="px-4 py-3 text-sm text-zinc-600">No exercises found</p>
                        )}
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => setShowPicker(true)}
                      className="mt-2 w-full border border-dashed border-zinc-700 hover:border-violet-600 text-zinc-500 hover:text-violet-400 rounded-xl py-2.5 text-sm flex items-center justify-center gap-2 transition-colors"
                    >
                      <PlusIcon small />
                      Add Exercise
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Footer actions */}
          <div className="fixed bottom-0 left-0 right-0 bg-zinc-950 border-t border-zinc-800 p-4 flex gap-3 max-w-md mx-auto">
            <button onClick={closeModal} className="flex-1 py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-semibold transition-colors">
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={!modal.form.name.trim()}
              className="flex-1 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold transition-colors"
            >
              {modal.mode === 'create' ? 'Create Plan' : 'Save Changes'}
            </button>
          </div>
        </div>
      )}

      {/* Delete confirm */}
      {confirmDelete && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 max-w-sm w-full">
            <h3 className="text-lg font-bold mb-2">Delete Plan?</h3>
            <p className="text-zinc-400 text-sm mb-6">This action cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setConfirmDelete(null)} className="flex-1 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-semibold transition-colors">
                Cancel
              </button>
              <button
                onClick={() => { onDelete(confirmDelete); setConfirmDelete(null) }}
                className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-semibold transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function PlusIcon({ small }) {
  const size = small ? 'w-3.5 h-3.5' : 'w-4 h-4'
  return (
    <svg className={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" d="M12 5v14M5 12h14" />
    </svg>
  )
}

function PlayIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M8 5v14l11-7z" />
    </svg>
  )
}

function EditIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
    </svg>
  )
}

function TrashIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
  )
}

function XIcon({ small }) {
  const size = small ? 'w-3.5 h-3.5' : 'w-5 h-5'
  return (
    <svg className={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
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
