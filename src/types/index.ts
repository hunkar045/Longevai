// Health Data Types
export interface HealthMetrics {
  sleep: number // hours
  exercise: number // minutes
  stress: number // 1-10 scale
  hydration: number // glasses
  screenTime: number // hours
  nutrition: number // 1-10 score
}

export interface BiologicalAge {
  biologicalAge: number
  chronologicalAge: number
  longevityScore: number
  health: string
  insights: string[]
}

export interface HealthTrend {
  date: string
  sleep: number
  hydration: number
  stress: number
  activity: number
  longevityScore: number
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export interface SimulationResult {
  originalBiologicalAge: number
  projectedBiologicalAge: number
  improvement: number
  burnoutRiskReduction: number
  estimatedLifespanGain: number
  habitChanges: string[]
}

export interface DailyInsight {
  id: string
  type: 'health' | 'longevity' | 'wellness' | 'motivation'
  title: string
  description: string
  recommendation: string
  generatedAt: Date
}

export interface UserProfile {
  chronologicalAge: number
  biologicalAge: number
  longevityScore: number
  healthMetrics: HealthMetrics
  trends: HealthTrend[]
  insights: DailyInsight[]
  lastUpdated: Date
}
