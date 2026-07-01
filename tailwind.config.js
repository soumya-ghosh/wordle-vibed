/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'wordle-green': '#6aaa64',
        'wordle-yellow': '#c9b458',
        'wordle-gray': '#787c7e',
        'wordle-dark-gray': '#3a3a3c',
        'wordle-bg': '#121213',
        'wordle-tile-bg': '#121213',
      },
    },
  },
  plugins: [],
}

