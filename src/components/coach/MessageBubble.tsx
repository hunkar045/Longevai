'use client'

import { motion } from 'framer-motion'
import { GlassCard } from '@/components/ui/GlassCard'

interface MessageBubbleProps {
  message: string
  isUser: boolean
}

export function MessageBubble({ message, isUser }: MessageBubbleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      {isUser ? (
        <div className="max-w-xs bg-gradient-to-r from-accent-purple to-accent-blue rounded-2xl px-4 py-3">
          <p className="text-white text-sm">{message}</p>
        </div>
      ) : (
        <GlassCard className="max-w-xs p-4">
          <p className="text-gray-200 text-sm leading-relaxed whitespace-pre-wrap">{message}</p>
        </GlassCard>
      )}
    </motion.div>
  )
}
