/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#5f6FFF",   // blue (for buttons)
        secondary: "#0f172a", // dark
      },
    },
  },
  plugins: [],
};