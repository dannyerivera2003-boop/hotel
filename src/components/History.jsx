import { useState, useMemo } from 'react'
import { GROUP_COLORS } from '../utils/exercises'

function formatDate(ts) {
  const d = new Date(ts)
  const now = new Date()
  const dayDiff = Math.floor((now.setHours(0,0,0,0) - new Date(ts).setHours(0,0,0,0)) / 86400000)
  if (dayDiff === 0) return 'Today'
  if (dayDiff === 1) return 'Yesterday'
  if (dayDiff < 7) return d.toLocaleDateString('en-US', { weekday: 'long' })
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function formatVolume(v) {
  if (!v) return '0'
  if (v >= 1000) return `${(v / 1000).toFixed(1)}k`
  return v.toString()
}

export default function History({ history, onDelete }) {
  const [expanded, setExpanded] = useState(null)
  const [confirmDelete, setConfirmDelete] = useState(null)

  const stats = useMemo(() => {
    if (!history.length) return null
    const totalVolume = history.reduce((s, h) => s + (h.totalVolume || 0), 0)
    const avgDuration = Math.round(history.reduce((s, h) => s + (h.duration || 0), 0) / history.length)
    const totalSets = history.reduce((s, h) => s + (h.totalSets || 0), 0)
    return { totalVolume, avgDuration, totalSets }
  }, [history])

  return (
    <div className="min-h-screen pb-24">
      <div className="pt-14 pb-4 px-4 max-w-md mx-auto">
        <h1 className="text-2xl font-bold mb-4">History</h1>

        {stats && (
          <div className="grid grid-cols-3 gap-3 mb-2">
            <StatCard label="Workouts" value={history.length} accent="text-violet-400" />
            <StatCard label="Total Volume" value={`${formatVolume(stats.totalVolume)}`} unit="lbs" accent="text-emerald-400" />
            <StatCard label="Avg Duration" value={stats.avgDuration} unit="min" accent="text-amber-400" />
          </div>
        )}
      </div>

      <div className="px-4 max-w-md mx-auto space-y-3">
        {history.map(log => (
          <div key={log.id} className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
            {/* Header row */}
            <button
              onClick={() => setExpanded(e => e === log.id ? null : log.id)}
              className="w-full px-4 py-4 flex items-start justify-between hover:bg-zinc-800/50 transition-colors text-left"
            >
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-white">{log.name}</p>
                <p className="text-xs text-zinc-500 mt-0.5">{formatDate(log.date)}</p>
                <div className="flex gap-3 mt-2">
                  <Chip icon={<ClockIcon />} label={`${log.duration}m`} />
                  <Chip icon={<LayersIcon />} label={`${log.totalSets} sets`} />
                  {log.totalVolume > 0 && (
                    <Chip icon={<WeightIcon />} label={`${formatVolume(log.totalVolume)} lbs`} />
                  )}
                </div>
              </div>
              <ChevronIcon open={expanded === log.id} />
            </button>

            {/* Expanded detail */}
            {expanded === log.id && (
              <div className="border-t border-zinc-800 px-4 py-3 space-y-3">
                {log.exercises.map(ex => {
                  const c = GROUP_COLORS[ex.muscleGroup]
                  const best = ex.sets.reduce((b, s) => s.weight > b.weight ? s : b, ex.sets[0] || { weight: 0, reps: 0 })
                  return (
                    <div key={ex.exerciseId}>
                      <div className="flex items-center justify-between mb-1.5">
                        <p className="text-sm font-medium text-white">{ex.name}</p>
                        <span className="text-xs text-zinc-500">{ex.sets.length} sets</span>
                      </div>
                      <div className="space-y-1">
                        {ex.sets.map((s, i) => (
                          <div key={i} className="flex items-center gap-3 text-xs text-zinc-400">
                            <span className="w-4 text-zinc-600 text-right">{i + 1}</span>
                            <span className="tabular-nums">{s.weight} lbs</span>
                            <span className="text-zinc-600">×</span>
                            <span className="tabular-nums">{s.reps} reps</span>
                            <span className="text-zinc-600 tabular-nums">{(s.weight * s.reps).toLocaleString()} vol</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )
                })}

                <button
                  onClick={() => setConfirmDelete(log.id)}
                  className="w-full mt-1 py-2 text-xs text-red-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                >
                  Delete this entry
                </button>
              </div>
            )}
          </div>
        ))}

        {history.length === 0 && (
          <div className="text-center py-16">
            <p className="text-zinc-600 text-sm">No workouts logged yet.</p>
            <p className="text-zinc-700 text-xs mt-1">Finish a workout to see it here.</p>
          </div>
        )}
      </div>

      {confirmDelete && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 max-w-sm w-full">
            <h3 className="text-lg font-bold mb-2">Delete Entry?</h3>
            <p className="text-zinc-400 text-sm mb-6">This workout log will be permanently removed.</p>
            <div className="flex gap-3">
              <button onClick={() => setConfirmDelete(null)} className="flex-1 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-semibold transition-colors">
                Cancel
              </button>
              <button
                onClick={() => { onDelete(confirmDelete); setConfirmDelete(null); setExpanded(null) }}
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

function StatCard({ label, value, unit, accent }) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-3 text-center">
      <p className={`text-xl font-bold ${accent} tabular-nums`}>{value}</p>
      {unit && <p className="text-zinc-500 text-[10px]">{unit}</p>}
      <p className="text-zinc-600 text-[10px] uppercase tracking-wider mt-0.5">{label}</p>
    </div>
  )
}

function Chip({ icon, label }) {
  return (
    <span className="flex items-center gap-1 text-zinc-500 text-xs">
      {icon}
      {label}
    </span>
  )
}

function ChevronIcon({ open }) {
  return (
    <svg className={`w-4 h-4 text-zinc-600 ml-2 flex-shrink-0 mt-0.5 transition-transform ${open ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" d="M19 9l-7 7-7-7" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <circle cx="12" cy="12" r="9" /><path strokeLinecap="round" d="M12 7v5l3 3" />
    </svg>
  )
}

function LayersIcon() {
  return (
    <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
    </svg>
  )
}

function WeightIcon() {
  return (
    <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <circle cx="12" cy="12" r="3" />
      <path strokeLinecap="round" d="M6 7h1v10H6m11-10h1v10h-1M9 7h6M9 17h6" />
    </svg>
  )
}
