'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { Home, BarChart3, Calculator, MessageCircle, Zap } from 'lucide-react'
import { NAV_ITEMS } from '@/lib/constants'
import { useEffect, useState } from 'react'

const iconMap = {
  Home,
  BarChart3,
  Calculator,
  MessageCircle,
  Zap,
}

export function Sidebar() {
  const pathname = usePathname()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <motion.aside
      initial={{ x: -280 }}
      animate={{ x: 0 }}
      className="fixed left-0 top-0 pt-20 w-72 h-full backdrop-blur-glass bg-primary-navy/50 border-r border-white/10
        hidden lg:block lg:relative lg:pt-0 z-40"
    >
      <nav className="p-4 space-y-2">
        {NAV_ITEMS.map((item) => {
          const Icon = iconMap[item.icon as keyof typeof iconMap] || Home
          const isActive = pathname === item.href

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`
                flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300
                ${
                  isActive
                    ? 'bg-accent-purple/20 text-accent-cyan border border-accent-purple/30'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }
              `}
            >
              <Icon size={20} />
              <span className="font-medium">{item.name}</span>
            </Link>
          )
        })}
      </nav>

      <div className="absolute bottom-4 left-4 right-4 p-4 bg-glass-light rounded-lg border border-white/10">
        <p className="text-xs text-gray-400">
          💡 Tip: Consistent healthy habits compound over time for better longevity outcomes.
        </p>
      </div>
    </motion.aside>
  )
}
