import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Header from '@/components/header'
import Footer from '@/components/footer'
import HomeButton from '@/components/home-button'
import DietGenerator from '@/components/diet-generator'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Trash2 } from 'lucide-react'
import Link from 'next/link'

export default async function DietsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/?auth_required=dietas')
  }

  const { data: diets } = await supabase
    .from('user_diets')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 p-6 md:p-10">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">Minhas <span className="text-neon">Dietas com IA</span></h1>
            <p className="text-muted-foreground text-pretty">Crie dietas personalizadas usando inteligência artificial</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Generator */}
            <div className="lg:col-span-1">
              <DietGenerator userId={user.id} />
            </div>

            {/* Saved Diets */}
            <div className="lg:col-span-2">
              <h2 className="text-xl font-bold mb-4">Minhas Dietas Salvas</h2>
              <div className="space-y-4">
                {diets && diets.length > 0 ? (
                  diets.map(diet => (
                    <Card key={diet.id} className="border-2 border-border hover:border-neon transition">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="font-semibold text-foreground">{diet.title}</h3>
                            <p className="text-sm text-muted-foreground">
                              {new Date(diet.created_at).toLocaleDateString('pt-BR')}
                            </p>
                          </div>
                          <Button size="sm" variant="destructive">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="flex gap-2 flex-wrap mb-4">
                          <span className="text-xs bg-neon/20 text-neon px-2 py-1 rounded">
                            {diet.objective}
                          </span>
                          <span className="text-xs bg-secondary text-foreground px-2 py-1 rounded">
                            {diet.calories} kcal
                          </span>
                        </div>
                        <Link href={`/diets/${diet.id}`}>
                          <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                            Ver Dieta
                          </Button>
                        </Link>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <Card className="border-2 border-border">
                    <CardContent className="p-6 text-center">
                      <p className="text-muted-foreground">Nenhuma dieta salva ainda</p>
                      <p className="text-sm text-muted-foreground mt-1">Crie uma nova dieta ao lado</p>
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
