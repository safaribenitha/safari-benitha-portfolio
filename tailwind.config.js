/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#08111f',
        night: '#0b1424',
        panel: '#111c31',
        line: '#2a3450',
        cream: '#f7eedc',
        mist: '#e7ddca',
        muted: '#b7aeca',
        gold: '#d7a84f',
        amber: '#f2be61',
        purple: '#8f7ad8',
        cyan: '#54c7df',
        coral: '#dc806f',
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 22px 70px rgba(215, 168, 79, 0.14)',
      },
    },
  },
  plugins: [],
};
