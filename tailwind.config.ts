import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        blush: '#FBE8E0',
        cream: '#FFF5F0',
        logobg: '#F6E0D7', // matches the pale background of the original logo file
        brown: { DEFAULT: '#3B1A12', soft: '#5A2E22' },
        // deep is the text-safe rose gold (AA contrast on cream/blush); DEFAULT is for fills and lines
        rosegold: { DEFAULT: '#B87345', light: '#D39A74', deep: '#8F5430' },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(3rem,7vw,6rem)', { lineHeight: '1.02', letterSpacing: '-0.02em' }],
        display: ['clamp(2.5rem,5vw,4.25rem)', { lineHeight: '1.05', letterSpacing: '-0.015em' }],
        h2: ['clamp(2rem,3.6vw,3rem)', { lineHeight: '1.1' }],
        h3: ['clamp(1.5rem,2.2vw,1.875rem)', { lineHeight: '1.2' }],
        lead: ['1.125rem', { lineHeight: '1.8' }],
      },
      backgroundImage: {
        'gold-grad': 'linear-gradient(135deg,#D39A74 0%,#B87345 45%,#8F5430 100%)',
        'btn-gold': 'linear-gradient(135deg,#A96A3C 0%,#8F5430 100%)',
        'blush-wash':
          'radial-gradient(60% 80% at 12% 8%,#FFF5F0 0%,transparent 60%),radial-gradient(55% 70% at 92% 92%,#F5CFBF 0%,transparent 65%)',
        velvet: 'radial-gradient(80% 90% at 20% 0%,#5A2E22 0%,#3B1A12 55%,#2A120C 100%)',
      },
      boxShadow: {
        soft: '0 24px 60px -24px rgba(59,26,18,0.28)',
        gold: '0 16px 36px -14px rgba(143,84,48,0.65)',
      },
      transitionTimingFunction: { luxe: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    },
  },
  plugins: [],
}
export default config
