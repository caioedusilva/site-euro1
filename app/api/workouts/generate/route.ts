import { generateText } from 'ai';
import { createClient } from '@/lib/supabase/server';

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return Response.json({ error: 'Não autenticado' }, { status: 401 });
    }

    const { objective, experience, age, weight, gender, days, equipment } = await request.json();

    const { text } = await generateText({
      model: 'openai/gpt-4o-mini',
      system: `Você é um personal trainer experiente. Crie um treino estruturado e profissional baseado nos parâmetros fornecidos. 
Responda APENAS em formato JSON com: dias (array), exercícios (por dia com nome, séries, repetições, descanso).
Exemplo: {"dias": [{"dia": 1, "aquecimento": "...", "exercicios": [...]}]}`,
      messages: [
        {
          role: 'user',
          content: `Crie um treino para: Objetivo: ${objective}, Experiência: ${experience}, Idade: ${age}anos, Peso: ${weight}kg, Gênero: ${gender}, ${days}x/semana, Equipamentos: ${equipment.join(', ')}`,
        },
      ],
      temperature: 0.7,
      maxTokens: 2000,
    });

    let parsedWorkout;
    try {
      parsedWorkout = JSON.parse(text);
    } catch {
      parsedWorkout = { raw_response: text };
    }

    return Response.json({ workout: parsedWorkout });
  } catch (error) {
    console.error('[v0] Workout generation error:', error);
    return Response.json(
      { error: 'Erro ao gerar treino' },
      { status: 500 }
    );
  }
}
