import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'

export default async function AdminDashboard() {
  const supabase = await createClient()

  const { data: orders } = await supabase
    .from('orders')
    .select('total_price, created_at, status')
    .eq('status', 'completed')

  const { data: products } = await supabase
    .from('products')
    .select('stock')

  const { count: totalCustomers } = await supabase
    .from('profiles')
    .select('*', { count: 'exact', head: true })

  const { count: waitlistCount } = await supabase
    .from('waitlist')
    .select('*', { count: 'exact', head: true })

  const totalRevenue = orders?.reduce((sum, order) => sum + order.total_price, 0) || 0
  const totalOrders = orders?.length || 0
  const totalProducts = products?.length || 0
  const totalStock = products?.reduce((sum, p) => sum + (p.stock || 0), 0) || 0

  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() - i)
    return date.toISOString().split('T')[0]
  }).reverse()

  const chartData = last7Days.map(date => {
    const dayOrders = orders?.filter(o => o.created_at?.startsWith(date)) || []
    return {
      date: new Date(date).toLocaleDateString('pt-BR', { weekday: 'short', month: 'short', day: 'numeric' }),
      revenue: dayOrders.reduce((sum, o) => sum + o.total_price, 0),
      orders: dayOrders.length,
    }
  })

  return (
    <div className="p-6 md:p-10">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">
          Painel <span className="text-neon">Administrativo</span>
        </h1>
        <p className="text-muted-foreground">Bem-vindo! Aqui você gerencia tudo.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="border-2 border-border hover:border-neon transition">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Receita Total</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-neon">R$ {totalRevenue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground mt-1">Vendas concluídas</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-border hover:border-neon transition">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pedidos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-neon">{totalOrders}</div>
            <p className="text-xs text-muted-foreground mt-1">Pedidos completados</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-border hover:border-neon transition">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Produtos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-neon">{totalProducts}</div>
            <p className="text-xs text-muted-foreground mt-1">Total em catálogo</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-border hover:border-neon transition">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Lista de Espera</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-neon">{waitlistCount || 0}</div>
            <p className="text-xs text-muted-foreground mt-1">Inscritos aguardando</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-2 border-border">
          <CardHeader>
            <CardTitle>Vendas nos Últimos 7 Dias</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="date" stroke="#A0A0A0" />
                <YAxis stroke="#A0A0A0" />
                <Tooltip 
                  contentStyle={{ background: '#1A1A1A', border: '1px solid #39FF14', color: '#FFFFFF' }}
                  formatter={(value) => `R$ ${Number(value).toFixed(2)}`}
                />
                <Bar dataKey="revenue" fill="#0A39FF" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-2 border-border">
          <CardHeader>
            <CardTitle>Pedidos nos Últimos 7 Dias</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="date" stroke="#A0A0A0" />
                <YAxis stroke="#A0A0A0" />
                <Tooltip 
                  contentStyle={{ background: '#1A1A1A', border: '1px solid #39FF14', color: '#FFFFFF' }}
                />
                <Line type="monotone" dataKey="orders" stroke="#39FF14" strokeWidth={2} dot={{ fill: '#39FF14' }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
