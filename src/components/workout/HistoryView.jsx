import { workoutHistory, weekStats } from '../../data/workouts'
import { ZapIcon, TrendingUpIcon, ClockIcon } from './icons'

function formatDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00')
  const diff = Math.floor((Date.now() - d.getTime()) / 86400000)
  if (diff === 0) return 'Today'
  if (diff === 1) return 'Yesterday'
  if (diff < 7) return `${diff} days ago`
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function formatVolume(lbs) {
  return lbs >= 1000 ? `${(lbs / 1000).toFixed(1)}k` : String(lbs)
}

const muscleColor = {
  Chest: 'bg-orange-100 text-orange-700',
  Shoulders: 'bg-amber-100 text-amber-700',
  Triceps: 'bg-yellow-100 text-yellow-700',
  Back: 'bg-blue-100 text-blue-700',
  Biceps: 'bg-indigo-100 text-indigo-700',
  Quads: 'bg-green-100 text-green-700',
  Hamstrings: 'bg-emerald-100 text-emerald-700',
  Glutes: 'bg-teal-100 text-teal-700',
  Calves: 'bg-cyan-100 text-cyan-700',
  'Full Body': 'bg-slate-100 text-slate-700',
}

export default function HistoryView() {
  const totalVolume = workoutHistory.reduce((sum, w) => sum + w.volume, 0)
  const avgDuration = Math.round(
    workoutHistory.reduce((sum, w) => sum + w.duration, 0) / workoutHistory.length
  )

  return (
    <div className="max-w-2xl mx-auto px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">History</h1>
        <p className="text-slate-400 text-sm mt-1">{workoutHistory.length} workouts logged</p>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="flex items-center gap-2 mb-2">
            <ZapIcon className="w-4 h-4 text-orange-500" />
            <span className="text-xs text-slate-400 font-medium">Best Streak</span>
          </div>
          <p className="text-2xl font-bold text-slate-800">{weekStats.streak}</p>
          <p className="text-xs text-slate-400">days</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUpIcon className="w-4 h-4 text-blue-500" />
            <span className="text-xs text-slate-400 font-medium">Total Volume</span>
          </div>
          <p className="text-2xl font-bold text-slate-800">{formatVolume(totalVolume)}</p>
          <p className="text-xs text-slate-400">lbs lifted</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="flex items-center gap-2 mb-2">
            <ClockIcon className="w-4 h-4 text-emerald-500" />
            <span className="text-xs text-slate-400 font-medium">Avg Duration</span>
          </div>
          <p className="text-2xl font-bold text-slate-800">{avgDuration}</p>
          <p className="text-xs text-slate-400">minutes</p>
        </div>
      </div>

      {/* Workout log */}
      <div className="space-y-3">
        {workoutHistory.map((workout) => (
          <div key={workout.id} className="bg-white rounded-2xl shadow-sm p-5">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-bold text-slate-800">{workout.workoutName}</h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {workout.programName} · {formatDate(workout.date)}
                </p>
              </div>
              <div className="text-right flex-none ml-4">
                <p className="text-sm font-bold text-slate-700">{formatVolume(workout.volume)} lbs</p>
                <p className="text-xs text-slate-400">{workout.duration} min</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex gap-1.5 flex-wrap flex-1">
                {workout.muscles.map((m) => (
                  <span
                    key={m}
                    className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      muscleColor[m] ?? 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {m}
                  </span>
                ))}
              </div>
              <p className="text-xs text-slate-400 flex-none">{workout.exerciseCount} exercises</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
