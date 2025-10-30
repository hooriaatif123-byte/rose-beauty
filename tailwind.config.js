/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        italic: ['"Playfair Display"', 'serif'],
      },
      colors: {
        blush: '#FADADD',
        rose: '#E75480',
        sand: '#F5EBDC',
      },
    },
  },
  plugins: [],
};
