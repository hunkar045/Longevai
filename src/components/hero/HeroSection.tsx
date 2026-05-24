'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Zap } from 'lucide-react'
import { staggerContainer, staggerItem } from '@/lib/animations'
import { GradientButton } from '@/components/ui/GradientButton'
import { GlowingText } from '@/components/ui/GlowingText'
import { FloatingParticles } from './FloatingParticles'

export function HeroSection() {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      <FloatingParticles />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="max-w-4xl mx-auto px-4 text-center z-10"
      >
        {/* Badge */}
        <motion.div variants={staggerItem} className="mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-glass-light border border-accent-cyan/50 rounded-full">
            <Zap size={16} className="text-accent-cyan" />
            <span className="text-sm text-gray-300">AI-Powered Longevity Platform</span>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1 variants={staggerItem} className="text-5xl sm:text-7xl font-bold mb-6 leading-tight">
          <span className="text-white">Predict Your</span>
          <br />
          <GlowingText color="cyan" className="text-5xl sm:text-7xl">
            Future Health
          </GlowingText>
          <br />
          <span className="text-white">With AI</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={staggerItem}
          className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed"
        >
          LongevAI is your personal AI health coach. Track your habits, understand your biological age,
          detect burnout early, and optimize for longevity with science-backed recommendations.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div variants={staggerItem} className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/dashboard">
            <GradientButton size="lg">
              Get Started
              <ArrowRight className="inline ml-2" size={20} />
            </GradientButton>
          </Link>
          <Link href="/calculator">
            <GradientButton variant="secondary" size="lg">
              Calculate Age
            </GradientButton>
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div variants={staggerItem} className="mt-16 grid grid-cols-3 gap-4 sm:gap-8">
          {[
            { value: '100%', label: 'Evidence-Based' },
            { value: 'Real-Time', label: 'AI Analysis' },
            { value: '∞', label: 'Your Potential' },
          ].map((stat, i) => (
            <div key={i} className="p-4 bg-glass-light rounded-lg border border-white/10">
              <div className="text-2xl sm:text-3xl font-bold text-accent-cyan">{stat.value}</div>
              <div className="text-xs sm:text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  )
}
