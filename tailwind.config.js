/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#f4f7fb',
          100: '#e9eff8',
          200: '#c9d9ec',
          300: '#9eb9d9',
          400: '#6f94bd',
          500: '#4a709c',
          600: '#32577f',
          700: '#1e3a5f',
          800: '#16304f',
          900: '#112840',
        },
        slate: {
          850: '#151e2e',
        }
      }
    },
  },
  plugins: [],
}
