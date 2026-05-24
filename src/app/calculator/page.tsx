'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { BiologicalAgeForm } from '@/components/calculator/BiologicalAgeForm'
import { AgeResult } from '@/components/calculator/AgeResult'
import { calculateBiologicalAge } from '@/lib/calculations'
import { HealthMetrics, BiologicalAge } from '@/types'
import { staggerContainer, staggerItem } from '@/lib/animations'

export default function Calculator() {
  const [result, setResult] = useState<BiologicalAge | null>(null)
  const [loading, setLoading] = useState(false)

  const handleCalculate = async (metrics: HealthMetrics, age: number) => {
    setLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 800))
      const biologicalAge = calculateBiologicalAge(age, metrics)
      setResult(biologicalAge)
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
      className="page-container min-h-screen flex items-center justify-center px-4 py-20"
    >
      <div className="w-full max-w-2xl">
        {/* Header */}
        <motion.div variants={staggerItem} className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Calculate Your
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-accent-purple">
              {' '}Biological Age
            </span>
          </h1>
          <p className="text-gray-400 text-lg">
            Discover your true biological age based on lifestyle habits
          </p>
        </motion.div>

        {/* Content */}
        <motion.div variants={staggerItem}>
          {result ? (
            <AgeResult result={result} onReset={handleReset} />
          ) : (
            <BiologicalAgeForm onSubmit={handleCalculate} loading={loading} />
          )}
        </motion.div>
      </div>
    </motion.div>
  )
}
