import { programs } from '../../data/workouts'
import { ChevronRightIcon } from './icons'

const focusBadge = {
  Hypertrophy: 'bg-orange-100 text-orange-700',
  Strength: 'bg-blue-100 text-blue-700',
  'Strength + Size': 'bg-violet-100 text-violet-700',
}

const accentBar = {
  orange: 'bg-orange-500',
  blue: 'bg-blue-500',
  violet: 'bg-violet-500',
}

export default function ProgramList({ onSelectProgram }) {
  return (
    <div className="max-w-2xl mx-auto px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">Programs</h1>
        <p className="text-slate-400 text-sm mt-1">{programs.length} programs available</p>
      </div>

      <div className="space-y-4">
        {programs.map((program) => (
          <button
            key={program.id}
            onClick={() => onSelectProgram(program)}
            className="w-full bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition-shadow text-left group"
          >
            <div className="flex">
              <div className={`w-1.5 flex-none ${accentBar[program.accentColor]}`} />
              <div className="flex-1 p-5">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-bold text-slate-800">{program.name}</h3>
                    <p className="text-sm text-slate-500 mt-1 leading-relaxed">{program.description}</p>
                  </div>
                  <ChevronRightIcon className="w-5 h-5 text-slate-300 group-hover:text-slate-400 mt-0.5 ml-4 flex-none transition-colors" />
                </div>

                <div className="flex items-center gap-2 mt-3 flex-wrap">
                  <span className="bg-cream-100 text-slate-600 text-xs font-medium px-2.5 py-1 rounded-full">
                    {program.schedule}
                  </span>
                  <span
                    className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                      focusBadge[program.focus] ?? 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {program.focus}
                  </span>
                  <span className="text-xs text-slate-400">
                    {program.days.length} workout{program.days.length !== 1 ? 's' : ''} in rotation
                  </span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
