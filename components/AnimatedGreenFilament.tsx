'use client'

interface AnimatedGreenFilamentProps {
  className?: string
  variant?: 'metiers' | 'realisations' | 'contact' | 'recrutement' | 
           'construction-metallique' | 'clos-couvert-etancheite' | 
           'metallerie-serrurerie' | 'renovation-entretien' | 
           'desamiantage' | 'sous-traitance-pose' | 'default'
}

// Définitions des tracés selon les variantes
const filamentPaths = {
  // Pages liste
  'metiers': {
    paths: [
      { d: 'M 0,200 L 200,180 L 400,200 L 600,180 L 800,200 L 1000,180 L 1200,200', strokeWidth: 6, dasharray: '200 1000', delay: '0s' },
      { d: 'M 0,280 L 150,260 L 300,280 L 450,260 L 600,280 L 750,260 L 900,280 L 1050,260 L 1200,280', strokeWidth: 4, dasharray: '150 1000', delay: '1s', opacity: 0.7 },
    ]
  },
  'realisations': {
    paths: [
      { d: 'M 0,220 L 250,200 L 500,220 L 750,200 L 1000,220 L 1200,200', strokeWidth: 6, dasharray: '250 950', delay: '0s' },
      { d: 'M 0,300 L 200,280 L 400,300 L 600,280 L 800,300 L 1000,280 L 1200,300', strokeWidth: 5, dasharray: '200 1000', delay: '2s', opacity: 0.6 },
    ]
  },
  'contact': {
    paths: [
      { d: 'M 0,240 Q 300,200 600,240 T 1200,240', strokeWidth: 7, dasharray: '300 900', delay: '0s' },
      { d: 'M 0,320 Q 400,280 800,320 T 1200,320', strokeWidth: 5, dasharray: '250 950', delay: '1.5s', opacity: 0.7 },
    ]
  },
  'recrutement': {
    paths: [
      { d: 'M 0,200 L 300,220 L 600,200 L 900,220 L 1200,200', strokeWidth: 6, dasharray: '300 900', delay: '0s' },
      { d: 'M 0,280 L 400,300 L 800,280 L 1200,300', strokeWidth: 4, dasharray: '400 800', delay: '2.5s', opacity: 0.6 },
    ]
  },
  // Pages détail métier
  'construction-metallique': {
    paths: [
      { d: 'M 0,200 L 200,200 L 400,200 L 600,200 L 800,200 L 1000,200 L 1200,200', strokeWidth: 7, dasharray: '200 1000', delay: '0s' },
      { d: 'M 0,250 L 150,250 L 300,250 L 450,250 L 600,250 L 750,250 L 900,250 L 1050,250 L 1200,250', strokeWidth: 5, dasharray: '150 1050', delay: '1s', opacity: 0.8 },
      { d: 'M 0,300 L 250,300 L 500,300 L 750,300 L 1000,300 L 1200,300', strokeWidth: 4, dasharray: '250 950', delay: '2s', opacity: 0.6 },
    ]
  },
  'clos-couvert-etancheite': {
    paths: [
      { d: 'M 0,200 L 180,200 M 220,200 L 400,200 M 440,200 L 620,200 M 660,200 L 840,200 M 880,200 L 1060,200 M 1100,200 L 1200,200', strokeWidth: 6, dasharray: '180 1020', delay: '0s' },
      { d: 'M 0,280 L 200,280 M 240,280 L 440,280 M 480,280 L 680,280 M 720,280 L 920,280 M 960,280 L 1160,280 M 1200,280', strokeWidth: 4, dasharray: '200 1000', delay: '1.2s', opacity: 0.7 },
    ]
  },
  'metallerie-serrurerie': {
    paths: [
      { d: 'M 0,200 L 200,180 L 400,220 L 600,180 L 800,220 L 1000,180 L 1200,200', strokeWidth: 6, dasharray: '200 1000', delay: '0s' },
      { d: 'M 0,280 L 150,260 L 300,300 L 450,260 L 600,300 L 750,260 L 900,300 L 1050,260 L 1200,280', strokeWidth: 4, dasharray: '150 1050', delay: '1.5s', opacity: 0.7 },
    ]
  },
  'renovation-entretien': {
    paths: [
      { d: 'M 0,200 Q 150,180 300,200 T 600,180 Q 750,200 900,180 T 1200,200', strokeWidth: 6, dasharray: '300 900', delay: '0s' },
      { d: 'M 0,280 Q 200,260 400,280 T 800,260 Q 1000,280 1200,260', strokeWidth: 5, dasharray: '400 800', delay: '2s', opacity: 0.6 },
    ]
  },
  'desamiantage': {
    paths: [
      { d: 'M 0,240 L 1200,240', strokeWidth: 5, dasharray: '300 900', delay: '0s', opacity: 0.8 },
      { d: 'M 0,300 L 1200,300', strokeWidth: 3, dasharray: '400 800', delay: '3s', opacity: 0.5 },
    ]
  },
  'sous-traitance-pose': {
    paths: [
      { d: 'M 0,200 L 1200,200', strokeWidth: 6, dasharray: '250 950', delay: '0s' },
      { d: 'M 0,220 L 1200,220', strokeWidth: 5, dasharray: '250 950', delay: '0.3s', opacity: 0.8 },
      { d: 'M 0,280 L 1200,280', strokeWidth: 4, dasharray: '300 900', delay: '1.5s', opacity: 0.6 },
    ]
  },
  'default': {
    paths: [
      { d: 'M 0,200 Q 150,80 300,180 T 600,120 Q 750,180 900,160 T 1200,200', strokeWidth: 8, dasharray: '300 900', delay: '0s' },
      { d: 'M 0,250 Q 180,100 350,200 T 620,150 Q 780,200 950,180 T 1200,250', strokeWidth: 6, dasharray: '250 950', delay: '1.5s' },
      { d: 'M 0,300 Q 200,120 380,220 T 640,180 Q 800,220 980,200 T 1200,300', strokeWidth: 5, dasharray: '200 1000', delay: '3s' },
    ]
  }
}

