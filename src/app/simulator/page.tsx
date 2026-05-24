'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { HabitModifier } from '@/components/simulator/HabitModifier'
import { SimulationResults } from '@/components/simulator/SimulationResults'
import { useHealthData } from '@/hooks/useHealthData'
import { simulateHabitImprovement } from '@/lib/calculations'
import { SimulationResult, HealthMetrics } from '@/types'
import { staggerContainer, staggerItem } from '@/lib/animations'

export default function Simulator() {
  const { metrics } = useHealthData()
  const [result, setResult] = useState<SimulationResult | null>(null)
  const [loading, setLoading] = useState(false)

  const handleSimulate = async (modifiedMetrics: HealthMetrics) => {
    setLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const { improvement, lifespanGain } = simulateHabitImprovement(
        metrics,
        modifiedMetrics,
        30
      )

      const burnoutRiskReduction = Math.round(
        Math.abs(
          ((metrics.stress + metrics.screenTime) / 2 - (modifiedMetrics.stress + modifiedMetrics.screenTime) / 2) * 10
        )
      )

      const habitChanges: string[] = []
      if (modifiedMetrics.sleep > metrics.sleep) {
        habitChanges.push(`Increase sleep by ${(modifiedMetrics.sleep - metrics.sleep).toFixed(1)} hours per night`)
      }
      if (modifiedMetrics.exercise > metrics.exercise) {
        habitChanges.push(`Add ${(modifiedMetrics.exercise - metrics.exercise).toFixed(0)} minutes of weekly exercise`)
      }
      if (modifiedMetrics.stress < metrics.stress) {
        habitChanges.push(`Reduce stress level by ${(metrics.stress - modifiedMetrics.stress).toFixed(1)} points`)
      }
      if (modifiedMetrics.hydration > metrics.hydration) {
        habitChanges.push(`Increase hydration by ${(modifiedMetrics.hydration - metrics.hydration).toFixed(1)} glasses daily`)
      }
      if (modifiedMetrics.screenTime < metrics.screenTime) {
        habitChanges.push(`Reduce screen time by ${(metrics.screenTime - modifiedMetrics.screenTime).toFixed(1)} hours`)
      }
      if (modifiedMetrics.nutrition > metrics.nutrition) {
        habitChanges.push(`Improve nutrition score by ${(modifiedMetrics.nutrition - metrics.nutrition).toFixed(1)} points`)
      }

      setResult({
        originalBiologicalAge: 35,
        projectedBiologicalAge: 35 - improvement,
        improvement,
        burnoutRiskReduction,
        estimatedLifespanGain: lifespanGain,
        habitChanges: habitChanges.length > 0 ? habitChanges : ['Start with one habit change and build from there'],
      })
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setResult(null)
  }

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="page-container max-w-7xl mx-auto px-4 py-20"
    >
      {/* Header */}
      <motion.div variants={staggerItem} className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Future Health Simulator</h1>
        <p className="text-gray-400 text-lg">
          Visualize the impact of habit changes on your biological age and longevity
        </p>
      </motion.div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Modifier */}
        <motion.div variants={staggerItem}>
          <HabitModifier
            initialMetrics={metrics}
            onSimulate={handleSimulate}
            loading={loading}
          />
        </motion.div>

        {/* Right: Results */}
        <motion.div variants={staggerItem}>
          {result ? (
            <div>
              <SimulationResults result={result} />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleReset}
                className="mt-8 w-full px-6 py-3 bg-glass-light border border-accent-cyan/50
                  hover:border-accent-cyan rounded-xl text-white font-semibold transition-all duration-300"
              >
                Try Another Scenario
              </motion.button>
            </div>
          ) : (
            <div className="flex items-center justify-center h-96 rounded-2xl bg-glass-light border border-white/10">
              <p className="text-gray-400 text-center">
                👈 Adjust your habits on the left to see the impact
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  )
}
