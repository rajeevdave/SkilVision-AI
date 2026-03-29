/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body:    ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      colors: {
        flame:   { DEFAULT: '#E8531A', deep: '#C43F08', soft: '#F47340' },
        gold:    { DEFAULT: '#F0A500', light: '#FFD166' },
        amber:   '#E07B39',
        bark:    '#5C2E0A',
        brown:   '#7A3B1E',
        tan:     '#C4865A',
        cream:   '#FDF6EC',
        ivory:   '#FFF8F0',
        sand:    '#EDD9BF',
        mist:    '#E8D5BF',
        charcoal:'#1A0A00',
        smoke:   '#4A2E1A',
      },
      borderRadius: { '2xl': '1rem', '3xl': '1.5rem', '4xl': '2rem' },
      boxShadow: {
        warm: '0 4px 24px rgba(232,83,26,.15)',
        gold: '0 4px 24px rgba(240,165,0,.20)',
        deep: '0 8px 48px rgba(26,10,0,.15)',
      },
    },
  },
  plugins: [],
}
