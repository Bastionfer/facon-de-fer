'use client'

import { useState } from 'react'
import ProofIcon from './ProofIcons'
import NeonCard from './NeonCard'

interface ProofCardProps {
  title: string
  description: string
  icon: 'calendar' | 'engineering' | 'factory' | 'team' | 'certification'
}

export default function ProofCard({ title, description, icon }: ProofCardProps) {
  return (
    <div className="p-1">
      <NeonCard>
        <div className="h-full min-h-[140px] p-6 rounded-xl border-2 border-industrial-200 bg-white transition-all duration-300 flex flex-col group-hover:border-accent">
          <div className="text-text-primary flex flex-col h-full">
            <div className="flex items-center gap-3 mb-4">
              <ProofIcon 
                type={icon} 
                className="w-4 h-4 text-accent transition-colors duration-300 flex-shrink-0" 
              />
              <h3 className="text-lg font-bold text-text-primary group-hover:text-accent transition-colors duration-300">
                {title}
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-text-secondary flex-grow">
              {description}
            </p>
          </div>
        </div>
      </NeonCard>
    </div>
  )
}

