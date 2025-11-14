import { generateText, generateStreamText } from 'ai'

const MODEL = 'groq/mixtral-8x7b-32768' // Free Groq model

export async function generateDiet(userInfo: {
  objective: string
  calories: number
  allergies: string[]
  preferences: string[]
}) {
  const { text } = await generateText({
    model: MODEL,
    prompt: `Crie um plano de dieta personalizado em JSON para:
Objetivo: ${userInfo.objective}
Calorias: ${userInfo.calories}
Alergias: ${userInfo.allergies.join(', ')}
Preferências: ${userInfo.preferences.join(', ')}

Retorne em formato JSON com meals array contendo {name, calories, ingredients, macros}`,
    temperature: 0.7,
    maxTokens: 1500,
  })
  return JSON.parse(text)
}

export async function generateWorkout(userInfo: {
  objective: string
  experience: string
  equipment: string[]
  trainingDays: number
}) {
  const { text } = await generateText({
    model: MODEL,
    prompt: `Crie um plano de treino personalizado em JSON para:
Objetivo: ${userInfo.objective}
Experiência: ${userInfo.experience}
Equipamento: ${userInfo.equipment.join(', ')}
Dias de treino: ${userInfo.trainingDays}

Retorne em formato JSON com days array contendo {day, exercises: [{name, sets, reps, rest}]}`,
    temperature: 0.7,
    maxTokens: 2000,
  })
  return JSON.parse(text)
}

export async function generateChatResponse(prompt: string) {
  const { text } = await generateText({
    model: MODEL,
    prompt: `Você é um assistente de fitness da EUROTREINO. Responda em português: ${prompt}`,
    temperature: 0.7,
    maxTokens: 500,
  })
  return text
}
