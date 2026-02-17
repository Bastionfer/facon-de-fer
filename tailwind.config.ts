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
        // Couleurs de fond principales (dominantes - 70%)
        background: {
          primary: '#1F1F1F',      // Gris foncé industriel (fond principal)
          secondary: '#222222',     // Gris très foncé alternatif (sections, header/footer)
          light: '#F5F5F5',         // Blanc cassé / gris très clair (fond secondaire)
          alt: '#FAFAFA',           // Alternative blanc cassé
        },
        // Couleur d'accent identité (10% - usage strict)
        accent: {
          DEFAULT: '#93C166',       // Vert accent UI (base)
          hover: '#7FB054',         // Variante plus dense pour hover/active
        },
        // Couleurs texte
        text: {
          primary: '#1F1F1F',       // Texte principal sur fond clair
          secondary: '#555555',     // Texte secondaire
          'on-dark': '#FFFFFF',        // Texte sur fond sombre
          'on-dark-secondary': '#E5E5E5', // Texte secondaire sur fond sombre
        },
        // Gris industriels (pour bordures, séparateurs, etc.)
        industrial: {
          50: '#FAFAFA',
          100: '#F5F5F5',
          200: '#E5E5E5',
          300: '#D4D4D4',
          400: '#A3A3A3',
          500: '#737373',
          600: '#555555',
          700: '#404040',
          800: '#222222',
          900: '#1F1F1F',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        container: '1280px',
      },
      spacing: {
        18: '4.5rem',
        88: '22rem',
      },
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(0, 0, 0, 0.08)',
        'medium': '0 4px 16px rgba(0, 0, 0, 0.12)',
      },
    },
  },
  plugins: [],
}
export default config

