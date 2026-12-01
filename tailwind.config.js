/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Plus Jakarta Sans', 'sans-serif'],
        body: ['Manrope', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
      colors: {
        bg: '#07090E',
        surface: '#0D121B',
        border: '#26364D',
        accent: '#8ABEFF',
        'accent-2': '#EAF5FF',
        muted: '#8FA4BF',
        text: '#F1F6FF',
        'text-dim': '#AABBD1',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
