import { HomeIcon, LayersIcon, ClockIcon, ZapIcon } from './icons'

const navItems = [
  { id: 'dashboard', label: 'Dashboard', Icon: HomeIcon },
  { id: 'programs', label: 'Programs', Icon: LayersIcon },
  { id: 'history', label: 'History', Icon: ClockIcon },
]

export default function NavSidebar({ view, onViewChange }) {
  return (
    <aside className="w-56 flex-none flex flex-col bg-white border-r border-cream-300 h-full overflow-hidden">
      <div className="flex items-center gap-2.5 px-5 py-5 border-b border-cream-200">
        <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center flex-none">
          <ZapIcon className="w-4 h-4 text-white" />
        </div>
        <span className="text-base font-bold text-slate-800 tracking-tight">FitTrack</span>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {navItems.map(({ id, label, Icon }) => {
          const active = view === id
          return (
            <button
              key={id}
              onClick={() => onViewChange(id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                active
                  ? 'bg-orange-50 text-orange-600'
                  : 'text-slate-500 hover:bg-cream-100 hover:text-slate-700'
              }`}
            >
              <Icon className="w-4 h-4 flex-none" />
              {label}
            </button>
          )
        })}
      </nav>

      <div className="px-3 pb-4">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-cream-100 cursor-pointer transition-colors">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white text-xs font-bold flex-none">
            J
          </div>
          <div className="min-w-0">
            <div className="text-sm font-medium text-slate-700 truncate">Jamie</div>
            <div className="text-xs text-slate-400">12-day streak 🔥</div>
          </div>
        </div>
      </div>
    </aside>
  )
}
