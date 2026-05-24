'use client'

import { motion } from 'framer-motion'
import { ChatBox } from '@/components/coach/ChatBox'
import { useChat } from '@/hooks/useChat'
import { staggerContainer, staggerItem } from '@/lib/animations'

export default function Coach() {
  const { messages, isLoading, error, sendMessage } = useChat()

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="page-container max-w-4xl mx-auto px-4 py-8 md:py-20"
    >
      {/* Header */}
      <motion.div variants={staggerItem} className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">AI Health Coach</h1>
        <p className="text-gray-400 text-lg">
          Chat with your personal AI health coach powered by advanced AI. Get personalized longevity and wellness recommendations.
        </p>
      </motion.div>

      {/* Chat */}
      <motion.div variants={staggerItem} className="h-[600px] md:h-[700px] rounded-2xl overflow-hidden">
        <ChatBox
          messages={messages}
          onSendMessage={sendMessage}
          isLoading={isLoading}
          error={error}
        />
      </motion.div>

      {/* Tips */}
      <motion.div variants={staggerItem} className="mt-8 p-4 bg-glass-light rounded-lg border border-accent-cyan/30">
        <p className="text-gray-400 text-sm">
          💡 <strong>Tips:</strong> Ask about sleep optimization, stress management, exercise routines, nutrition,
          or any longevity-related topic. The AI coach is trained in preventive healthcare and can provide evidence-based recommendations.
        </p>
      </motion.div>
    </motion.div>
  )
}
