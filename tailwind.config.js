/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        sand: { DEFAULT: '#EDE5D6', light: '#F5F0E6', line: '#D9CDB8' },
        ink: { DEFAULT: '#17353A', soft: '#3C5A5E', muted: '#6E7F80' },
        copper: { DEFAULT: '#A8683F', light: '#C98B5F' },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: { soft: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    },
  },
  plugins: [],
}
