import SearchBar from "./SearchBar"
import NoteListItem from "./NoteListItem"

export default function Sidebar({ notes, selectedNoteId, onSelectNote, query, onQueryChange }) {
  return (
    <div className="w-72 flex-none flex flex-col bg-cream-200 shadow-sidebar overflow-hidden border-r border-cream-400">
      <SearchBar query={query} onChange={onQueryChange} />
      <div className="flex-1 overflow-y-auto">
        {notes.length === 0 && (
          <p className="text-center text-cream-500 text-sm mt-8 px-4">
            {query ? "No results" : "No notes yet"}
          </p>
        )}
        {notes.map((note) => (
          <NoteListItem
            key={note.id}
            note={note}
            isSelected={note.id === selectedNoteId}
            onClick={() => onSelectNote(note.id)}
          />
        ))}
      </div>
    </div>
  )
}