export default function AnimatedGreenFilament({ 
  className = '', 
  variant = 'default' 
}: AnimatedGreenFilamentProps) {
  // Générer des IDs uniques pour les gradients
  const gradientId1 = `filamentGradient1-${Math.random().toString(36).substr(2, 9)}`
  const gradientId2 = `filamentGradient2-${Math.random().toString(36).substr(2, 9)}`
  const gradientId3 = `filamentGradient3-${Math.random().toString(36).substr(2, 9)}`
  
  const paths = filamentPaths[variant]?.paths || filamentPaths.default.paths
  
  return (
    <div className={`absolute inset-0 w-full h-full pointer-events-none overflow-hidden ${className}`} style={{ zIndex: 5 }}>
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1200 600"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={gradientId1} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#93C166" stopOpacity="0" />
            <stop offset="20%" stopColor="#93C166" stopOpacity="0.9" />
            <stop offset="80%" stopColor="#93C166" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#93C166" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={gradientId2} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#93C166" stopOpacity="0" />
            <stop offset="25%" stopColor="#93C166" stopOpacity="0.7" />
            <stop offset="75%" stopColor="#93C166" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#93C166" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={gradientId3} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#93C166" stopOpacity="0" />
            <stop offset="30%" stopColor="#93C166" stopOpacity="0.5" />
            <stop offset="70%" stopColor="#93C166" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#93C166" stopOpacity="0" />
          </linearGradient>
        </defs>
        
        {paths.map((path, index) => {
          const gradientId = index === 0 ? gradientId1 : index === 1 ? gradientId2 : gradientId3
          return (
            <path
              key={index}
              d={path.d}
              fill="none"
              stroke={index === 0 ? `url(#${gradientId})` : '#93C166'}
              strokeWidth={path.strokeWidth}
              strokeLinecap="round"
              strokeDasharray={path.dasharray}
              className="filament-animated"
              opacity={'opacity' in path ? (path.opacity ?? 1) : 1}
              style={{
                animationDelay: path.delay,
                filter: index === 0 
                  ? 'drop-shadow(0 0 8px rgba(147, 193, 102, 0.7)) drop-shadow(0 0 4px rgba(147, 193, 102, 0.5))'
                  : index === 1
                  ? 'drop-shadow(0 0 6px rgba(147, 193, 102, 0.6)) drop-shadow(0 0 3px rgba(147, 193, 102, 0.4))'
                  : 'drop-shadow(0 0 5px rgba(147, 193, 102, 0.5))',
                opacity: 'opacity' in path && path.opacity ? path.opacity * 0.9 : 0.85, /* Légère réduction d'opacité pour plus de discrétion */
              }}
            />
          )
        })}
      </svg>
    </div>
  )
}

