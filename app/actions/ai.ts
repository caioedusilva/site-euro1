'use server'

import { generateText } from 'ai'
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

const MODEL = 'xai/grok-beta'

export async function generateWorkout(params: {
  objective: string
  experience: string
  age: number
  weight: number
  gender: string
  days: number
  equipment: string[]
}) {
  try {
    const { text } = await generateText({
      model: MODEL,
      prompt: `Crie um treino personalizado em PORTUGUÊS com as seguintes especificações:
        
Objetivo: ${params.objective}
Nível de Experiência: ${params.experience}
Idade: ${params.age} anos
Peso: ${params.weight}kg
Gênero: ${params.gender}
Dias de treino por semana: ${params.days}
Equipamentos disponíveis: ${params.equipment.join(', ')}

Por favor, gere um treino detalhado em formato JSON com a seguinte estrutura:
{
  "semana_1": [
    {
      "dia": "Segunda",
      "exercicios": [
        {
          "nome": "Nome do Exercício",
          "series": número,
          "repeticoes": "número ou range",
          "descanso": "segundos",
          "tecnica": "descrição da técnica"
        }
      ]
    }
  ],
  "notas": "dicas e conselhos importantes",
  "progressao": "como aumentar a dificuldade"
}

Responda APENAS com o JSON válido, sem markdown ou explicações adicionais.`,
      temperature: 0.7,
      maxTokens: 2000,
    })

    return JSON.parse(text)
  } catch (error) {
    throw new Error('Erro ao gerar treino')
  }
}

export async function generateDiet(params: {
  objective: string
  calories: number
  ingredients: string[]
}) {
  try {
    const { text } = await generateText({
      model: MODEL,
      prompt: `Crie uma dieta personalizada em PORTUGUÊS com as seguintes especificações:
        
Objetivo: ${params.objective}
Calorias diárias: ${params.calories} kcal
Ingredientes disponíveis/preferências: ${params.ingredients.join(', ')}

Por favor, gere uma dieta completa em formato JSON com a seguinte estrutura:
{
  "dia_1": [
    {
      "refeicao": "Café da Manhã",
      "horario": "7:00",
      "alimentos": [
        {
          "alimento": "Nome do alimento",
          "quantidade": "gramas ou unidade",
          "calorias": número,
          "proteina": "gramas",
          "carboidratos": "gramas",
          "gordura": "gramas"
        }
      ],
      "total_calorias": número
    }
  ],
  "total_diario": {
    "calorias": número,
    "proteina": "gramas",
    "carboidratos": "gramas",
    "gordura": "gramas"
  },
  "dicas": "conselhos sobre a dieta",
  "substituicoes": {
    "alimento": ["opção 1", "opção 2"]
  }
}

Responda APENAS com o JSON válido, sem markdown ou explicações adicionais.`,
      temperature: 0.7,
      maxTokens: 2500,
    })

    return JSON.parse(text)
  } catch (error) {
    throw new Error('Erro ao gerar dieta')
  }
}

export async function saveWorkout(
  userId: string,
  title: string,
  objective: string,
  experience: string,
  age: number,
  weight: number,
  gender: string,
  days: number,
  equipment: string[],
  content: Record<string, unknown>
) {
  try {
    const cookieStore = await cookies()
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      {
        cookies: {
          getAll() {
            return cookieStore.getAll()
          },
        },
      }
    )

    const { data, error } = await supabase
      .from('user_workouts')
      .insert({
        user_id: userId,
        title,
        objective,
        experience_level: experience,
        age,
        weight,
        gender,
        training_days: days,
        equipment,
        content,
      })
      .select()
      .single()

    if (error) throw error
    return data
  } catch (error) {
    throw error
  }
}

export async function saveDiet(
  userId: string,
  title: string,
  objective: string,
  calories: number,
  ingredients: string[],
  content: Record<string, unknown>
) {
  try {
    const cookieStore = await cookies()
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      {
        cookies: {
          getAll() {
            return cookieStore.getAll()
          },
        },
      }
    )

    const { data, error } = await supabase
      .from('user_diets')
      .insert({
        user_id: userId,
        title,
        objective,
        calories,
        ingredients,
        content,
      })
      .select()
      .single()

    if (error) throw error
    return data
  } catch (error) {
    throw error
  }
}

export async function getUserWorkouts(userId: string) {
  try {
    const cookieStore = await cookies()
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      {
        cookies: {
          getAll() {
            return cookieStore.getAll()
          },
        },
      }
    )

    const { data, error } = await supabase
      .from('user_workouts')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    if (error) throw error
    return data
  } catch (error) {
    throw error
  }
}

export async function getUserDiets(userId: string) {
  try {
    const cookieStore = await cookies()
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      {
        cookies: {
          getAll() {
            return cookieStore.getAll()
          },
        },
      }
    )

    const { data, error } = await supabase
      .from('user_diets')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    if (error) throw error
    return data
  } catch (error) {
    throw error
  }
}
