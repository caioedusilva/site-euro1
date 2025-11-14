import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Header from '@/components/header'
import Footer from '@/components/footer'
import HomeButton from '@/components/home-button'
import WorkoutGenerator from '@/components/workout-generator'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Trash2, Lock } from 'lucide-react'
import Link from 'next/link'

export default async function WorkoutsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/?auth_required=treinos')
  }

  const { data: workouts } = await supabase
    .from('user_workouts')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 p-6 md:p-10">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">Meus <span className="text-neon">Treinos com IA</span></h1>
            <p className="text-muted-foreground text-pretty">Crie treinos personalizados usando inteligência artificial</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Generator */}
            <div className="lg:col-span-1">
              <WorkoutGenerator userId={user.id} />
            </div>

            {/* Saved Workouts */}
            <div className="lg:col-span-2">
              <h2 className="text-xl font-bold mb-4">Meus Treinos Salvos</h2>
              <div className="space-y-4">
                {workouts && workouts.length > 0 ? (
                  workouts.map(workout => (
                    <Card key={workout.id} className="border-2 border-border hover:border-neon transition">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="font-semibold text-foreground">{workout.title}</h3>
                            <p className="text-sm text-muted-foreground">
                              {new Date(workout.created_at).toLocaleDateString('pt-BR')}
                            </p>
                          </div>
                          <Button size="sm" variant="destructive">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="flex gap-2 flex-wrap mb-4">
                          <span className="text-xs bg-neon/20 text-neon px-2 py-1 rounded">
                            {workout.objective}
                          </span>
                          <span className="text-xs bg-secondary text-foreground px-2 py-1 rounded">
                            {workout.training_days} dias
                          </span>
                        </div>
                        <Link href={`/workouts/${workout.id}`}>
                          <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                            Ver Treino
                          </Button>
                        </Link>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <Card className="border-2 border-border">
                    <CardContent className="p-6 text-center">
                      <p className="text-muted-foreground">Nenhum treino salvo ainda</p>
                      <p className="text-sm text-muted-foreground mt-1">Crie um novo treino ao lado</p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <HomeButton />
    </div>
  )
}
