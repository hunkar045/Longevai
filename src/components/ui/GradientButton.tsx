'use client'

import { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface GradientButtonProps {
  children: ReactNode
  onClick?: () => void
  className?: string
  variant?: 'primary' | 'secondary'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  loading?: boolean
}

export function GradientButton({
  children,
  onClick,
  className = '',
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
}: GradientButtonProps) {
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  const variantClasses = {
    primary: `bg-gradient-to-r from-accent-purple via-accent-blue to-accent-cyan
      hover:shadow-glow-purple text-white font-semibold`,
    secondary: `bg-glass-light border border-accent-cyan/50
      hover:border-accent-cyan hover:shadow-glow-cyan text-white`,
  }

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        rounded-xl font-semibold transition-all duration-300
        ${sizeClasses[size]}
        ${variantClasses[variant]}
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        ${className}
      `}
    >
      {loading ? '...' : children}
    </motion.button>
  )
}
