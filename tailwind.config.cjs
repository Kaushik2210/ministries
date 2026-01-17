
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#F8E8D4", // Cream
        secondary: "#1A4D2E", // Forest Green/Dark
        accent: "#D27D6B", // Terra Cotta
      },
      fontFamily: {
        bevan: ["Bevan", "cursive"],
        sans: ["Inter", "sans-serif"],
      }
    },
  },
  plugins: [],
}
