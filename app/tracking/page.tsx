import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'

export default async function TrackingPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // Fetch user's orders with tracking info
  let orders = []
  if (user) {
    const { data } = await supabase
      .from('orders')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
    orders = data || []
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 p-6 md:p-10">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">Rastrear Pedido</h1>
            <p className="text-muted-foreground">
              Acompanhe o status do seu pedido em tempo real
            </p>
          </div>

          {!user ? (
            <Card className="border-primary/20">
              <CardContent className="p-8 text-center">
                <p className="text-muted-foreground mb-6">
                  Faça login para visualizar seus pedidos
                </p>
                <a href="/auth/login">
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                    Fazer Login
                  </Button>
                </a>
              </CardContent>
            </Card>
          ) : orders.length > 0 ? (
            <div className="space-y-6">
              {orders.map(order => (
                <Card key={order.id} className="border-primary/20">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle>Pedido #{order.id.slice(0, 8).toUpperCase()}</CardTitle>
                        <p className="text-sm text-muted-foreground mt-1">
                          {new Date(order.created_at).toLocaleDateString('pt-BR')}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-primary">R$ {order.total_price?.toFixed(2)}</p>
                        <p className="text-sm text-muted-foreground capitalize">{order.status}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Endereço de Entrega</p>
                        <p className="font-semibold text-foreground">
                          {order.first_name} {order.last_name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {order.address}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {order.city}, {order.state} {order.zip_code}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Código de Rastreamento</p>
                        {order.tracking_number ? (
                          <>
                            <p className="font-mono font-bold text-primary">
                              {order.tracking_number}
                            </p>
                            <p className="text-xs text-muted-foreground mt-2">
                              <a href={`https://www.correios.com.br/rastreamento`} target="_blank" rel="noopener noreferrer" className="hover:text-neon transition">
                                Rastreie em Correios ou Melhor Envio
                              </a>
                            </p>
                          </>
                        ) : (
                          <p className="text-sm text-muted-foreground">
                            Código será gerado após confirmação
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Timeline */}
                    <div className="border-t border-primary/20 pt-4">
                      <p className="text-sm font-bold text-foreground mb-3">Status da Entrega</p>
                      <div className="space-y-3">
                        {order.status === 'completed' && (
                          <div className="flex gap-3">
                            <div className="w-3 h-3 rounded-full bg-green-500 mt-1.5 flex-shrink-0"></div>
                            <div>
                              <p className="text-sm font-semibold text-foreground">Pagamento Confirmado</p>
                              <p className="text-xs text-muted-foreground">
                                {new Date(order.paid_at || order.created_at).toLocaleDateString('pt-BR')}
                              </p>
                            </div>
                          </div>
                        )}
                        <div className="flex gap-3">
                          <div className={`w-3 h-3 rounded-full mt-1.5 flex-shrink-0 ${
                            order.status === 'shipped' ? 'bg-blue-500' : 'bg-gray-500'
                          }`}></div>
                          <div>
                            <p className="text-sm font-semibold text-foreground">
                              {order.status === 'shipped' ? 'Em Trânsito' : 'Preparando Envio'}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              Seu pedido está sendo preparado
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-3">
                          <div className={`w-3 h-3 rounded-full mt-1.5 flex-shrink-0 ${
                            order.status === 'delivered' ? 'bg-green-500' : 'bg-gray-500'
                          }`}></div>
                          <div>
                            <p className="text-sm font-semibold text-foreground">Entregue</p>
                            <p className="text-xs text-muted-foreground">
                              Aguardando entrega
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="border-primary/20">
              <CardContent className="p-8 text-center">
                <p className="text-muted-foreground mb-6">
                  Você ainda não tem pedidos
                </p>
                <a href="/shop">
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                    Fazer Compra
                  </Button>
                </a>
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
