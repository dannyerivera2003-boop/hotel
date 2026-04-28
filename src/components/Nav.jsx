export default function Nav({ view, setView, hasActiveWorkout }) {
  const tabs = [
    { id: 'dashboard', label: 'Home',      Icon: IconHome },
    { id: 'exercises', label: 'Exercises', Icon: IconDumbbell },
    { id: 'workouts',  label: 'Workouts',  Icon: IconClipboard },
    { id: 'history',   label: 'History',   Icon: IconClock },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-zinc-900 border-t border-zinc-800">
      {hasActiveWorkout && (
        <button
          onClick={() => setView('active')}
          className="w-full py-2 bg-violet-600 hover:bg-violet-500 transition-colors flex items-center justify-center gap-2 text-white text-sm font-semibold"
        >
          <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
          Workout in Progress — Resume
        </button>
      )}
      <div className="flex max-w-md mx-auto">
        {tabs.map(({ id, label, Icon }) => (
          <button
            key={id}
            onClick={() => setView(id)}
            className={`flex-1 flex flex-col items-center gap-1 py-3 transition-colors ${
              view === id ? 'text-violet-400' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <Icon />
            <span className="text-[10px] font-medium tracking-wide">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}

function IconHome() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  )
}

function IconDumbbell() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 7h1m0 0v10M7 7h2m0 0v10M9 7h6M9 17h6m0-10h2m0 0v10m-2 0h1m0-10v10" />
      <rect x="4" y="9" width="2" height="6" rx="1" strokeLinejoin="round" />
      <rect x="18" y="9" width="2" height="6" rx="1" strokeLinejoin="round" />
    </svg>
  )
}

function IconClipboard() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
    </svg>
  )
}

function IconClock() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75}>
      <circle cx="12" cy="12" r="9" strokeLinecap="round" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 3" />
    </svg>
  )
}
