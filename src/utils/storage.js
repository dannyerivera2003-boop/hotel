const STORAGE_KEY = "apple_notes_data"

const DEFAULT_STATE = { notes: [], selectedNoteId: null }

export function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_STATE
    return JSON.parse(raw)
  } catch {
    return DEFAULT_STATE
  }
}

export function save(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Storage quota exceeded — silently ignore
  }
}
