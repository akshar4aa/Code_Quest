/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        space: {
          950: '#06060c',
          900: '#0b0b14',
          800: '#111122',
          700: '#1a1a36',
          600: '#23234d',
          500: '#3c3c80',
        },
        cyber: {
          purple: '#a855f7',
          pink: '#f43f5e',
          blue: '#06b6d4',
          emerald: '#10b981',
          gold: '#eab308',
          neon: '#00f0ff',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Outfit', 'sans-serif'],
        mono: ['Fira Code', 'JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'glow-purple': '0 0 15px rgba(168, 85, 247, 0.4)',
        'glow-blue': '0 0 15px rgba(6, 182, 212, 0.4)',
        'glow-pink': '0 0 15px rgba(244, 63, 94, 0.4)',
        'glow-green': '0 0 15px rgba(16, 185, 129, 0.4)',
        'glow-neon': '0 0 20px rgba(0, 240, 255, 0.5)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'scanline': 'scanline 8s linear infinite',
        'star-drift': 'star-drift 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.6', filter: 'drop-shadow(0 0 4px rgba(0, 240, 255, 0.4))' },
          '50%': { opacity: '1', filter: 'drop-shadow(0 0 16px rgba(0, 240, 255, 0.8))' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' }
        },
        'star-drift': {
          '0%': { backgroundPosition: '0% 0%' },
          '100%': { backgroundPosition: '100% 100%' }
        }
      }
    },
  },
  plugins: [],
}
