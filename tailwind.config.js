/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'afrik-green': {
          DEFAULT: '#1FB914',
          hover: '#17910F'
        },
        'afrik-black': '#050505',
        'afrik-surface': '#F5F6F7',
        'afrik-border': '#E5E7EB',
        'afrik-muted': '#4B5563',
        'afrik-accent': '#B91C1C'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Montserrat', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};
