/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        electric: {
          blue: '#00C2FF',
          green: '#27EF9F'
        },
        enercity: {
          dark: '#0B1220',
          glass: 'rgba(255,255,255,0.08)'
        }
      },
      boxShadow: {
        glow: '0 0 30px rgba(39, 239, 159, 0.35)',
      },
      borderRadius: {
        xl2: '1.75rem',
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
