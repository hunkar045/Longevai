'use client'

import { motion } from 'framer-motion'
import { HealthMetricsCards } from '@/components/dashboard/HealthMetrics'
import { TrendChart } from '@/components/dashboard/TrendChart'
import { InsightCard } from '@/components/dashboard/InsightCard'
import { GlassCard } from '@/components/ui/GlassCard'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'
import { useHealthData } from '@/hooks/useHealthData'
import { staggerContainer, staggerItem } from '@/lib/animations'

export default function Dashboard() {
  const { metrics, trends } = useHealthData()

  const longevityScore = Math.round(
    (metrics.sleep / 8) * 20 +
      (metrics.exercise / 150) * 25 +
      ((10 - metrics.stress) / 10) * 20 +
      (metrics.hydration / 8) * 15 +
      ((12 - metrics.screenTime) / 12) * 10 +
      (metrics.nutrition / 10) * 10
  )

  const insights = [
    {
      title: '💤 Sleep is Your Longevity Foundation',
      description: 'Quality sleep drives cellular repair and aging reversal',
      recommendation: 'Maintain consistent sleep schedule for optimal regeneration',
      type: 'health' as const,
    },
    {
      title: '🏃 Movement Extends Your Years',
      description: 'Regular exercise reduces biological aging by up to 30%',
      recommendation: 'Aim for 150+ minutes of activity weekly',
      type: 'longevity' as const,
    },
    {
      title: '🧘 Stress is an Aging Accelerator',
      description: 'Chronic stress shortens telomeres and ages cells faster',
      recommendation: 'Practice 10 minutes of meditation or breathwork daily',
      type: 'wellness' as const,
    },
    {
      title: '🥗 Nutrition Fuels Your Future',
      description: 'Whole foods are nature\'s longevity supplement',
      recommendation: 'Focus on whole grains, plants, and lean proteins',
      type: 'motivation' as const,
    },
  ]

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="page-container max-w-7xl mx-auto px-4 py-20"
    >
      {/* Header */}
      <motion.div variants={staggerItem} className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Health Dashboard</h1>
        <p className="text-gray-400 text-lg">Track your biometric health and optimize for longevity</p>
      </motion.div>

      {/* Longevity Score */}
      <motion.div variants={staggerItem} className="mb-12">
        <GlassCard className="p-8 bg-gradient-to-r from-accent-purple/10 to-accent-cyan/10 border-accent-cyan/30">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm mb-2">Your Longevity Score</p>
              <div className="text-5xl font-bold text-accent-cyan mb-2">
                <AnimatedCounter value={longevityScore} suffix="/100" />
              </div>
              <p className="text-gray-500 text-sm">Based on your current health metrics</p>
            </div>
            <div className="relative w-32 h-32 hidden md:block">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="url(#gradient)"
                  strokeWidth="2"
                  strokeDasharray={`${(longevityScore / 100) * 282.7} 282.7`}
                  strokeLinecap="round"
                  style={{ transition: 'stroke-dasharray 1s ease-out' }}
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#06b6d4" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Health Metrics */}
      <motion.div variants={staggerItem} className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">Your Metrics</h2>
        <HealthMetricsCards data={metrics} />
      </motion.div>

      {/* Trends */}
      <motion.div variants={staggerItem} className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">7-Day Trends</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TrendChart
            data={trends}
            title="Sleep & Hydration"
            dataKey="sleep"
            color="#06b6d4"
          />
          <TrendChart
            data={trends}
            title="Longevity Score"
            dataKey="longevityScore"
            color="#8b5cf6"
          />
        </div>
      </motion.div>

      {/* Insights */}
      <motion.div variants={staggerItem}>
        <h2 className="text-2xl font-bold text-white mb-6">Daily Insights</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {insights.map((insight, i) => (
            <InsightCard
              key={i}
              {...insight}
              index={i}
            />
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}
