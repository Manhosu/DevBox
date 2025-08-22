/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Base dark colors
        dark: {
          950: '#000000',
          900: '#0a0a0a',
          850: '#0f0f0f',
          800: '#111111',
          750: '#161616',
          700: '#1a1a1a',
          650: '#1f1f1f',
          600: '#262626',
          550: '#2d2d2d',
          500: '#404040',
          400: '#525252',
          300: '#737373',
        },
        // Neon accent colors
        neon: {
          green: '#00ff88',
          'green-light': '#33ff99',
          'green-dark': '#00cc6a',
          cyan: '#00ffff',
          'cyan-light': '#33ffff',
          'cyan-dark': '#00cccc',
          blue: '#0099ff',
          'blue-light': '#33aaff',
          'blue-dark': '#0077cc',
          purple: '#aa00ff',
          'purple-light': '#bb33ff',
          'purple-dark': '#8800cc',
          pink: '#ff0099',
          'pink-light': '#ff33aa',
          'pink-dark': '#cc0077',
          orange: '#ff6600',
          'orange-light': '#ff8833',
          'orange-dark': '#cc5500',
        },
        // Legacy support
        accent: {
          500: '#00ff88',
          400: '#33ff99',
          600: '#00cc6a',
        },
        terminal: {
          green: '#00ff88',
          blue: '#00aaff',
          purple: '#aa00ff',
          orange: '#ff8800',
        }
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'Monaco', 'Consolas', 'monospace'],
        sans: ['Inter', 'SF Pro Display', 'system-ui', 'sans-serif'],
        display: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'fade-in-down': 'fadeInDown 0.6s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'slide-left': 'slideLeft 0.4s ease-out',
        'slide-right': 'slideRight 0.4s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'pulse-fast': 'pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 3s ease-in-out infinite alternate',
        'float': 'float 4s ease-in-out infinite',
        'bounce-slow': 'bounce 3s infinite',
        'scale-in': 'scaleIn 0.3s ease-out',
        'scale-out': 'scaleOut 0.3s ease-in',
        'matrix': 'matrix 30s linear infinite',
        'typing': 'typing 3.5s steps(40, end), blink-caret 0.75s step-end infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideLeft: {
          '0%': { transform: 'translateX(20px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideRight: {
          '0%': { transform: 'translateX(-20px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px currentColor, 0 0 10px currentColor, 0 0 15px currentColor' },
          '100%': { boxShadow: '0 0 10px currentColor, 0 0 20px currentColor, 0 0 30px currentColor' },
        },

        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },

        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        scaleOut: {
          '0%': { transform: 'scale(1)', opacity: '1' },
          '100%': { transform: 'scale(0.9)', opacity: '0' },
        },
        matrix: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        typing: {
          '0%': { width: '0' },
          '100%': { width: '100%' },
        },
        'blink-caret': {
          '0%, 50%': { borderColor: 'transparent' },
          '51%, 100%': { borderColor: 'currentColor' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(0, 255, 136, 0.5)',
        'glow-lg': '0 0 40px rgba(0, 255, 136, 0.6)',
        'glow-xl': '0 0 60px rgba(0, 255, 136, 0.7)',
        'glow-2xl': '0 0 80px rgba(0, 255, 136, 0.8)',
        'neon-green': '0 0 20px rgba(0, 255, 136, 0.6), 0 0 40px rgba(0, 255, 136, 0.4), 0 0 60px rgba(0, 255, 136, 0.2)',
        'neon-cyan': '0 0 20px rgba(0, 255, 255, 0.6), 0 0 40px rgba(0, 255, 255, 0.4), 0 0 60px rgba(0, 255, 255, 0.2)',
        'neon-blue': '0 0 20px rgba(0, 153, 255, 0.6), 0 0 40px rgba(0, 153, 255, 0.4), 0 0 60px rgba(0, 153, 255, 0.2)',
        'neon-purple': '0 0 20px rgba(170, 0, 255, 0.6), 0 0 40px rgba(170, 0, 255, 0.4), 0 0 60px rgba(170, 0, 255, 0.2)',
        'neon-pink': '0 0 20px rgba(255, 0, 153, 0.6), 0 0 40px rgba(255, 0, 153, 0.4), 0 0 60px rgba(255, 0, 153, 0.2)',
        'inner-glow': 'inset 0 0 20px rgba(0, 255, 136, 0.3)',
        'cyber': '0 0 30px rgba(0, 255, 136, 0.5), inset 0 0 30px rgba(0, 255, 136, 0.1)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'gradient-cyber': 'linear-gradient(135deg, rgba(0, 255, 136, 0.1) 0%, rgba(0, 153, 255, 0.1) 50%, rgba(170, 0, 255, 0.1) 100%)',
        'gradient-matrix': 'linear-gradient(180deg, rgba(0, 255, 136, 0.05) 0%, rgba(0, 0, 0, 0.8) 100%)',
        'gradient-neon': 'linear-gradient(45deg, #00ff88, #00ffff, #0099ff, #aa00ff)',
        'gradient-dark': 'linear-gradient(135deg, #0a0a0a 0%, #111111 50%, #1a1a1a 100%)',
        'grid-pattern': 'linear-gradient(rgba(0, 255, 136, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 136, 0.1) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid': '20px 20px',
        'grid-sm': '10px 10px',
        'grid-lg': '40px 40px',
      },
      textShadow: {
        'glow': '0 0 10px currentColor',
        'glow-lg': '0 0 20px currentColor, 0 0 30px currentColor',
        'neon': '0 0 5px currentColor, 0 0 10px currentColor, 0 0 15px currentColor',
      },
      borderWidth: {
        '3': '3px',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
    },
  },
  plugins: [
    function({ addUtilities }) {
      const newUtilities = {
        '.text-shadow-glow': {
          textShadow: '0 0 10px currentColor',
        },
        '.text-shadow-glow-lg': {
          textShadow: '0 0 20px currentColor, 0 0 30px currentColor',
        },
        '.text-shadow-neon': {
          textShadow: '0 0 5px currentColor, 0 0 10px currentColor, 0 0 15px currentColor',
        },
        '.bg-grid': {
          backgroundImage: 'linear-gradient(rgba(0, 255, 136, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 136, 0.1) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        },
        '.bg-grid-sm': {
          backgroundImage: 'linear-gradient(rgba(0, 255, 136, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 136, 0.1) 1px, transparent 1px)',
          backgroundSize: '10px 10px',
        },
        '.bg-grid-lg': {
          backgroundImage: 'linear-gradient(rgba(0, 255, 136, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 136, 0.1) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        },
      }
      addUtilities(newUtilities)
    }
  ],
}