'use client'

import { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { hoverGlow } from '@/lib/animations'

interface GlassCardProps {
  children: ReactNode
  className?: string
  onClick?: () => void
  variant?: 'default' | 'interactive'
  delay?: number
}

export function GlassCard({
  children,
  className = '',
  onClick,
  variant = 'default',
  delay = 0,
}: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      {...(variant === 'interactive' ? hoverGlow : {})}
      onClick={onClick}
      className={`
        relative rounded-2xl backdrop-blur-glass bg-glass-light border border-white/10
        transition-all duration-300 hover:border-white/20
        ${variant === 'interactive' ? 'cursor-pointer' : ''}
        ${className}
      `}
    >
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  )
}
