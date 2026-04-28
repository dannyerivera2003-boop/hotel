import { programs, workoutHistory, todayWorkout, weekStats } from '../../data/workouts'
import { PlayIcon, ZapIcon, TrendingUpIcon, CheckIcon } from './icons'

function formatDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00')
  const diff = Math.floor((Date.now() - d.getTime()) / 86400000)
  if (diff === 0) return 'Today'
  if (diff === 1) return 'Yesterday'
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function formatVolume(lbs) {
  return lbs >= 1000 ? `${(lbs / 1000).toFixed(1)}k` : String(lbs)
}

export default function Dashboard({ onStartWorkout }) {
  const program = programs.find((p) => p.id === todayWorkout.programId)
  const day = program?.days.find((d) => d.id === todayWorkout.dayId)

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })

  const recentWorkouts = workoutHistory.slice(0, 3)

  return (
    <div className="max-w-2xl mx-auto px-8 py-8">
      <div className="mb-8">
        <p className="text-sm text-slate-400 mb-1">{today}</p>
        <h1 className="text-2xl font-bold text-slate-800">Good morning, Jamie</h1>
      </div>

      {/* Today's workout */}
      <section className="mb-6">
        <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
          Today&apos;s Workout
        </h2>
        {day ? (
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="bg-gradient-to-r from-orange-500 to-amber-400 px-6 py-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-orange-100 text-sm font-medium mb-1">{program.name}</p>
                  <h3 className="text-white text-2xl font-bold">{day.name}</h3>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {day.muscles.map((m) => (
                      <span
                        key={m}
                        className="bg-white/20 text-white text-xs px-2 py-0.5 rounded-full"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="text-right flex-none ml-4">
                  <p className="text-orange-100 text-xs mb-0.5">Exercises</p>
                  <p className="text-white text-3xl font-bold">{day.exercises.length}</p>
                </div>
              </div>
            </div>

            <div className="px-6 py-4">
              <div className="space-y-2 mb-4">
                {day.exercises.slice(0, 4).map((ex) => (
                  <div key={ex.id} className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">{ex.name}</span>
                    <span className="text-xs text-slate-400">
                      {ex.sets}×{ex.reps}
                      {ex.weight > 0 && ` · ${ex.weight} lbs`}
                    </span>
                  </div>
                ))}
                {day.exercises.length > 4 && (
                  <p className="text-xs text-slate-400">+{day.exercises.length - 4} more exercises</p>
                )}
              </div>
              <button
                onClick={() => onStartWorkout(program, day)}
                className="w-full flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-xl transition-colors"
              >
                <PlayIcon className="w-4 h-4" />
                Start Workout
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm p-8 text-center">
            <p className="text-slate-400">No workout scheduled for today</p>
          </div>
        )}
      </section>

      {/* Stats */}
      <section className="mb-6">
        <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
          This Week
        </h2>
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-center gap-2 mb-2">
              <ZapIcon className="w-4 h-4 text-orange-500" />
              <span className="text-xs text-slate-400 font-medium">Streak</span>
            </div>
            <p className="text-2xl font-bold text-slate-800">{weekStats.streak}</p>
            <p className="text-xs text-slate-400">days</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-center gap-2 mb-2">
              <CheckIcon className="w-4 h-4 text-emerald-500" />
              <span className="text-xs text-slate-400 font-medium">Sessions</span>
            </div>
            <p className="text-2xl font-bold text-slate-800">{weekStats.workoutsThisWeek}</p>
            <p className="text-xs text-slate-400">this week</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUpIcon className="w-4 h-4 text-blue-500" />
              <span className="text-xs text-slate-400 font-medium">Volume</span>
            </div>
            <p className="text-2xl font-bold text-slate-800">{formatVolume(weekStats.volumeThisWeek)}</p>
            <p className="text-xs text-slate-400">lbs</p>
          </div>
        </div>
      </section>

      {/* Recent workouts */}
      <section>
        <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Recent</h2>
        <div className="bg-white rounded-2xl shadow-sm divide-y divide-cream-200">
          {recentWorkouts.map((workout) => (
            <div key={workout.id} className="flex items-center gap-4 px-5 py-4">
              <div className="w-9 h-9 rounded-lg bg-cream-100 flex items-center justify-center flex-none">
                <span className="text-xs font-bold text-slate-500">
                  {workout.workoutName.slice(0, 2).toUpperCase()}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-700">{workout.workoutName}</p>
                <p className="text-xs text-slate-400">
                  {formatDate(workout.date)} · {workout.duration}m
                </p>
              </div>
              <div className="text-right flex-none">
                <p className="text-sm font-semibold text-slate-700">{formatVolume(workout.volume)}</p>
                <p className="text-xs text-slate-400">lbs</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
