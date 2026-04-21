export default function ToolbarButton({ onClick, disabled, title, children }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      className="flex items-center justify-center w-8 h-8 rounded-md text-gray-600 hover:bg-cream-300 disabled:opacity-30 disabled:cursor-default transition-colors duration-150"
    >
      {children}
    </button>
  )
}
