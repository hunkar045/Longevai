import { GoogleGenerativeAI } from '@google/generative-ai'
import { COACH_INSTRUCTIONS } from '@/lib/constants'

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY || '')

export async function POST(req: Request) {
  try {
    const { message, history } = await req.json()

    if (!message?.trim()) {
      return new Response('Invalid message', { status: 400 })
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-pro' })

    const chat = model.startChat({
      history: [
        {
          role: 'user',
          parts: [{ text: COACH_INSTRUCTIONS }],
        },
        {
          role: 'model',
          parts: [{ text: 'I understand. I am LongevAI Health Coach, specialized in longevity, sleep, stress management, exercise, nutrition, and preventive healthcare. I will provide evidence-based, empathetic, and science-driven recommendations while encouraging users to consult healthcare professionals when needed.' }],
        },
        ...history.map((msg: any) => ({
          role: msg.role === 'user' ? 'user' : 'model',
          parts: [{ text: msg.content }],
        })),
      ],
    })

    const result = await chat.sendMessage(message)
    const responseText = result.response.text()

    return new Response(responseText, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Transfer-Encoding': 'chunked',
      },
    })
  } catch (error) {
    console.error('Chat error:', error)
    return new Response('Failed to generate response', { status: 500 })
  }
}
