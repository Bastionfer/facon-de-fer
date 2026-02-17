import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Nous contacter',
  description: 'Contactez Façon de Fer pour vos projets de construction métallique sur la Côte Basque et le Sud-Ouest. Demandez un devis gratuit.',
  openGraph: {
    title: 'Nous contacter | Façon de Fer',
    description: 'Contactez Façon de Fer pour vos projets de construction métallique sur la Côte Basque et le Sud-Ouest.',
  },
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}








