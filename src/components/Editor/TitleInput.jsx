import { forwardRef } from "react"

const TitleInput = forwardRef(function TitleInput({ value, onChange, onEnter, placeholder }, ref) {
  function handleKeyDown(e) {
    if (e.key === "Enter") {
      e.preventDefault()
      onEnter?.()
    }
  }

  return (
    <input
      ref={ref}
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={handleKeyDown}
      placeholder={placeholder}
      className="w-full bg-transparent border-none outline-none text-editor-title text-gray-900 placeholder:text-cream-400 px-8 pb-2"
    />
  )
})

export default TitleInput
