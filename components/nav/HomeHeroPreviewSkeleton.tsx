'use client'

export default function HomeHeroPreviewSkeleton() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-white via-neutral-50/30 to-white rounded-xl overflow-hidden relative">
      {/* Grain subtil */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='3' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
      
      <div className="relative p-4 h-full flex flex-col">
        {/* Badge pill en haut */}
        <div className="flex justify-center mb-3">
          <div className="h-5 w-28 rounded-full bg-neutral-100 border border-neutral-200/60 flex items-center gap-1.5 px-2.5">
            <div className="w-2.5 h-2.5 rounded bg-[#93C166]/30 border border-[#93C166]/40"></div>
            <div className="h-1.5 w-16 bg-neutral-300/50 rounded"></div>
          </div>
        </div>

        {/* Grand titre (2-3 lignes) */}
        <div className="flex flex-col items-center gap-1.5 mb-3">
          <div className="h-4 w-32 bg-neutral-800/70 rounded"></div>
          <div className="h-4 w-24 bg-neutral-700/50 rounded"></div>
        </div>

        {/* Ligne sous-titre */}
        <div className="flex justify-center mb-4">
          <div className="h-2 w-40 bg-neutral-400/40 rounded"></div>
        </div>

        {/* 2 boutons (vert + neutre) */}
        <div className="flex justify-center gap-2 mb-3">
          <div className="h-5 w-20 rounded-lg bg-[#93C166] flex items-center justify-center">
            <div className="h-1.5 w-14 bg-white/90 rounded"></div>
          </div>
          <div className="h-5 w-16 rounded-lg border border-neutral-300/50 bg-white/80"></div>
        </div>

        {/* 3 mini cards en bas */}
        <div className="mt-auto flex gap-1.5">
          <div className="flex-1 h-6 rounded-lg bg-white/80 border border-neutral-200/50"></div>
          <div className="flex-1 h-6 rounded-lg bg-white/80 border border-neutral-200/50"></div>
          <div className="flex-1 h-6 rounded-lg bg-white/80 border border-neutral-200/50"></div>
        </div>
      </div>
    </div>
  )
}
