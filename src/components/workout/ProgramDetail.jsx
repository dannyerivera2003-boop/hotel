import { useState } from 'react'
import { ChevronLeftIcon, PlayIcon } from './icons'

const accentBar = {
  orange: 'bg-orange-500',
  blue: 'bg-blue-500',
  violet: 'bg-violet-500',
}

const accentTabActive = {
  orange: 'border-orange-500 text-orange-600 bg-orange-50',
  blue: 'border-blue-500 text-blue-600 bg-blue-50',
  violet: 'border-violet-500 text-violet-600 bg-violet-50',
}

const accentDot = {
  orange: 'bg-orange-500',
  blue: 'bg-blue-500',
  violet: 'bg-violet-500',
}

const accentFocus = {
  orange: 'text-orange-600',
  blue: 'text-blue-600',
  violet: 'text-violet-600',
}

export default function ProgramDetail({ program, onBack, onStartWorkout }) {
  const [activeDay, setActiveDay] = useState(program.days[0])

  return (
    <div className="max-w-2xl mx-auto px-8 py-8">
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 mb-6 transition-colors"
      >
        <ChevronLeftIcon className="w-4 h-4" />
        Programs
      </button>

      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <div className={`w-2.5 h-2.5 rounded-full ${accentDot[program.accentColor]}`} />
          <span className={`text-xs font-semibold uppercase tracking-wider ${accentFocus[program.accentColor]}`}>
            {program.focus}
          </span>
        </div>
        <h1 className="text-2xl font-bold text-slate-800">{program.name}</h1>
        <p className="text-slate-500 text-sm mt-2 leading-relaxed">{program.description}</p>
        <div className="flex items-center gap-2 mt-3">
          <span className="bg-cream-100 text-slate-600 text-xs font-medium px-2.5 py-1 rounded-full">
            {program.schedule}
          </span>
          <span className="text-xs text-slate-400">
            {program.days.length} workouts in rotation
          </span>
        </div>
      </div>

      {/* Day tabs */}
      <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
        {program.days.map((d) => {
          const active = d.id === activeDay.id
          return (
            <button
              key={d.id}
              onClick={() => setActiveDay(d)}
              className={`flex-none px-4 py-2 rounded-xl text-sm font-semibold border transition-colors ${
                active
                  ? accentTabActive[program.accentColor]
                  : 'bg-white text-slate-500 hover:bg-cream-100 border-transparent'
              }`}
            >
              {d.name}
            </button>
          )
        })}
      </div>

      {/* Exercise table */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        {/* Card header */}
        <div className="px-6 py-4 border-b border-cream-200 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-800">{activeDay.name}</h2>
            <div className="flex flex-wrap gap-1.5 mt-1.5">
              {activeDay.muscles.map((m) => (
                <span key={m} className="bg-cream-100 text-slate-500 text-xs px-2 py-0.5 rounded-full">
                  {m}
                </span>
              ))}
            </div>
          </div>
          <button
            onClick={() => onStartWorkout(program, activeDay)}
            className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors flex-none ml-4"
          >
            <PlayIcon className="w-3.5 h-3.5" />
            Start
          </button>
        </div>

        {/* Column headers */}
        <div className="grid grid-cols-[1fr_3rem_4rem_5rem] gap-3 px-6 py-2.5 bg-cream-50 border-b border-cream-200">
          <span className="text-xs font-semibold text-slate-400">EXERCISE</span>
          <span className="text-xs font-semibold text-slate-400 text-center">SETS</span>
          <span className="text-xs font-semibold text-slate-400 text-center">REPS</span>
          <span className="text-xs font-semibold text-slate-400 text-right">WEIGHT</span>
        </div>

        {/* Exercise rows */}
        <div className="divide-y divide-cream-100">
          {activeDay.exercises.map((ex, i) => (
            <div
              key={ex.id}
              className="grid grid-cols-[1fr_3rem_4rem_5rem] gap-3 px-6 py-3.5 items-center hover:bg-cream-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-cream-200 text-slate-500 text-xs flex items-center justify-center font-medium flex-none">
                  {i + 1}
                </span>
                <span className="text-sm font-medium text-slate-700">{ex.name}</span>
              </div>
              <span className="text-sm text-slate-500 text-center">{ex.sets}</span>
              <span className="text-sm text-slate-500 text-center">{ex.reps}</span>
              <span className="text-sm text-slate-500 text-right">
                {ex.weight > 0 ? `${ex.weight} lbs` : 'BW'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
