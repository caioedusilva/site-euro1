import { generateText } from 'ai';

export async function POST(request: Request) {
  try {
    const { objective, experience, age, weight, gender, days, equipment } = await request.json();

    const { text } = await generateText({
      model: 'openai/gpt-4o-mini',
      system: `Você é um personal trainer experiente. Crie um treino estruturado baseado nos parâmetros fornecidos. 
Responda em português, fornecendo uma rotina com aquecimento, exercícios principais, séries e repetições.
Formato: JSON com dias, exercícios, séries, reps, descanso.`,
      messages: [
        {
          role: 'user',
          content: `Crie um treino para: Objetivo: ${objective}, Experiência: ${experience}, Idade: ${age}, Peso: ${weight}kg, Gênero: ${gender}, Dias: ${days}, Equipamentos: ${equipment.join(', ')}`,
        },
      ],
      temperature: 0.7,
      maxTokens: 2000,
    });

    return Response.json({ text });
  } catch (error) {
    console.error('[v0] Workout generation error:', error);
    return Response.json(
      { error: 'Erro ao gerar treino' },
      { status: 500 }
    );
  }
}
