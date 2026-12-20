/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Test Cricket "Pavilion Whites" neutral surfaces
        stadium: {
          950: '#F5F2EA', // Test flannel ivory (page canvas)
          900: '#FFFFFF', // Crisp pavilion white (cards, modals, header)
          850: '#FAF8F4', // Soft cream (hover / subtle contrast)
          800: '#ECE7DC', // Warm linen (chips, tabs, secondary surface)
          750: '#E2DCD0', // Hairline warm stone border
          700: '#D2CBB9', // Primary stone border
          600: '#B5AC9A'  // Strong stone border
        },
        // Primary accent collapsed to heritage Lord's Pavilion Green
        gold: {
          200: '#D8E5DD',
          300: '#2D6A4F',
          400: '#1B4332',
          500: '#1B4332',
          600: '#143527',
          700: '#0E251B'
        },
        // Pavilion Green (unified single primary accent)
        pitch: {
          300: '#3A6B52',
          400: '#1E4D36',
          500: '#1B4332',
          600: '#143527',
          700: '#0E251B',
          950: '#10241A'
        },
        // Classic charcoal (eliminates neon cyan)
        electric: {
          300: '#4A524D',
          400: '#333B37',
          500: '#2B332F',
          600: '#1E2421'
        },
        // Minimal secondary accent: red leather Test cricket ball
        crimson: {
          300: '#B84A52',
          400: '#8C242B',
          500: '#8C242B',
          600: '#701A20',
          700: '#561318'
        },
        ink: {
          900: '#1C2120',
          700: '#4A524D',
          500: '#646C67'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
        display: ['Rajdhani', 'Georgia', 'Times New Roman', 'serif'],
        mono: ['JetBrains Mono', 'Menlo', 'Monaco', 'Courier New', 'monospace']
      },
      boxShadow: {
        // Subtle flat editorial shadows — no neon glows
        'gold-glow': '0 1px 2px rgba(28, 33, 32, 0.06)',
        'pitch-glow': '0 1px 2px rgba(28, 33, 32, 0.06)',
        'electric-glow': '0 1px 2px rgba(28, 33, 32, 0.06)',
        'stadium-beam': 'none',
        'fut-icon': '0 2px 6px rgba(28, 33, 32, 0.08)',
        'fut-diamond': '0 2px 6px rgba(28, 33, 32, 0.08)'
      },
      backgroundImage: {
        'stadium-radial': 'none',
        'gold-gradient': 'linear-gradient(180deg, #1E4D36 0%, #1B4332 100%)',
        'icon-shimmer': 'none',
        'pitch-gradient': 'linear-gradient(180deg, #1E4D36 0%, #1B4332 100%)'
      }
    },
  },
  plugins: [],
}
