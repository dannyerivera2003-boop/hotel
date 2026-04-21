import { useNotes } from "./hooks/useNotes"
import { useSearch } from "./hooks/useSearch"
import Toolbar from "./components/Toolbar/Toolbar"
import Sidebar from "./components/Sidebar/Sidebar"
import Editor from "./components/Editor/Editor"

export default function App() {
  const { sortedNotes, selectedNote, selectedNoteId, createNote, deleteNote, updateNote, selectNote } = useNotes()
  const { query, setQuery, filteredNotes } = useSearch(sortedNotes)

  return (
    <div className="flex flex-col h-screen overflow-hidden font-sans bg-cream-100">
      <div className="flex flex-1 overflow-hidden">
        <div className="w-72 flex-none flex flex-col overflow-hidden">
          <Toolbar
            onNewNote={createNote}
            onDeleteNote={() => selectedNoteId && deleteNote(selectedNoteId)}
            hasSelectedNote={!!selectedNoteId}
          />
          <Sidebar
            notes={filteredNotes}
            selectedNoteId={selectedNoteId}
            onSelectNote={selectNote}
            query={query}
            onQueryChange={setQuery}
          />
        </div>
        <div className="flex-1 flex flex-col overflow-hidden border-l border-cream-400">
          <Editor note={selectedNote} onUpdate={updateNote} />
        </div>
      </div>
    </div>
  )
}
