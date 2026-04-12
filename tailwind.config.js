/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: '#F5F3EF',
        dark: '#1A1A18',
        teal: '#1D6B5A',
        'teal-soft': '#A8C5B9',
        muted: '#6B6B63',
        border: '#E0DDD7',
        blue: '#3B6FD4',
        purple: '#7C5CBF',
        orange: '#C97B2E',
        urgent: '#C0392B',
        priority: '#C97B2E',
        surface: '#1D6B5A',
      },
      fontFamily: {
        playfair: ['Playfair Display', 'serif'],
        sans: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
