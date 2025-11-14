import { generateText } from 'ai';
import { createClient } from '@/lib/supabase/server';

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return Response.json({ error: 'Não autenticado' }, { status: 401 });
    }

    const { objective, calories, ingredients } = await request.json();

    const { text } = await generateText({
      model: 'openai/gpt-4o-mini',
      system: `Você é um nutricionista profissional. Crie um plano de alimentação estruturado baseado nos parâmetros.
Responda APENAS em formato JSON com: refeições (café, lanche1, almoço, lanche2, janta), ingredientes, calorias por refeição.
Exemplo: {"refeicoes": [{"nome": "Café da Manhã", "alimentos": [...], "calorias": ...}]}`,
      messages: [
        {
          role: 'user',
          content: `Crie uma dieta para: Objetivo: ${objective}, Calorias: ${calories}kcal/dia, Ingredientes: ${ingredients.join(', ')}`,
        },
      ],
      temperature: 0.7,
      maxTokens: 2000,
    });

    let parsedDiet;
    try {
      parsedDiet = JSON.parse(text);
    } catch {
      parsedDiet = { raw_response: text };
    }

    return Response.json({ diet: parsedDiet });
  } catch (error) {
    console.error('[v0] Diet generation error:', error);
    return Response.json(
      { error: 'Erro ao gerar dieta' },
      { status: 500 }
    );
  }
}
