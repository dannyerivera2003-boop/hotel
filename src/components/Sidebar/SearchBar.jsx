export default function SearchBar({ query, onChange }) {
  return (
    <div className="relative mx-3 my-2">
      <svg
        className="absolute left-2.5 top-1/2 -translate-y-1/2 text-cream-500 pointer-events-none"
        width="13"
        height="13"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
      <input
        type="text"
        value={query}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search"
        className="w-full bg-cream-300 rounded-lg pl-7 pr-3 py-1.5 text-sm text-gray-700 placeholder:text-cream-500 focus:outline-none focus:ring-1 focus:ring-amber-300"
      />
    </div>
  )
}
