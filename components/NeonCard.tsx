'use client'

import Link from 'next/link'

interface NeonCardProps {
  children: React.ReactNode
  href?: string
  className?: string
}

export default function NeonCard({ children, href, className = '' }: NeonCardProps) {
  const cardContent = (
    <div className={`relative h-full group ${className}`}>
      {/* Contenu avec bordure verte au hover */}
      <div className="h-full transition-all duration-300 border-2 border-transparent group-hover:border-accent rounded-xl">
        {children}
      </div>
    </div>
  )

  if (href) {
    return (
      <Link href={href} className="block">
        {cardContent}
      </Link>
    )
  }

  return cardContent
}

