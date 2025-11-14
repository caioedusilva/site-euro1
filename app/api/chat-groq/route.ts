import { generateText } from 'ai'
import { groq } from '@ai-sdk/groq'

export async function POST(request: Request) {
  try {
    const { message, conversationHistory } = await request.json()

    if (!message || typeof message !== 'string') {
      return Response.json(
        { error: 'Mensagem inválida' },
        { status: 400 }
      )
    }

    if (message.length > 1000) {
      return Response.json(
        { error: 'Mensagem muito longa' },
        { status: 400 }
      )
    }

    const conversationContext = (conversationHistory || [])
      .slice(-3)
      .map((m: any) => `${m.role === 'user' ? 'U' : 'A'}: ${m.content.substring(0, 100)}`)
      .join(' | ')

    const { text } = await generateText({
      model: groq('mixtral-8x7b-32768'),
      system: `Você é um assistente de IA amigável para EUROTREINO - marca de fitness. 
Responda em PORTUGUÊS, de forma concisa (máx 3 linhas).
Foque em: fitness, treinos, produtos, dietas.
Se precisar suporte humano, ofereça WhatsApp: https://wa.me/5514997823040`,
      messages: [
        {
          role: 'user',
          content: message,
        },
      ],
      temperature: 0.7,
      maxTokens: 300,
    })

    if (!text || typeof text !== 'string') {
      console.error('[v0] Chat API: Invalid response from Groq')
      return Response.json(
        { text: 'Desculpe, recebi uma resposta vazia. Tente novamente.' },
        { status: 200 }
      )
    }

    return Response.json({ text })
  } catch (error) {
    console.error('[v0] Chat API Error:', error)
    
    const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido'
    
    let userMessage = 'Desculpe, tive um problema. Tente novamente em alguns segundos.'
    
    if (errorMessage.includes('429') || errorMessage.includes('rate limit')) {
      userMessage = 'Servidor sobrecarregado. Aguarde um momento.'
    } else if (errorMessage.includes('timeout') || errorMessage.includes('ECONNREFUSED')) {
      userMessage = 'Conexão lenta. Tente novamente.'
    }
    
    return Response.json(
      { 
        text: `${userMessage}\n\n📞 WhatsApp: https://wa.me/5514997823040`
      },
      { status: 200 }
    )
  }
}
