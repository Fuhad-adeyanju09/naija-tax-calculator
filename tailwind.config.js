/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        green: {
          primary: "#008751",
          dark: "#006B40",
          light: "#E8F5EE",
        },
        gold: {
          DEFAULT: "#F5A623",
          light: "#FEF3DC",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
}
