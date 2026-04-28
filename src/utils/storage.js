function tryParse(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export const storage = {
  plans: {
    load: () => tryParse('iron_plans', null),
    save: (d) => localStorage.setItem('iron_plans', JSON.stringify(d)),
  },
  history: {
    load: () => tryParse('iron_history', []),
    save: (d) => localStorage.setItem('iron_history', JSON.stringify(d)),
  },
  activeWorkout: {
    load: () => tryParse('iron_active', null),
    save: (d) => d
      ? localStorage.setItem('iron_active', JSON.stringify(d))
      : localStorage.removeItem('iron_active'),
  },
}
