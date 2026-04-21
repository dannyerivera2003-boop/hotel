/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cream: {
          50:  "#FDFCFA",
          100: "#FAF9F7",
          200: "#F2EFE9",
          300: "#E8E3DB",
          400: "#D4CEC4",
          500: "#B8B0A4",
        },
      },
      fontFamily: {
        sans: [
          "-apple-system", "BlinkMacSystemFont", '"SF Pro Text"',
          '"Segoe UI"', "system-ui", "sans-serif",
        ],
      },
      fontSize: {
        "note-title":   ["17px", { lineHeight: "1.3", fontWeight: "600" }],
        "note-snippet": ["13px", { lineHeight: "1.5", fontWeight: "400" }],
        "note-date":    ["11px", { lineHeight: "1.4", fontWeight: "400" }],
        "editor-title": ["28px", { lineHeight: "1.2", fontWeight: "700" }],
        "editor-body":  ["15px", { lineHeight: "1.7", fontWeight: "400" }],
      },
      boxShadow: {
        "note-selected": "inset 3px 0 0 0 #F5A623",
        "sidebar":       "1px 0 0 0 #D4CEC4",
      },
    },
  },
  plugins: [],
}
