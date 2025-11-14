import { generateText } from 'ai'

export async function POST(request: Request) {
  try {
    const { message } = await request.json()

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

    const { text } = await generateText({
      model: 'openai/gpt-4o-mini',
      system: `Você é um assistente de IA amigável para EUROTREINO - marca de fitness. 
Responda em PORTUGUÊS, de forma concisa (máx 2 linhas).
Foque em: fitness, treinos, produtos, dietas.
Se o usuário perguntar sobre:
- Treinos: sugira /workouts (para criar com IA) ou /training-plans (planos prontos)
- Dietas: sugira /diets (criar com IA)
- Problemas: ofereça WhatsApp: https://wa.me/5514997823040`,
      messages: [
        {
          role: 'user',
          content: message,
        },
      ],
      temperature: 0.7,
      maxTokens: 200,
    })

    if (!text || typeof text !== 'string') {
      console.error('[v0] Chat API: Invalid response')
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
    } else if (errorMessage.includes('credit') || errorMessage.includes('not found')) {
      userMessage = 'IA temporariamente indisponível. Contate suporte.'
    }
    
    return Response.json(
      { 
        text: `${userMessage} Para suporte, visite /training-plans ou contate WhatsApp: https://wa.me/5514997823040`
      },
      { status: 200 }
    )
  }
}
