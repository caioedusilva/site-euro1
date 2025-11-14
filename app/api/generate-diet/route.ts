import { generateText } from 'ai';

export async function POST(request: Request) {
  try {
    const { objective, calories, ingredients } = await request.json();

    const { text } = await generateText({
      model: 'openai/gpt-4o-mini',
      system: `Você é um nutricionista especializado. Crie um plano de alimentação estruturado e balanceado.
Responda em português com refeições (café, lanches, almoço, janta), ingredientes e calorias aproximadas.
Formato: JSON com refeições, ingredientes, calorias por refeição, macronutrientes.`,
      messages: [
        {
          role: 'user',
          content: `Crie uma dieta para: Objetivo: ${objective}, Calorias: ${calories}kcal/dia, Ingredientes: ${ingredients.join(', ')}`,
        },
      ],
      temperature: 0.7,
      maxTokens: 2000,
    });

    return Response.json({ text });
  } catch (error) {
    console.error('[v0] Diet generation error:', error);
    return Response.json(
      { error: 'Erro ao gerar dieta' },
      { status: 500 }
    );
  }
}
