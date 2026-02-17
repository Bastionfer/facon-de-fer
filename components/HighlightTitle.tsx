'use client'

interface HighlightTitleProps {
  children: React.ReactNode
  as?: 'h2' | 'h3' | 'h4'
  className?: string
  variant?: 'horizontal' | 'vertical'
}

export default function HighlightTitle({ 
  children, 
  as: Component = 'h2',
  className = '',
  variant = 'horizontal'
}: HighlightTitleProps) {
  // Génération d'un hash cohérent basé sur le contenu pour déterminer la position
  const textContent = typeof children === 'string' ? children : ''
  const hash = textContent.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
  
  // Longueur partielle cohérente (entre 40% et 60% de la largeur)
  const lengthPercentage = 40 + (hash % 21) // Entre 40% et 60%
  
  if (variant === 'vertical') {
    // Accent vertical à gauche du titre
    return (
      <Component 
        className={`relative flex items-center gap-3 ${className}`}
      >
        {/* Trait vertical fin */}
        <div
          className="flex-shrink-0 bg-accent"
          style={{
            width: '2px',
            height: `${0.6 + (hash % 3) * 0.1}em`, // Entre 0.6em et 0.9em
          }}
        />
        <span>{children}</span>
      </Component>
    )
  }
  
  // Accent horizontal sous le titre (par défaut)
  return (
    <Component 
      className={`relative ${className}`}
    >
      <span>{children}</span>
      {/* Trait horizontal fin sous le titre */}
      <div
        className="absolute bottom-0 left-0 bg-accent"
        style={{
          width: `${lengthPercentage}%`,
          height: '2px',
          transform: 'translateY(0.25em)',
        }}
      />
    </Component>
  )
}

