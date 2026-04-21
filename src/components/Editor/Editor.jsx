import { useState, useEffect, useRef } from "react"
import EmptyState from "../EmptyState"
import TitleInput from "./TitleInput"
import BodyTextarea from "./BodyTextarea"
import { formatNoteDate } from "../../utils/formatDate"

export default function Editor({ note, onUpdate }) {
  const [localTitle, setLocalTitle] = useState("")
  const [localBody, setLocalBody] = useState("")
  const titleRef = useRef(null)
  const bodyRef = useRef(null)

  useEffect(() => {
    if (!note) return
    setLocalTitle(note.title)
    setLocalBody(note.body)
    titleRef.current?.focus()
  }, [note?.id])

  if (!note) return <EmptyState />

  function handleTitleChange(val) {
    setLocalTitle(val)
    onUpdate(note.id, { title: val })
  }

  function handleBodyChange(val) {
    setLocalBody(val)
    onUpdate(note.id, { body: val })
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="flex-none px-8 pt-6 pb-1 text-note-date text-cream-500 select-none">
        {formatNoteDate(note.updatedAt)}
      </div>
      <TitleInput
        ref={titleRef}
        value={localTitle}
        onChange={handleTitleChange}
        onEnter={() => bodyRef.current?.focus()}
        placeholder="Title"
      />
      <BodyTextarea
        ref={bodyRef}
        value={localBody}
        onChange={handleBodyChange}
        placeholder="Start writing…"
      />
    </div>
  )
}
