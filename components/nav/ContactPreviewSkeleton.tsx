'use client'

export default function ContactPreviewSkeleton() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-white via-neutral-50/30 to-white rounded-xl overflow-hidden relative">
      {/* Grain subtil */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='3' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
      
      <div className="relative p-3.5 h-full flex flex-col">
        {/* Titre */}
        <div className="h-3 w-32 bg-neutral-800/70 rounded mb-3"></div>

        {/* 2 colonnes (infos + form) */}
        <div className="flex-1 grid grid-cols-2 gap-2 mb-2">
          {/* Colonne gauche - Infos */}
          <div className="space-y-1.5">
            <div className="h-2 w-full bg-neutral-200/60 rounded"></div>
            <div className="h-2 w-4/5 bg-neutral-200/60 rounded"></div>
          </div>

          {/* Colonne droite - Mini form */}
          <div className="space-y-1.5">
            <div className="h-2.5 w-full rounded border border-neutral-300/50 bg-white/80"></div>
            <div className="h-2.5 w-full rounded border border-neutral-300/50 bg-white/80"></div>
          </div>
        </div>

        {/* Bouton */}
        <div className="h-5 w-24 rounded-md bg-[#93C166] flex items-center justify-center mx-auto mb-2">
          <div className="h-1 w-16 bg-white/90 rounded"></div>
        </div>

        {/* Mini bloc map */}
        <div className="h-8 bg-neutral-100/80 border-t border-neutral-200/50 rounded-b-xl"></div>
      </div>
    </div>
  )
}
