/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFBF8',
          100: '#FAF6F1',
          200: '#F3EBE2',
        },
        sage: {
          100: '#E8F0E6',
          300: '#B5CDB0',
          500: '#7A9E74',
          700: '#4F6F4A',
        },
        terracotta: {
          400: '#D4846A',
          500: '#C46B4E',
          600: '#A8563C',
        },
        ink: {
          700: '#3D4F5F',
          900: '#2A3540',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
