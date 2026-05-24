'use client'

import { motion } from 'framer-motion'
import { ArrowDown, ArrowUp, Zap } from 'lucide-react'
import { GlassCard } from '@/components/ui/GlassCard'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'
import { BiologicalAge } from '@/types'

interface AgeResultProps {
  result: BiologicalAge
  onReset?: () => void
}

export function AgeResult({ result, onReset }: AgeResultProps) {
  const ageDifference = result.biologicalAge - result.chronologicalAge
  const isYounger = ageDifference < 0

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="space-y-6 max-w-2xl mx-auto"
    >
      {/* Main Result Card */}
      <GlassCard className="p-8 text-center">
        <h2 className="text-gray-400 text-lg font-medium mb-6">Your Biological Age</h2>

        <div className="grid grid-cols-2 gap-8 mb-8">
          {/* Biological Age */}
          <div>
            <p className="text-gray-400 text-sm mb-2">Biological Age</p>
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-5xl font-bold text-accent-cyan"
            >
              <AnimatedCounter
                value={result.biologicalAge}
                suffix=" yrs"
                decimals={1}
              />
            </motion.div>
          </div>

          {/* Chronological Age */}
          <div>
            <p className="text-gray-400 text-sm mb-2">Chronological Age</p>
            <div className="text-5xl font-bold text-white">
              <AnimatedCounter
                value={result.chronologicalAge}
                suffix=" yrs"
              />
            </div>
          </div>
        </div>

        {/* Difference Badge */}
        <motion.div
          className={`
            inline-flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-lg
            ${
              isYounger
                ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                : 'bg-orange-500/20 text-orange-400 border border-orange-500/30'
            }
          `}
        >
          {isYounger ? (
            <>
              <ArrowDown size={20} />
              {Math.abs(ageDifference).toFixed(1)} years younger
            </>
          ) : (
            <>
              <ArrowUp size={20} />
              {Math.abs(ageDifference).toFixed(1)} years older
            </>
          )}
        </motion.div>
      </GlassCard>

      {/* Health Status */}
      <GlassCard className="p-8">
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-white mb-2">Health Status</h3>
          <motion.p
            className="text-4xl font-bold text-accent-cyan"
            animate={{ textShadow: ['0 0 20px rgba(6, 182, 212, 0.5)', '0 0 40px rgba(6, 182, 212, 0.8)', '0 0 20px rgba(6, 182, 212, 0.5)'] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {result.health}
          </motion.p>
        </div>

        <div className="mb-6">
          <p className="text-gray-400 text-center text-sm mb-3">Longevity Score</p>
          <div className="w-full h-4 bg-glass-dark rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-accent-purple to-accent-cyan"
              initial={{ width: 0 }}
              animate={{ width: `${result.longevityScore}%` }}
              transition={{ duration: 1 }}
            />
          </div>
          <div className="mt-2 text-center">
            <span className="text-accent-cyan font-bold text-lg">
              <AnimatedCounter value={result.longevityScore} suffix="/100" />
            </span>
          </div>
        </div>
      </GlassCard>

      {/* Insights */}
      <div>
        <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
          <Zap size={20} className="text-accent-cyan" />
          Health Insights
        </h3>
        <div className="space-y-3">
          {result.insights.map((insight, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-4 bg-glass-light rounded-lg border border-white/10"
            >
              <p className="text-gray-300 text-sm leading-relaxed">{insight}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Action Button */}
      {onReset && (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onReset}
          className="w-full px-6 py-3 bg-gradient-to-r from-accent-purple to-accent-blue
            rounded-xl text-white font-semibold transition-all duration-300 hover:shadow-glow-purple"
        >
          Recalculate
        </motion.button>
      )}
    </motion.div>
  )
}
