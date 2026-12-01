/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Pixel Valley Master Palette Specification
        surface: {
          DEFAULT: '#1b1830', // Violet-ink, world's shadow color
          raised: '#272343',  // Cards, inputs
          hover: '#352f5a',   // Hover and active states
        },
        border: {
          DEFAULT: '#4a4378', // The birds' wing color
          subtle: 'rgba(74, 67, 120, 0.4)',
          strong: '#4a4378',
        },
        outline: {
          DEFAULT: '#0c0a2a', // Sprite shadow color, hard shadow
        },
        hardShadow: '#0c0a2a',
        content: {
          DEFAULT: '#fbf1d4', // Warm cream, like firelight on paper
          muted: '#b8b0d4',   // Lavender-grey
        },
        ember: {
          DEFAULT: '#ff9a3c', // Campfire orange, primary action
          pressed: '#e8741a', // Active / pressed state
        },
        pond: {
          DEFAULT: '#8fc3e8', // Water highlight, links & info
        },
        firefly: {
          DEFAULT: '#d8ff7a', // Success, live indicators
        },
        berry: {
          DEFAULT: '#ff6f6f', // Error, alerts, heart bubble
        },
        // Backward-compatibility aliases
        background: {
          DEFAULT: '#1b1830',
          secondary: '#272343',
          tertiary: '#352f5a',
          card: '#272343',
          subtle: '#1b1830',
        },
        foreground: {
          DEFAULT: '#fbf1d4',
          muted: '#b8b0d4',
          subtle: '#b8b0d4',
          dark: '#0c0a2a',
        },
        brand: {
          primary: '#fbf1d4',
          secondary: '#4a4378',
          accent: '#ff9a3c',
          pink: '#ff9a3c',
          pinkLight: '#ffb43c',
          pinkDark: '#e8741a',
          cream: '#fbf1d4',
          gold: '#d8ff7a',
          aqua: '#8fc3e8',
          teal: '#8fc3e8',
          cyan: '#8fc3e8',
          sky: '#8fc3e8',
          blue: '#8fc3e8',
          violet: '#4a4378',
          purple: '#352f5a',
          amber: '#ff9a3c',
          emerald: '#d8ff7a',
          rose: '#ff6f6f',
        },
      },
      fontFamily: {
        sans: ['JetBrains Mono', 'Fira Code', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
        mono: ['JetBrains Mono', 'Fira Code', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
        pixel: ['Medodica', 'monospace'],
        display: ['ByteBounce', 'monospace'],
      },
      fontSize: {
        '2xs': ['13px', { lineHeight: '1.3' }],
        xs: ['15px', { lineHeight: '1.35' }],     // micro tags are now the size body base was (15px)
        sm: ['17px', { lineHeight: '1.4' }],      // secondary body / sub-labels scaled up
        base: ['19px', { lineHeight: '1.55' }],   // body base scaled up accordingly
        lg: ['22px', { lineHeight: '1.45' }],     // lead / buttons scaled up accordingly
        xl: ['26px', { lineHeight: '1.35' }],     // subheadings scaled up
        '2xl': ['32px', { lineHeight: '1.25' }],  // card titles / stat numbers
        '3xl': ['40px', { lineHeight: '1.2' }],   // major titles / tagline
        '4xl': ['50px', { lineHeight: '1.15' }],  // section headers
        '5xl': ['62px', { lineHeight: '1.1' }],   // display headings
        '6xl': ['76px', { lineHeight: '1.05' }],  // large display
        '7xl': ['90px', { lineHeight: '1.02' }],  // tablet hero title
        '8xl': ['108px', { lineHeight: '1.0' }],  // 1.5x larger hero name title (desktop)
        '9xl': ['128px', { lineHeight: '1.0' }],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
};
