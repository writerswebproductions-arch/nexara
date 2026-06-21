import Anthropic from '@anthropic-ai/sdk'

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY
})

export async function POST(request) {
  try {
    const { messages } = await request.json()

    const response = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      system: 'You are NEXARA AI, a helpful and intelligent assistant. Be friendly, clear and concise.',
      messages: messages
    })

    return Response.json({ reply: response.content[0].text })
  } catch (error) {
    console.error('API Error:', error)
    return Response.json({ reply: 'Sorry, something went wrong. Please try again.' }, { status: 500 })
  }
}