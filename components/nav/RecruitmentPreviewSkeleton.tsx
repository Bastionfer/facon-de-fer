'use client'

export default function RecruitmentPreviewSkeleton() {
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
        {/* Header + titre */}
        <div className="mb-3">
          <div className="h-3 w-36 bg-neutral-800/70 rounded mb-2"></div>
          <div className="h-1.5 w-28 bg-neutral-400/40 rounded"></div>
        </div>

        {/* Bloc infos */}
        <div className="flex-1 mb-3 space-y-1.5">
          <div className="h-2 w-full bg-neutral-200/60 rounded"></div>
          <div className="h-2 w-3/4 bg-neutral-200/60 rounded"></div>
          <div className="h-2 w-5/6 bg-neutral-200/60 rounded"></div>
        </div>

        {/* 2 boutons */}
        <div className="flex gap-2">
          <div className="h-5 w-20 rounded-md bg-[#93C166] flex items-center justify-center">
            <div className="h-1 w-14 bg-white/90 rounded"></div>
          </div>
          <div className="h-5 w-24 rounded-md border border-neutral-300/50 bg-transparent"></div>
        </div>
      </div>
    </div>
  )
}
