'use client'

import { Lightbulb, Heart, Zap, Brain } from 'lucide-react'
import { GlassCard } from '@/components/ui/GlassCard'

interface InsightCardProps {
  title: string
  description: string
  recommendation: string
  type?: 'health' | 'longevity' | 'wellness' | 'motivation'
  index?: number
}

export function InsightCard({
  title,
  description,
  recommendation,
  type = 'health',
  index = 0,
}: InsightCardProps) {
  const icons = {
    health: <Heart className="text-red-400" size={20} />,
    longevity: <Zap className="text-accent-cyan" size={20} />,
    wellness: <Brain className="text-accent-purple" size={20} />,
    motivation: <Lightbulb className="text-accent-blue" size={20} />,
  }

  const colors = {
    health: 'border-red-400/30',
    longevity: 'border-accent-cyan/30',
    wellness: 'border-accent-purple/30',
    motivation: 'border-accent-blue/30',
  }

  return (
    <GlassCard variant="interactive" delay={index * 0.1} className={`border ${colors[type]}`}>
      <div className="p-6">
        <div className="flex items-start gap-3 mb-3">
          {icons[type]}
          <h4 className="text-white font-semibold leading-tight">{title}</h4>
        </div>
        <p className="text-gray-400 text-sm mb-4">{description}</p>
        <div className="p-3 bg-glass-dark rounded-lg border border-white/5">
          <p className="text-accent-cyan text-sm font-medium">💡 {recommendation}</p>
        </div>
      </div>
    </GlassCard>
  )
}
