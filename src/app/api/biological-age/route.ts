import { HealthMetrics } from '@/types'
import { calculateBiologicalAge } from '@/lib/calculations'

export async function POST(req: Request) {
  try {
    const { age, metrics }: { age: number; metrics: HealthMetrics } = await req.json()

    if (!age || age < 18 || age > 120) {
      return Response.json(
        { error: 'Invalid age provided' },
        { status: 400 }
      )
    }

    const result = calculateBiologicalAge(age, metrics)

    return Response.json(result, {
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache',
      },
    })
  } catch (error) {
    console.error('Biological age calculation error:', error)
    return Response.json(
      { error: 'Failed to calculate biological age' },
      { status: 500 }
    )
  }
}
