import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Recrutement',
  description: 'Rejoignez l\'équipe de Façon de Fer. Offres d\'emploi en construction métallique sur la Côte Basque et le Sud-Ouest.',
  openGraph: {
    title: 'Recrutement | Façon de Fer',
    description: 'Rejoignez l\'équipe de Façon de Fer. Offres d\'emploi en construction métallique sur la Côte Basque et le Sud-Ouest.',
  },
}

export default function RecrutementLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}








