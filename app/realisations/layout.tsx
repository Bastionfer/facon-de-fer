import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Réalisations',
  description: 'Découvrez nos réalisations de construction métallique sur la Côte Basque et le Sud-Ouest : bâtiments industriels, agricoles et tertiaires.',
  openGraph: {
    title: 'Réalisations | Façon de Fer',
    description: 'Découvrez nos réalisations de construction métallique sur la Côte Basque et le Sud-Ouest.',
  },
}

export default function RealisationsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}








