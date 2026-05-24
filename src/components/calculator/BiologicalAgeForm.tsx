'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { GlassCard } from '@/components/ui/GlassCard'
import { GradientButton } from '@/components/ui/GradientButton'
import { HealthMetrics } from '@/types'

interface BiologicalAgeFormProps {
  onSubmit: (metrics: HealthMetrics, age: number) => void
  loading?: boolean
}

export function BiologicalAgeForm({ onSubmit, loading = false }: BiologicalAgeFormProps) {
  const [age, setAge] = useState(30)
  const [metrics, setMetrics] = useState<HealthMetrics>({
    sleep: 7,
    exercise: 150,
    stress: 5,
    hydration: 7,
    screenTime: 4,
    nutrition: 7,
  })

  const handleChange = (key: keyof HealthMetrics, value: number) => {
    setMetrics((prev) => ({ ...prev, [key]: value }))
  }

  const handleSubmit = () => {
    onSubmit(metrics, age)
  }

  const fields = [
    { key: 'sleep' as const, label: 'Sleep (hours/night)', max: 12 },
    { key: 'exercise' as const, label: 'Weekly Exercise (minutes)', max: 300 },
    { key: 'stress' as const, label: 'Stress Level (1-10)', max: 10 },
    { key: 'hydration' as const, label: 'Daily Hydration (glasses)', max: 12 },
    { key: 'screenTime' as const, label: 'Screen Time (hours/day)', max: 12 },
    { key: 'nutrition' as const, label: 'Nutrition Score (1-10)', max: 10 },
  ]

  return (
    <GlassCard className="p-8 max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold text-white mb-2">Biological Age Calculator</h2>
      <p className="text-gray-400 mb-8">Enter your lifestyle habits to calculate your biological age</p>

      <div className="space-y-6">
        {/* Age Input */}
        <div>
          <label className="block text-gray-300 font-medium mb-3">
            Your Current Age: <span className="text-accent-cyan">{age}</span>
          </label>
          <input
            type="range"
            min="18"
            max="100"
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
            aria-label="Your Current Age"
            className="w-full h-2 bg-glass-dark rounded-lg appearance-none cursor-pointer accent-accent-cyan"
          />
        </div>

        {/* Metrics Sliders */}
        {fields.map((field) => (
          <div key={field.key}>
            <div className="flex justify-between items-center mb-2">
              <label className="text-gray-300 font-medium">{field.label}</label>
              <span className="text-accent-cyan font-bold">
                {metrics[field.key].toFixed(1)}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max={field.max}
              step="0.1"
              value={metrics[field.key]}
              onChange={(e) => handleChange(field.key, Number(e.target.value))}
              className="w-full h-2 bg-glass-dark rounded-lg appearance-none cursor-pointer accent-accent-purple"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>Min: 0</span>
              <span>Max: {field.max}</span>
            </div>
          </div>
        ))}

        {/* Submit Button */}
        <motion.div className="pt-4">
          <GradientButton
            onClick={handleSubmit}
            size="lg"
            className="w-full"
            loading={loading}
          >
            Calculate Your Biological Age
          </GradientButton>
        </motion.div>
      </div>
    </GlassCard>
  )
}
