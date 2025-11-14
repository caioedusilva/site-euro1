import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default async function AdminPoints() {
  const supabase = await createClient()

  const { data: points } = await supabase
    .from('customer_points')
    .select(`
      *,
      user:profiles(email, first_name, last_name)
    `)
    .order('points_balance', { ascending: false })
    .limit(20)

  const totalPointsInSystem = points?.reduce((sum, p) => sum + p.points_balance, 0) || 0

  return (
    <div className="p-6 md:p-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Sistema de Pontos</h1>
        <p className="text-muted-foreground mt-1">Controle e Gestão de Pontos dos Clientes</p>
      </div>

      <Card className="border-primary/20 mb-8">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Pontos em Circulação</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-primary">{totalPointsInSystem.toLocaleString('pt-BR')}</div>
          <p className="text-xs text-muted-foreground mt-2">Equivalente a R$ {(totalPointsInSystem * 0.10).toFixed(2)} em descontos</p>
        </CardContent>
      </Card>

      <h2 className="text-lg font-bold mb-4">Top Clientes por Pontos</h2>
      <div className="space-y-3">
        {points?.map((p, idx) => (
          <Card key={p.id} className="border-primary/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="text-xl font-bold text-muted-foreground">#{idx + 1}</div>
                  <div>
                    <p className="font-semibold">{p.user?.first_name} {p.user?.last_name}</p>
                    <p className="text-sm text-muted-foreground">{p.user?.email}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-primary">{p.points_balance}</p>
                  <p className="text-xs text-muted-foreground">R$ {(p.points_balance * 0.10).toFixed(2)}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
