import { Bodoni_Moda } from 'next/font/google'
import { Space_Grotesk } from 'next/font/google'

export const bodoniModa = Bodoni_Moda({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  display: 'swap',
  variable: '--font-bodoni-moda',
  adjustFontFallback: false,
})

// Bodoni Moda en italique pour le titre hero
export const heroTitleFont = Bodoni_Moda({
  subsets: ['latin'],
  style: ['italic'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-hero-title',
  adjustFontFallback: false,
})

export const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-space-grotesk',
})
