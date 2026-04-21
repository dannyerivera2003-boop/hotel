import { forwardRef } from "react"

const BodyTextarea = forwardRef(function BodyTextarea({ value, onChange, placeholder }, ref) {
  return (
    <textarea
      ref={ref}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="flex-1 w-full bg-transparent border-none outline-none text-editor-body text-gray-700 placeholder:text-cream-400 px-8 pb-8 overflow-y-auto"
    />
  )
})

export default BodyTextarea
