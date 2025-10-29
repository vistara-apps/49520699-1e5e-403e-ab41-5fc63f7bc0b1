import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        coffee: {
          warm: 'hsl(30, 80%, 55%)',
          hover: 'hsl(30, 80%, 45%)',
        },
        bnb: {
          gold: 'hsl(43, 96%, 50%)',
        },
      },
      boxShadow: {
        glow: '0 0 20px hsla(43, 96%, 50%, 0.4)',
      },
    },
  },
  plugins: [],
}
export default config
