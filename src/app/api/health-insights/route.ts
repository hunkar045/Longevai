import { HealthMetrics, DailyInsight } from '@/types'
import { GoogleGenerativeAI } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY || '')

export async function POST(req: Request) {
  try {
    const { metrics }: { metrics: HealthMetrics } = await req.json()

    const prompt = `Based on these health metrics, generate 3-4 brief, actionable health insights for improving longevity:
    - Sleep: ${metrics.sleep} hours
    - Exercise: ${metrics.exercise} minutes per week
    - Stress Level: ${metrics.stress}/10
    - Hydration: ${metrics.hydration} glasses per day
    - Screen Time: ${metrics.screenTime} hours per day
    - Nutrition Score: ${metrics.nutrition}/10

    For each insight, provide:
    1. A catchy title (max 50 chars)
    2. A brief description (max 100 chars)
    3. An actionable recommendation (max 150 chars)

    Format each as JSON objects with keys: title, description, recommendation, type (health/longevity/wellness/motivation)

    Return as a valid JSON array.`

    const model = genAI.getGenerativeModel({ model: 'gemini-pro' })
    const result = await model.generateContent(prompt)
    const responseText = result.response.text()

    // Parse the response to extract JSON
    const jsonMatch = responseText.match(/\[[\s\S]*\]/)
    if (!jsonMatch) {
      throw new Error('Invalid JSON response')
    }

    const insights = JSON.parse(jsonMatch[0]) as Array<Omit<DailyInsight, 'id' | 'generatedAt'>>

    const formattedInsights: DailyInsight[] = insights.map((insight, i) => ({
      ...insight,
      id: `insight-${Date.now()}-${i}`,
      generatedAt: new Date(),
    }))

    return Response.json(formattedInsights)
  } catch (error) {
    console.error('Health insights error:', error)
    return Response.json(
      [
        {
          id: '1',
          type: 'health',
          title: 'Optimize Sleep Pattern',
          description: 'Consistent sleep improves cellular regeneration',
          recommendation: 'Aim for 7-9 hours of sleep nightly at the same time',
          generatedAt: new Date(),
        },
        {
          id: '2',
          type: 'longevity',
          title: 'Increase Physical Activity',
          description: 'Regular exercise reduces biological aging',
          recommendation: 'Add 30 minutes of moderate activity to your daily routine',
          generatedAt: new Date(),
        },
      ],
      { status: 200 }
    )
  }
}
