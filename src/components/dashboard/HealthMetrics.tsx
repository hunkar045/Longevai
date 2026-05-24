'use client'

import { motion } from 'framer-motion'
import { Activity, Droplets, Wind, Zap } from 'lucide-react'
import { GlassCard } from '@/components/ui/GlassCard'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'
import { HealthMetrics as HealthMetricsType } from '@/types'

const metrics = [
  { key: 'sleep', label: 'Sleep', icon: Wind, unit: 'h', color: 'cyan' },
  { key: 'hydration', label: 'Hydration', icon: Droplets, unit: 'glasses', color: 'blue' },
  { key: 'stress', label: 'Stress Level', icon: Zap, unit: '/10', color: 'purple' },
  { key: 'exercise', label: 'Activity', icon: Activity, unit: 'min', color: 'neon' },
]

interface HealthMetricsProps {
  data: HealthMetricsType
}

export function HealthMetricsCards({ data }: HealthMetricsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric, i) => {
        const Icon = metric.icon
        const value = data[metric.key as keyof HealthMetricsType]

        return (
          <GlassCard key={metric.key} variant="interactive" delay={i * 0.1}>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <p className="text-gray-400 text-sm font-medium">{metric.label}</p>
                <Icon className="text-accent-cyan" size={20} />
              </div>
              <div className="flex items-baseline gap-1">
                <AnimatedCounter
                  value={Math.round(value * 10) / 10}
                  className="text-3xl font-bold text-white"
                  duration={1}
                  decimals={1}
                />
                <span className="text-sm text-gray-500">{metric.unit}</span>
              </div>
              <div className="mt-4 w-full h-1 bg-glass-dark rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-accent-cyan to-accent-purple"
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min((value / 10) * 100, 100)}%` }}
                  transition={{ duration: 1 }}
                />
              </div>
            </div>
          </GlassCard>
        )
      })}
    </div>
  )
}
