'use client'

import React, { useRef, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Loader } from 'lucide-react'
import { GlassCard } from '@/components/ui/GlassCard'
import { MessageBubble } from './MessageBubble'
import { ChatMessage } from '@/types'

interface ChatBoxProps {
  messages: ChatMessage[]
  onSendMessage: (message: string) => void
  isLoading?: boolean
  error?: string | null
}

export function ChatBox({ messages, onSendMessage, isLoading = false, error }: ChatBoxProps) {
  const [input, setInput] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = () => {
    if (input.trim() && !isLoading) {
      onSendMessage(input)
      setInput('')
    }
  }

  return (
    <div className="flex flex-col h-screen md:h-[600px]">
      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 mb-4">
        <AnimatePresence>
          {messages.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center justify-center h-full"
            >
              <div className="text-center">
                <p className="text-gray-400 text-lg">👋 Hi! I'm LongevAI Health Coach.</p>
                <p className="text-gray-500 text-sm mt-2">Ask me about longevity, sleep, stress, nutrition, and wellness.</p>
              </div>
            </motion.div>
          )}

          {messages.map((message) => (
            <MessageBubble
              key={message.id}
              message={message.content}
              isUser={message.role === 'user'}
            />
          ))}

          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-end gap-2"
            >
              <GlassCard className="p-3 max-w-xs">
                <div className="flex items-center gap-2">
                  <Loader className="animate-spin text-accent-cyan" size={16} />
                  <span className="text-gray-400 text-sm">Thinking...</span>
                </div>
              </GlassCard>
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={messagesEndRef} />
      </div>

      {/* Error */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-4 mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm"
        >
          {error}
        </motion.div>
      )}

      {/* Input */}
      <GlassCard className="p-4 m-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask me anything about your health..."
            disabled={isLoading}
            className="flex-1 bg-transparent text-white placeholder-gray-500 outline-none"
          />
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="p-2 rounded-lg bg-gradient-to-r from-accent-cyan to-accent-purple
              text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <Send size={20} />
          </motion.button>
        </div>
      </GlassCard>
    </div>
  )
}
