import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        playfair: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-playfair)', 'Georgia', 'serif'],
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      boxShadow: {
        // Ombra morbida (alpha < 0.08) da usare insieme a un bordo sottile
        soft: '0 2px 12px rgba(0, 0, 0, 0.06)',
      },
      colors: {
        wedding: {
          gold: '#3d7a62', // Verde scuro per titoli e pulsanti (contrasto AA su bianco)
          'gold-light': '#A2B5B0', // Verde medio per hover
          'sage-light': '#D3E8E6', // Verde pastello chiaro
          'sage-medium': '#A2B5B0', // Verde foglia medio
          'sage-dark': '#3d7a62', // Verde foglia scuro (contrasto 5:1 su bianco; prima #468b70)
          'accent-gold': '#D4AF37', // Oro per accenti speciali
          cream: '#FAF8F3', // Crema delicato
          white: '#FFFFFF',
        },
      },
    },
  },
  plugins: [],
}
export default config
