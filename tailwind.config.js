/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        dark: '#0a0f1a',
        dark2: '#111827',
        gold: '#c9a84c',
        gold2: '#e8c96a',
        cream: '#f8f6f1',
        muted: '#8892a4',
      },
      fontFamily: {
        cormorant: ['Cormorant Garamond', 'serif'],
        inter: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}