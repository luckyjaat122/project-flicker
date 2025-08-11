import type { Config } from 'tailwindcss'

export default {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        neonPink: '#ff2dac',
        neonPurple: '#7a2cff',
        neonBlue: '#2dbbff',
        charcoal: '#0b0b10'
      },
      backgroundImage: {
        neonGradient: 'linear-gradient(135deg, #ff2dac 0%, #7a2cff 50%, #2dbbff 100%)'
      },
      boxShadow: {
        neon: '0 0 20px rgba(122, 44, 255, 0.6), 0 0 40px rgba(45, 187, 255, 0.35)'
      }
    },
  },
  plugins: [],
} satisfies Config