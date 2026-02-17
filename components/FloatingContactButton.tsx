'use client'

import { useState } from 'react'

export default function FloatingContactButton() {
  const [isOpen, setIsOpen] = useState(false)

  const phoneNumber = '+33559703386'
  const email = 'assistante@facondefer.fr'

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Menu déroulant */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 mb-2 bg-white rounded-xl shadow-2xl border-2 border-accent overflow-hidden min-w-[200px]">
          {/* Téléphone */}
          <a
            href={`tel:${phoneNumber}`}
            className="flex items-center gap-3 px-4 py-3 hover:bg-background-light transition-colors border-b border-industrial-200"
            onClick={() => setIsOpen(false)}
          >
            <div className="flex-shrink-0 w-10 h-10 bg-accent rounded-full flex items-center justify-center">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
            </div>
            <div className="flex-1">
              <div className="text-xs text-text-secondary">Téléphone</div>
              <div className="text-sm font-semibold text-text-primary">05 59 70 33 86</div>
            </div>
          </a>

          {/* Email */}
          <a
            href={`mailto:${email}`}
            className="flex items-center gap-3 px-4 py-3 hover:bg-background-light transition-colors"
            onClick={() => setIsOpen(false)}
          >
            <div className="flex-shrink-0 w-10 h-10 bg-accent rounded-full flex items-center justify-center">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
            <div className="flex-1">
              <div className="text-xs text-text-secondary">Email</div>
              <div className="text-sm font-semibold text-text-primary truncate">{email}</div>
            </div>
          </a>
        </div>
      )}

      {/* Bouton principal */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-accent rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-accent/50 focus:outline-none focus:ring-4 focus:ring-accent/30"
        aria-label="Contactez-nous"
      >
        {isOpen ? (
          // Icône de fermeture (X)
          <svg
            className="w-7 h-7 text-white transition-transform duration-300"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={3}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        ) : (
          // Icône de téléphone
          <svg
            className="w-7 h-7 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
            />
          </svg>
        )}
      </button>
    </div>
  )
}

