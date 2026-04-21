import { useState, useCallback } from "react"
import { load, save } from "../utils/storage"

function sortedByDate(notes) {
  return [...notes].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
}

function deriveTitle(body) {
  const firstLine = (body || "").split("\n").find((l) => l.trim() !== "")
  return firstLine ? firstLine.trim().slice(0, 80) : ""
}

export function useNotes() {
  const [state, setState] = useState(() => load())

  const persist = useCallback((next) => {
    setState(next)
    save(next)
  }, [])

  const sortedNotes = sortedByDate(state.notes)

  const selectedNote = state.notes.find((n) => n.id === state.selectedNoteId) ?? null

  const createNote = useCallback(() => {
    const now = new Date().toISOString()
    const note = {
      id: crypto.randomUUID(),
      title: "",
      body: "",
      createdAt: now,
      updatedAt: now,
    }
    persist({
      notes: [note, ...state.notes],
      selectedNoteId: note.id,
    })
    return note.id
  }, [state, persist])

  const deleteNote = useCallback(
    (id) => {
      const remaining = state.notes.filter((n) => n.id !== id)
      const sorted = sortedByDate(remaining)
      const nextSelected = sorted[0]?.id ?? null
      persist({ notes: remaining, selectedNoteId: nextSelected })
    },
    [state, persist]
  )

  const updateNote = useCallback(
    (id, patch) => {
      const now = new Date().toISOString()
      const notes = state.notes.map((n) => {
        if (n.id !== id) return n
        const updated = { ...n, ...patch, updatedAt: now }
        if (patch.body !== undefined) {
          updated.title = deriveTitle(patch.body)
        }
        return updated
      })
      persist({ ...state, notes })
    },
    [state, persist]
  )

  const selectNote = useCallback(
    (id) => {
      persist({ ...state, selectedNoteId: id })
    },
    [state, persist]
  )

  return {
    sortedNotes,
    selectedNote,
    selectedNoteId: state.selectedNoteId,
    createNote,
    deleteNote,
    updateNote,
    selectNote,
  }
}
