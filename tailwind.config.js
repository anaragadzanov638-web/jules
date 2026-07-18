/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "#050505",
        surface: "#0f0f0f",
        "surface-hover": "#141414",
        border: "#1f1f1f",
        "border-hover": "#333333",
        text: "#ededed",
        "text-muted": "#a1a1aa",
        accent: "#6366f1", // Indigo
        "accent-hover": "#4f46e5",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        mono: ["Space Grotesk", "monospace"],
        serif: ["Lora", "serif"],
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(99, 102, 241, 0.15)",
      }
    },
  },
  plugins: [],
}
