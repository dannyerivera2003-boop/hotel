import { useState, useMemo } from "react"

export function useSearch(sortedNotes) {
  const [query, setQuery] = useState("")

  const filteredNotes = useMemo(() => {
    if (!query.trim()) return sortedNotes
    const lower = query.toLowerCase()
    return sortedNotes.filter(
      (n) =>
        n.title.toLowerCase().includes(lower) ||
        n.body.toLowerCase().includes(lower)
    )
  }, [sortedNotes, query])

  return { query, setQuery, filteredNotes }
}
