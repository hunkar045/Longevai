'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { GlassCard } from '@/components/ui/GlassCard'
import { GradientButton } from '@/components/ui/GradientButton'
import { HealthMetrics } from '@/types'

interface HabitModifierProps {
  initialMetrics: HealthMetrics
  onSimulate: (modifiedMetrics: HealthMetrics) => void
  loading?: boolean
}

export function HabitModifier({ initialMetrics, onSimulate, loading = false }: HabitModifierProps) {
  const [metrics, setMetrics] = useState<HealthMetrics>(initialMetrics)

  const handleChange = (key: keyof HealthMetrics, value: number) => {
    setMetrics((prev) => ({ ...prev, [key]: value }))
  }

  const metrics_config = [
    { key: 'sleep' as const, label: 'Sleep (hrs)', max: 12, current: initialMetrics.sleep },
    { key: 'exercise' as const, label: 'Exercise (min)', max: 300, current: initialMetrics.exercise },
    { key: 'stress' as const, label: 'Stress (1-10)', max: 10, current: initialMetrics.stress },
    { key: 'hydration' as const, label: 'Hydration (glasses)', max: 12, current: initialMetrics.hydration },
    { key: 'screenTime' as const, label: 'Screen Time (hrs)', max: 12, current: initialMetrics.screenTime },
    { key: 'nutrition' as const, label: 'Nutrition (1-10)', max: 10, current: initialMetrics.nutrition },
  ]

  return (
    <GlassCard className="p-8">
      <h2 className="text-3xl font-bold text-white mb-2">Modify Your Habits</h2>
      <p className="text-gray-400 mb-8">See how lifestyle improvements impact your biological age</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {metrics_config.map((metric) => (
          <div key={metric.key}>
            <div className="flex justify-between items-center mb-2">
              <label className="text-gray-300 font-medium">{metric.label}</label>
              <div className="flex gap-2">
                <span className="text-gray-500 text-sm">Current: {metric.current.toFixed(1)}</span>
                <span className="text-accent-cyan font-bold">{metrics[metric.key].toFixed(1)}</span>
              </div>
            </div>
            <input
              type="range"
              min="0"
              max={metric.max}
              step="0.1"
              value={metrics[metric.key]}
              onChange={(e) => handleChange(metric.key, Number(e.target.value))}
              className="w-full h-2 bg-glass-dark rounded-lg appearance-none cursor-pointer accent-accent-cyan"
            />
          </div>
        ))}
      </div>

      <motion.div
        className="mb-6 p-4 bg-glass-light rounded-lg border border-accent-cyan/30"
      >
        <p className="text-accent-cyan text-sm">
          <span className="font-semibold">💡 Tip:</span> Focus on sleep, exercise, and stress to see the biggest improvements
        </p>
      </motion.div>

      <GradientButton
        onClick={() => onSimulate(metrics)}
        size="lg"
        className="w-full"
        loading={loading}
      >
        Simulate Impact
      </GradientButton>
    </GlassCard>
  )
}
