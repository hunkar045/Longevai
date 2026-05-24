import { HealthMetrics, BiologicalAge, DailyInsight } from '@/types'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'

export async function calculateBiologicalAge(
  age: number,
  metrics: HealthMetrics
): Promise<BiologicalAge> {
  const response = await fetch(`${API_BASE_URL}/api/biological-age`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ age, metrics }),
  })

  if (!response.ok) throw new Error('Failed to calculate biological age')
  return response.json()
}

export async function chatWithCoach(
  message: string,
  history: Array<{ role: string; content: string }>
): Promise<ReadableStream<Uint8Array>> {
  const response = await fetch(`${API_BASE_URL}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, history }),
  })

  if (!response.ok) throw new Error('Failed to get coach response')
  if (!response.body) throw new Error('No response body')
  return response.body
}

export async function generateHealthInsights(metrics: HealthMetrics): Promise<DailyInsight[]> {
  const response = await fetch(`${API_BASE_URL}/api/health-insights`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ metrics }),
  })

  if (!response.ok) throw new Error('Failed to generate insights')
  return response.json()
}

export async function* streamChatResponse(
  message: string,
  history: Array<{ role: string; content: string }>
) {
  try {
    const response = await fetch(`${API_BASE_URL}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, history }),
    })

    if (!response.ok) throw new Error('Failed to stream chat')
    if (!response.body) throw new Error('No response body')

    const reader = response.body.getReader()
    const decoder = new TextDecoder()

    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      yield decoder.decode(value, { stream: true })
    }
  } catch (error) {
    console.error('Stream error:', error)
    throw error
  }
}
