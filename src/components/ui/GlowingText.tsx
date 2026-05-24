'use client'

import { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { pulse } from '@/lib/animations'

interface GlowingTextProps {
  children: ReactNode
  className?: string
  color?: 'cyan' | 'purple' | 'blue' | 'neon'
  animated?: boolean
}

export function GlowingText({
  children,
  className = '',
  color = 'cyan',
  animated = true,
}: GlowingTextProps) {
  const glowColors = {
    cyan: 'text-accent-cyan drop-shadow-[0_0_20px_rgba(6,182,212,0.5)]',
    purple: 'text-accent-purple drop-shadow-[0_0_20px_rgba(139,92,246,0.5)]',
    blue: 'text-accent-blue drop-shadow-[0_0_20px_rgba(59,130,246,0.5)]',
    neon: 'text-accent-neon drop-shadow-[0_0_20px_rgba(217,70,239,0.6)]',
  }

  const content = (
    <span className={`${glowColors[color]} ${className}`}>{children}</span>
  )

  if (animated) {
    return (
      <motion.span variants={pulse} animate="animate">
        {content}
      </motion.span>
    )
  }

  return content
}
