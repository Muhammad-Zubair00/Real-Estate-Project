/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'light': '#FFFFFF',
        'dark': '#1d1d1d',
        'dark2': '#363636',
        'btnColor': '#FF0000',
        'btn-HColor': '#C70039',
        't-white': '#FFFFFF',
        't-Black': '#000000',
        't-Grey': '#656668'
      },
    },
  },
  plugins: [],
}
