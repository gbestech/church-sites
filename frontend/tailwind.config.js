/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        church: {
          primary: "#8B5CF6",
          secondary: "#6D28D9",
          gold: "#FBBF24",
          navy: "#1E1B4B",
          light: "#F3F4F6",
        }
      },
    },
  },
  plugins: [],
}