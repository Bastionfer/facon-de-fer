import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import MetierTemplate from '@/components/MetierTemplate'
import { getMetierBySlug, metiers } from '@/data/metiers'
import { getMetierImages } from '@/data/metiersImages'

interface PageProps {
  params: { slug: string }
}

export async function generateStaticParams() {
  return metiers.map((metier) => ({
    slug: metier.slug,
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const metier = getMetierBySlug(params.slug)
  if (!metier) {
    return {}
  }
  return {
    title: metier.title,
    description: metier.description,
    openGraph: {
      title: `${metier.title} | Façon de Fer`,
      description: metier.description,
    },
  }
}

export default function MetierPage({ params }: PageProps) {
  const metier = getMetierBySlug(params.slug)
  if (!metier) {
    notFound()
  }

  const images = getMetierImages(metier.id)

  return (
    <>
      <Header />
      <main className="pb-20 md:pb-28 bg-gradient-to-b from-transparent to-black/[0.02]">
        <MetierTemplate metier={metier} images={images} />
      </main>
      <Footer />
    </>
  )
}

