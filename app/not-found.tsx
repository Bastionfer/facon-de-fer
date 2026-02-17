import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="section-padding pb-20 md:pb-28 bg-gradient-to-b from-transparent to-black/[0.02]">
        <div className="container-custom text-center">
          <h1 className="mb-4">404 - Page non trouvée</h1>
          <p className="text-lg text-gray-600 mb-8">
            La page que vous recherchez n'existe pas ou a été déplacée.
          </p>
          <Link href="/" className="btn-primary">
            Retour à l'accueil
          </Link>
        </div>
      </main>
      <Footer />
    </>
  )
}








