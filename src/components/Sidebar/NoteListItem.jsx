import { formatNoteDate } from "../../utils/formatDate"

export default function NoteListItem({ note, isSelected, onClick }) {
  const title = note.title || "New Note"
  const snippet = note.body.replace(/\s+/g, " ").trim().slice(0, 80)
  const date = formatNoteDate(note.updatedAt)

  return (
    <button
      onClick={onClick}
      className={[
        "w-full text-left px-4 py-3 border-b border-cream-300 cursor-pointer transition-colors duration-150 focus:outline-none",
        isSelected
          ? "bg-amber-50 shadow-note-selected"
          : "hover:bg-cream-300",
      ].join(" ")}
    >
      <p className="text-note-title text-gray-800 truncate">{title}</p>
      <div className="flex items-baseline gap-2 mt-0.5">
        <span className="text-note-date text-cream-500 shrink-0">{date}</span>
        <span className="text-note-snippet text-cream-500 truncate">{snippet || "No additional text"}</span>
      </div>
    </button>
  )
}
