import { useState, useMemo } from 'react'
import { EXERCISES, MUSCLE_GROUPS, GROUP_COLORS } from '../utils/exercises'

export default function ExerciseLibrary() {
  const [query, setQuery] = useState('')
  const [activeGroup, setActiveGroup] = useState('All')

  const filtered = useMemo(() => {
    const q = query.toLowerCase()
    return EXERCISES.filter(ex => {
      const matchGroup = activeGroup === 'All' || ex.muscleGroup === activeGroup
      const matchQuery = !q || ex.name.toLowerCase().includes(q) || ex.equipment.toLowerCase().includes(q)
      return matchGroup && matchQuery
    })
  }, [query, activeGroup])

  const grouped = useMemo(() => {
    if (activeGroup !== 'All') return { [activeGroup]: filtered }
    return filtered.reduce((acc, ex) => {
      ;(acc[ex.muscleGroup] = acc[ex.muscleGroup] || []).push(ex)
      return acc
    }, {})
  }, [filtered, activeGroup])

  return (
    <div className="min-h-screen pb-24">
      <div className="pt-14 pb-4 px-4 max-w-md mx-auto">
        <h1 className="text-2xl font-bold mb-4">Exercise Library</h1>
        <div className="relative">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search exercises..."
            className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-9 pr-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-violet-600 transition-colors"
          />
        </div>
      </div>

      {/* Muscle group chips */}
      <div className="px-4 max-w-md mx-auto mb-4">
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {MUSCLE_GROUPS.map(group => {
            const active = activeGroup === group
            const colors = GROUP_COLORS[group]
            return (
              <button
                key={group}
                onClick={() => setActiveGroup(group)}
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  active
                    ? colors
                      ? `${colors.bg} ${colors.text} ring-1 ring-current`
                      : 'bg-violet-600 text-white'
                    : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:border-zinc-600'
                }`}
              >
                {group}
              </button>
            )
          })}
        </div>
      </div>

      {/* Exercise list */}
      <div className="px-4 max-w-md mx-auto space-y-5">
        {Object.entries(grouped).map(([group, exercises]) => (
          <div key={group}>
            <div className="flex items-center gap-2 mb-2">
              {GROUP_COLORS[group] && (
                <span className={`w-2 h-2 rounded-full ${GROUP_COLORS[group].dot}`} />
              )}
              <h2 className="text-xs font-semibold tracking-widest text-zinc-500 uppercase">{group}</h2>
              <span className="text-xs text-zinc-700">{exercises.length}</span>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden divide-y divide-zinc-800">
              {exercises.map(ex => {
                const colors = GROUP_COLORS[ex.muscleGroup]
                return (
                  <div key={ex.id} className="flex items-center justify-between px-4 py-3">
                    <div>
                      <p className="text-sm font-medium text-white">{ex.name}</p>
                      <p className="text-xs text-zinc-500 mt-0.5">{ex.equipment}</p>
                    </div>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${colors?.bg} ${colors?.text}`}>
                      {ex.muscleGroup}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="text-center py-12">
            <p className="text-zinc-600 text-sm">No exercises found</p>
          </div>
        )}
      </div>
    </div>
  )
}

function SearchIcon({ className }) {
  return (
    <svg className={`w-4 h-4 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <circle cx="11" cy="11" r="8" />
      <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
    </svg>
  )
}
