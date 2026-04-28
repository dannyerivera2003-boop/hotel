import { useMemo } from 'react'
import { GROUP_COLORS } from '../utils/exercises'

function calcStreak(history) {
  if (!history.length) return 0
  const DAY = 86400000
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const days = new Set(
    history.map(h => {
      const d = new Date(h.date)
      d.setHours(0, 0, 0, 0)
      return d.getTime()
    })
  )
  let streak = 0
  let check = today.getTime()
  if (!days.has(check)) check -= DAY
  while (days.has(check)) { streak++; check -= DAY }
  return streak
}

function thisWeekStats(history) {
  const cutoff = Date.now() - 7 * 86400000
  const week = history.filter(h => h.date > cutoff)
  return {
    count: week.length,
    volume: week.reduce((s, h) => s + (h.totalVolume || 0), 0),
  }
}

function formatDate(ts) {
  const d = new Date(ts)
  const now = new Date()
  const diff = now.setHours(0,0,0,0) - new Date(ts).setHours(0,0,0,0)
  if (diff === 0) return 'Today'
  if (diff === 86400000) return 'Yesterday'
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
}

function formatVolume(v) {
  if (v >= 1000) return `${(v / 1000).toFixed(1)}k`
  return v.toString()
}

const PLAN_COLORS = [
  'from-violet-600/30 to-violet-800/10 border-violet-700/40',
  'from-sky-600/30 to-sky-800/10 border-sky-700/40',
  'from-emerald-600/30 to-emerald-800/10 border-emerald-700/40',
  'from-amber-600/30 to-amber-800/10 border-amber-700/40',
]

export default function Dashboard({ history, plans, onStartWorkout, hasActiveWorkout, onResumeWorkout }) {
  const streak = useMemo(() => calcStreak(history), [history])
  const { count: weekCount, volume: weekVolume } = useMemo(() => thisWeekStats(history), [history])
  const recent = history.slice(0, 3)

  const getHour = () => new Date().getHours()
  const greeting = getHour() < 12 ? 'Good morning' : getHour() < 17 ? 'Good afternoon' : 'Good evening'

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <div className="pt-14 pb-6 px-4 max-w-md mx-auto">
        <p className="text-zinc-400 text-sm mb-1">{greeting}</p>
        <h1 className="text-3xl font-bold tracking-tight">IRON</h1>
        <p className="text-zinc-500 text-sm mt-1">Track your gains. Build your legend.</p>
      </div>

      <div className="max-w-md mx-auto px-4 space-y-6">
        {/* Resume banner */}
        {hasActiveWorkout && (
          <button
            onClick={onResumeWorkout}
            className="w-full bg-violet-600/20 border border-violet-500/40 rounded-xl p-4 flex items-center justify-between hover:bg-violet-600/30 transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-violet-400 animate-pulse" />
              <div className="text-left">
                <p className="text-sm font-semibold text-violet-300">Active Workout</p>
                <p className="text-xs text-violet-400/70">Tap to resume</p>
              </div>
            </div>
            <ChevronRight className="text-violet-400" />
          </button>
        )}

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3">
          <StatCard label="Streak" value={streak} unit="days" accent="text-orange-400" />
          <StatCard label="This Week" value={weekCount} unit="workouts" accent="text-violet-400" />
          <StatCard label="Volume" value={formatVolume(weekVolume)} unit="lbs" accent="text-emerald-400" />
        </div>

        {/* Quick Start */}
        <div>
          <h2 className="text-xs font-semibold tracking-widest text-zinc-500 uppercase mb-3">Quick Start</h2>
          <div className="space-y-2">
            {plans.slice(0, 4).map((plan, i) => (
              <button
                key={plan.id}
                onClick={() => onStartWorkout(plan)}
                className={`w-full bg-gradient-to-r ${PLAN_COLORS[i % PLAN_COLORS.length]} border rounded-xl p-4 flex items-center justify-between hover:brightness-110 transition-all active:scale-[0.99]`}
              >
                <div className="text-left">
                  <p className="font-semibold text-white">{plan.name}</p>
                  <p className="text-xs text-zinc-400 mt-0.5">{plan.description} · {plan.exercises.length} exercises</p>
                </div>
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                  <PlayIcon />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Recent Workouts */}
        {recent.length > 0 && (
          <div>
            <h2 className="text-xs font-semibold tracking-widest text-zinc-500 uppercase mb-3">Recent</h2>
            <div className="space-y-2">
              {recent.map(log => (
                <div key={log.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-white">{log.name}</p>
                      <p className="text-xs text-zinc-500 mt-0.5">{formatDate(log.date)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-zinc-300">{log.duration}m</p>
                      <p className="text-xs text-zinc-500">{log.totalSets} sets</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {log.exercises.slice(0, 4).map(ex => {
                      const group = ex.muscleGroup
                      const colors = GROUP_COLORS[group] || { bg: 'bg-zinc-700/50', text: 'text-zinc-400' }
                      return (
                        <span key={ex.exerciseId} className={`text-xs px-2 py-0.5 rounded-full ${colors.bg} ${colors.text}`}>
                          {ex.name}
                        </span>
                      )
                    })}
                    {log.exercises.length > 4 && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-500">
                        +{log.exercises.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {history.length === 0 && (
          <div className="text-center py-8">
            <p className="text-zinc-600 text-sm">No workouts yet. Pick a plan above to get started.</p>
          </div>
        )}
      </div>
    </div>
  )
}

function StatCard({ label, value, unit, accent }) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-3 text-center">
      <p className={`text-2xl font-bold ${accent}`}>{value}</p>
      <p className="text-zinc-400 text-[10px] mt-0.5">{unit}</p>
      <p className="text-zinc-600 text-[10px] uppercase tracking-wider mt-1">{label}</p>
    </div>
  )
}

function PlayIcon() {
  return (
    <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
      <path d="M8 5v14l11-7z" />
    </svg>
  )
}

function ChevronRight({ className }) {
  return (
    <svg className={`w-4 h-4 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  )
}
