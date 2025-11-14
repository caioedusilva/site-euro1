import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Header from '@/components/header'
import Footer from '@/components/footer'
import HomeButton from '@/components/home-button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Zap, Target, Calendar, Users } from 'lucide-react'
import Link from 'next/link'

interface TrainingPlan {
  id: string
  name: string
  description: string
  duration: string
  difficulty: string
  focus: string
  price?: number
}

const TRAINING_PLANS: TrainingPlan[] = [
  {
    id: 'beginner-fullbody',
    name: 'Iniciante - Full Body',
    description: 'Treino completo para iniciantes, focando em movimentos básicos e ganho de força',
    duration: '4 semanas',
    difficulty: 'Iniciante',
    focus: 'Força geral',
  },
  {
    id: 'intermediate-hypertrophy',
    name: 'Intermediário - Hipertrofia',
    description: 'Programa focado em ganho muscular com volume e intensidade moderada',
    duration: '8 semanas',
    difficulty: 'Intermediário',
    focus: 'Ganho muscular',
  },
  {
    id: 'advanced-strength',
    name: 'Avançado - Força Máxima',
    description: 'Treino intenso para desenvolver força pura com movimentos compound',
    duration: '12 semanas',
    difficulty: 'Avançado',
    focus: 'Força extrema',
  },
  {
    id: 'fat-loss',
    name: 'Perda de Gordura',
    description: 'Combinação de treino de força e cardio para queimar gordura mantendo músculos',
    duration: '6 semanas',
    difficulty: 'Intermediário',
    focus: 'Definição',
  },
  {
    id: 'endurance',
    name: 'Resistência e Cardio',
    description: 'Programa para melhorar resistência cardiovascular e capacidade aeróbica',
    duration: '6 semanas',
    difficulty: 'Intermediário',
    focus: 'Resistência',
  },
  {
    id: 'crossfit-style',
    name: 'CrossFit Style',
    description: 'Treino funcional de alta intensidade combinando força, potência e resistência',
    duration: '8 semanas',
    difficulty: 'Avançado',
    focus: 'Fitness funcional',
  },
]

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case 'Iniciante':
      return 'bg-green-500/20 text-green-700 border-green-300'
    case 'Intermediário':
      return 'bg-yellow-500/20 text-yellow-700 border-yellow-300'
    case 'Avançado':
      return 'bg-red-500/20 text-red-700 border-red-300'
    default:
      return 'bg-gray-500/20 text-gray-700 border-gray-300'
  }
}

export default async function TrainingPlansPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/?auth_required=training-plans')
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 p-6 md:p-10">
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <div className="mb-12 text-center">
            <h1 className="text-5xl font-bold text-foreground mb-4">
              Planos de Treino <span className="text-neon">Personalizados</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-6">
              Escolha um plano pronto ou crie seu treino com IA
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="/workouts">
                <Button className="bg-neon text-black hover:bg-neon/90 text-lg h-12 px-8">
                  <Zap className="mr-2 h-5 w-5" />
                  Gerar Treino com IA
                </Button>
              </Link>
              <Link href="/diets">
                <Button variant="outline" className="text-lg h-12 px-8 border-neon text-neon hover:bg-neon/10">
                  Ver Dietas
                </Button>
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="border-border">
              <CardContent className="p-6 text-center">
                <Zap className="h-8 w-8 text-neon mx-auto mb-2" />
                <p className="text-3xl font-bold text-foreground">6</p>
                <p className="text-muted-foreground">Planos Diferentes</p>
              </CardContent>
            </Card>
            <Card className="border-border">
              <CardContent className="p-6 text-center">
                <Target className="h-8 w-8 text-neon mx-auto mb-2" />
                <p className="text-3xl font-bold text-foreground">3</p>
                <p className="text-muted-foreground">Níveis de Dificuldade</p>
              </CardContent>
            </Card>
            <Card className="border-border">
              <CardContent className="p-6 text-center">
                <Calendar className="h-8 w-8 text-neon mx-auto mb-2" />
                <p className="text-3xl font-bold text-foreground">4-12</p>
                <p className="text-muted-foreground">Semanas de Duração</p>
              </CardContent>
            </Card>
          </div>

          {/* Training Plans Grid */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-8">Escolha Seu Plano</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {TRAINING_PLANS.map(plan => (
                <Card key={plan.id} className="border-2 border-border hover:border-neon transition cursor-pointer">
                  <CardHeader>
                    <CardTitle className="text-lg">{plan.name}</CardTitle>
                    <div className={`inline-block text-xs font-semibold px-3 py-1 rounded-full border mt-2 w-fit ${getDifficultyColor(plan.difficulty)}`}>
                      {plan.difficulty}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground text-sm">{plan.description}</p>
                    
                    <div className="space-y-2 border-t border-border pt-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Duração:</span>
                        <span className="font-semibold flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-neon" />
                          {plan.duration}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Foco:</span>
                        <span className="font-semibold flex items-center gap-2">
                          <Target className="h-4 w-4 text-neon" />
                          {plan.focus}
                        </span>
                      </div>
                    </div>

                    <Link href="/workouts" className="w-full">
                      <Button className="w-full bg-neon text-black hover:bg-neon/90 mt-4">
                        Escolher Plano
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <Card className="border-2 border-neon bg-gradient-to-r from-neon/10 to-transparent">
            <CardContent className="p-8">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">Quer um Plano Customizado?</h3>
                  <p className="text-muted-foreground">Use nossa IA para criar um treino 100% personalizado para seus objetivos</p>
                </div>
                <Link href="/workouts">
                  <Button className="bg-neon text-black hover:bg-neon/90 text-lg h-12 px-8 whitespace-nowrap">
                    Criar Treino
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
      <HomeButton />
    </div>
  )
}
