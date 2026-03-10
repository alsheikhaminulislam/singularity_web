// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      "light",
      "dark",
      "cupcake",
      "mytheme", {
        "mytheme": {
          "primary": "#3b82f6",     // A blue for main buttons/elements
          "secondary": "#6b7280",   // A gray for secondary elements
          "accent": "#fde047",      // A yellow for highlights
          "neutral": "#1f2937",     // Dark background for dark theme
          "base-100": "#f3f4f6",    // Light background
          "info": "#60a5fa",
          "success": "#22c55e",
          "warning": "#f97316",
          "error": "#ef4444",
        },
      },
    ],
  },
}