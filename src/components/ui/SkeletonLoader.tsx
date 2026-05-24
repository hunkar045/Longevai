'use client'

import { motion } from 'framer-motion'

interface SkeletonLoaderProps {
  count?: number
  type?: 'text' | 'card' | 'chart'
  className?: string
}

export function SkeletonLoader({
  count = 1,
  type = 'text',
  className = '',
}: SkeletonLoaderProps) {
  const shimmer = {
    animate: {
      backgroundPosition: ['200% 0', '-200% 0'],
      transition: {
        duration: 1.5,
        repeat: Infinity,
      },
    },
  }

  const baseClass = `
    bg-gradient-to-r from-glass-light via-white/5 to-glass-light
    bg-[length:200%_100%] rounded-lg
  `

  if (type === 'card') {
    return (
      <div className={`space-y-4 ${className}`}>
        {Array(count)
          .fill(0)
          .map((_, i) => (
            <motion.div
              key={i}
              variants={shimmer}
              animate="animate"
              className={`h-32 ${baseClass}`}
            />
          ))}
      </div>
    )
  }

  if (type === 'chart') {
    return (
      <motion.div
        variants={shimmer}
        animate="animate"
        className={`h-64 ${baseClass} ${className}`}
      />
    )
  }

  return (
    <div className={`space-y-2 ${className}`}>
      {Array(count)
        .fill(0)
        .map((_, i) => (
          <motion.div
            key={i}
            variants={shimmer}
            animate="animate"
            className={`h-4 ${baseClass}`}
          />
        ))}
    </div>
  )
}
