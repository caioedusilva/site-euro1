import { createClient } from '@/lib/supabase/server'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'

export default async function OrderSuccessPage({ 
  params, 
  searchParams 
}: { 
  params: Promise<{ id: string }>
  searchParams: Promise<{ tracking?: string }>
}) {
  const { id } = await params
  const { tracking } = await searchParams
  const supabase = await createClient()

  const { data: order } = await supabase
    .from('orders')
    .select(
      `
      *,
      order_items (
        quantity,
        price,
        products (name)
      )
    `
    )
    .eq('id', id)
    .single()

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 p-6 md:p-10">
        <div className="max-w-4xl mx-auto">
          {/* Success Message */}
          <Card className="border-primary/20 text-center mb-8">
            <CardContent className="p-8">
              <div className="mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 mb-4">
                  <span className="text-3xl text-primary">✓</span>
                </div>
              </div>
              <h1 className="text-4xl font-bold text-foreground mb-2">Pedido Confirmado!</h1>
              <p className="text-muted-foreground mb-6">
                Obrigado por sua compra! Seu pagamento foi processado com sucesso.
              </p>
              <p className="text-primary font-bold text-lg mb-2">Número do Pedido: {id}</p>
              {tracking && (
                <p className="text-muted-foreground text-sm">
                  Código de Rastreamento: <span className="font-mono font-bold text-foreground">{tracking}</span>
                </p>
              )}
            </CardContent>
          </Card>

          {/* Order Details */}
          {order && (
            <>
              <Card className="border-primary/20 mb-8">
                <CardHeader>
                  <CardTitle>Detalhes do Pedido</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Shipping Address */}
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Endereço de Entrega</p>
                    <div className="bg-secondary/50 p-4 rounded-lg">
                      <p className="font-semibold">{order.first_name} {order.last_name}</p>
                      <p>{order.address}</p>
                      <p>{order.city}, {order.state} {order.zip_code}</p>
                      <p className="text-sm text-muted-foreground mt-2">Tel: {order.phone}</p>
                    </div>
                  </div>

                  {/* Items */}
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Itens</p>
                    <div className="space-y-2">
                      {order.order_items?.map((item: any, idx: number) => (
                        <div key={idx} className="flex justify-between text-sm border-b border-primary/10 pb-2">
                          <span>{item.products?.name} x{item.quantity}</span>
                          <span>R$ {(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Total */}
                  <div className="border-t border-primary/20 pt-4">
                    <div className="flex justify-between font-bold text-lg">
                      <span>Total Pago</span>
                      <span className="text-primary">R$ {order.total_price.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Status */}
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Status</p>
                    <div className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                      Pagamento Confirmado
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Next Steps */}
              <Card className="border-primary/20 mb-8">
                <CardHeader>
                  <CardTitle>Próximos Passos</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <p>✓ Seu pedido foi confirmado</p>
                  <p>• Você receberá um email de confirmação em breve</p>
                  <p>• Seu pedido será preparado para envio</p>
                  <p>• Você receberá as informações de rastreamento por email</p>
                </CardContent>
              </Card>
            </>
          )}

          {/* Action Buttons */}
          <div className="space-y-3">
            <Link href="/shop">
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                Continuar Comprando
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="outline" className="w-full">
                Ver Meus Pedidos
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
