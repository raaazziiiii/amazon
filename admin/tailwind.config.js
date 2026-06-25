import { defineConfig } from 'tailwindcss'

export default defineConfig({
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        butter: '#FFEFB3',
        deepgreen: '#013E37',
      },
    },
  },
  plugins: [],
})