'use client'

import { motion } from 'framer-motion'
import { TrendingDown, Heart, Zap } from 'lucide-react'
import { GlassCard } from '@/components/ui/GlassCard'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'
import { SimulationResult } from '@/types'

interface SimulationResultsProps {
  result: SimulationResult
}

export function SimulationResults({ result }: SimulationResultsProps) {
  const improvements = [
    {
      icon: TrendingDown,
      label: 'Biological Age Reduction',
      value: result.improvement,
      unit: 'years',
      color: 'text-accent-cyan',
    },
    {
      icon: Heart,
      label: 'Burnout Risk Reduction',
      value: result.burnoutRiskReduction,
      unit: '%',
      color: 'text-red-400',
    },
    {
      icon: Zap,
      label: 'Estimated Lifespan Gain',
      value: result.estimatedLifespanGain,
      unit: 'years',
      color: 'text-accent-purple',
    },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="space-y-6"
    >
      {/* Main Results Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {improvements.map((item, i) => {
          const Icon = item.icon
          return (
            <GlassCard key={i} variant="interactive" delay={i * 0.1}>
              <div className="p-6 text-center">
                <div className="mb-3 flex justify-center">
                  <Icon className={`${item.color}`} size={24} />
                </div>
                <p className="text-gray-400 text-sm mb-2">{item.label}</p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className={`text-3xl font-bold ${item.color}`}>
                    +<AnimatedCounter value={Math.abs(item.value)} decimals={1} />
                  </span>
                  <span className="text-sm text-gray-500">{item.unit}</span>
                </div>
              </div>
            </GlassCard>
          )
        })}
      </div>

      {/* Before/After Comparison */}
      <GlassCard className="p-8">
        <h3 className="text-xl font-bold text-white mb-6">Age Comparison</h3>
        <div className="grid grid-cols-2 gap-4 md:gap-8">
          <div className="text-center">
            <p className="text-gray-400 text-sm mb-2">Current</p>
            <div className="text-4xl font-bold text-orange-400 mb-2">
              <AnimatedCounter
                value={result.originalBiologicalAge}
                suffix=" yrs"
                decimals={1}
              />
            </div>
            <p className="text-xs text-gray-500">Biological Age</p>
          </div>
          <div className="text-center">
            <p className="text-gray-400 text-sm mb-2">With Changes</p>
            <div className="text-4xl font-bold text-accent-cyan mb-2">
              <AnimatedCounter
                value={result.projectedBiologicalAge}
                suffix=" yrs"
                decimals={1}
              />
            </div>
            <p className="text-xs text-gray-500">Biological Age</p>
          </div>
        </div>
      </GlassCard>

      {/* Recommended Changes */}
      <GlassCard className="p-8">
        <h3 className="text-xl font-bold text-white mb-4">Recommended Habit Changes</h3>
        <ul className="space-y-3">
          {result.habitChanges.map((change, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-start gap-3 p-3 bg-glass-light rounded-lg border border-white/10"
            >
              <span className="text-accent-cyan font-bold mt-0.5">✓</span>
              <span className="text-gray-300">{change}</span>
            </motion.li>
          ))}
        </ul>
      </GlassCard>
    </motion.div>
  )
}
