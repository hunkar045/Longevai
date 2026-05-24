import { HealthMetrics, BiologicalAge } from '@/types'
import { HEALTH_METRICS_RANGES, BIOLOGICAL_AGE_FACTORS } from './constants'

export function calculateBiologicalAge(
  chronologicalAge: number,
  metrics: HealthMetrics
): BiologicalAge {
  const normalizedScores = normalizeMetrics(metrics)
  const weightedScore = calculateWeightedScore(normalizedScores)
  const biologicalAge = chronologicalAge + (weightedScore - 50) * 0.5

  const longevityScore = Math.max(0, Math.min(100, 100 - Math.abs(weightedScore - 50)))
  const health = getHealthStatus(longevityScore)
  const insights = generateInsights(metrics, chronologicalAge, biologicalAge)

  return {
    biologicalAge: Math.round(biologicalAge * 10) / 10,
    chronologicalAge,
    longevityScore: Math.round(longevityScore),
    health,
    insights,
  }
}

function normalizeMetrics(metrics: HealthMetrics): Record<string, number> {
  const normalized: Record<string, number> = {}

  Object.entries(metrics).forEach(([key, value]) => {
    const range = HEALTH_METRICS_RANGES[key as keyof typeof HEALTH_METRICS_RANGES]
    if (!range) return

    const { min, max, ideal } = range
    const normalized_value = Math.max(min, Math.min(max, value))
    const percentage = ((normalized_value - min) / (max - min)) * 100

    if (ideal) {
      const deviation = Math.abs(normalized_value - ideal)
      const maxDeviation = Math.max(ideal - min, max - ideal)
      normalized[key] = 100 - (deviation / maxDeviation) * 100
    } else {
      normalized[key] = percentage
    }
  })

  return normalized
}

function calculateWeightedScore(normalized: Record<string, number>): number {
  let weightedSum = 0
  let totalWeight = 0

  Object.entries(normalized).forEach(([key, value]) => {
    const weight = BIOLOGICAL_AGE_FACTORS[key as keyof typeof BIOLOGICAL_AGE_FACTORS] || 0
    weightedSum += value * weight
    totalWeight += weight
  })

  return totalWeight > 0 ? weightedSum / totalWeight : 50
}

function getHealthStatus(score: number): string {
  if (score >= 80) return 'Excellent'
  if (score >= 60) return 'Good'
  if (score >= 40) return 'Fair'
  return 'Needs Improvement'
}

function generateInsights(
  metrics: HealthMetrics,
  chronologicalAge: number,
  biologicalAge: number
): string[] {
  const insights: string[] = []

  if (biologicalAge < chronologicalAge - 5) {
    insights.push(`🌟 Your biological age is significantly younger—keep up the great habits!`)
  } else if (biologicalAge > chronologicalAge + 5) {
    insights.push(`⚠️ Your biological age is higher than your chronological age. Lifestyle changes can help.`)
  } else {
    insights.push(`✓ Your biological age aligns well with your chronological age.`)
  }

  if (metrics.sleep >= 7) {
    insights.push(`💤 Excellent sleep pattern—crucial for cellular repair and longevity.`)
  } else if (metrics.sleep < 5) {
    insights.push(`⏰ Sleep deprivation accelerates aging. Prioritize 7-9 hours nightly.`)
  }

  if (metrics.exercise >= 150) {
    insights.push(`🏃 Great exercise routine—regular activity extends lifespan significantly.`)
  } else if (metrics.exercise < 30) {
    insights.push(`🏃 Increase daily movement. Even 30 minutes of activity shows benefits.`)
  }

  if (metrics.stress > 7) {
    insights.push(`😟 High stress levels accelerate biological aging. Consider meditation or yoga.`)
  } else if (metrics.stress <= 3) {
    insights.push(`🧘 Excellent stress management—key for longevity.`)
  }

  if (metrics.hydration >= 7) {
    insights.push(`💧 Optimal hydration supports cellular function and aging reversal.`)
  } else if (metrics.hydration < 4) {
    insights.push(`💧 Increase water intake. Dehydration accelerates aging.`)
  }

  if (metrics.nutrition >= 7) {
    insights.push(`🥗 Excellent nutrition choices—fuel longevity with whole foods.`)
  } else if (metrics.nutrition < 4) {
    insights.push(`🥗 Optimize nutrition for better health outcomes and reduced aging.`)
  }

  return insights
}

export function calculateBurnoutRisk(metrics: HealthMetrics): number {
  const stressComponent = (metrics.stress / 10) * 40
  const sleepComponent = ((8 - metrics.sleep) / 8) * 30
  const exerciseComponent = Math.max(0, (1 - metrics.exercise / 150) * 20)
  const nutritionComponent = ((10 - metrics.nutrition) / 10) * 10

  return Math.round(Math.min(100, stressComponent + sleepComponent + exerciseComponent + nutritionComponent))
}

export function simulateHabitImprovement(
  original: HealthMetrics,
  modified: HealthMetrics,
  chronologicalAge: number
): { improvement: number; burnoutReduction: number; lifespanGain: number } {
  const originalAge = calculateBiologicalAge(chronologicalAge, original)
  const modifiedAge = calculateBiologicalAge(chronologicalAge, modified)

  const improvement = originalAge.biologicalAge - modifiedAge.biologicalAge
  const originalBurnout = calculateBurnoutRisk(original)
  const modifiedBurnout = calculateBurnoutRisk(modified)
  const burnoutReduction = originalBurnout - modifiedBurnout

  const lifespanGain = improvement * 1.2

  return {
    improvement: Math.round(improvement * 10) / 10,
    burnoutReduction: Math.round(burnoutReduction),
    lifespanGain: Math.round(lifespanGain * 10) / 10,
  }
}
