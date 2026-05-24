'use client'

import { useState, useCallback } from 'react'
import { HealthMetrics, HealthTrend } from '@/types'

export function useHealthData() {
  const [metrics, setMetrics] = useState<HealthMetrics>({
    sleep: 7,
    exercise: 120,
    stress: 5,
    hydration: 6,
    screenTime: 4,
    nutrition: 7,
  })

  const [trends, setTrends] = useState<HealthTrend[]>([
    {
      date: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      sleep: 6,
      hydration: 5,
      stress: 6,
      activity: 100,
      longevityScore: 65,
    },
    {
      date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      sleep: 7,
      hydration: 6,
      stress: 5,
      activity: 120,
      longevityScore: 70,
    },
    {
      date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      sleep: 7.5,
      hydration: 7,
      stress: 4,
      activity: 140,
      longevityScore: 75,
    },
    {
      date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      sleep: 8,
      hydration: 8,
      stress: 3,
      activity: 150,
      longevityScore: 80,
    },
    {
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      sleep: 7.5,
      hydration: 7,
      stress: 4,
      activity: 130,
      longevityScore: 78,
    },
    {
      date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      sleep: 7,
      hydration: 7,
      stress: 5,
      activity: 120,
      longevityScore: 75,
    },
  ])

  const updateMetric = useCallback((key: keyof HealthMetrics, value: number) => {
    setMetrics((prev) => ({ ...prev, [key]: value }))
  }, [])

  const updateAllMetrics = useCallback((newMetrics: HealthMetrics) => {
    setMetrics(newMetrics)
  }, [])

  const addTrend = useCallback((trend: HealthTrend) => {
    setTrends((prev) => [...prev.slice(-6), trend])
  }, [])

  return {
    metrics,
    trends,
    updateMetric,
    updateAllMetrics,
    addTrend,
  }
}
