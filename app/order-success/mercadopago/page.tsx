'use client'

import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { createOrderFromMercadoPago } from '@/app/actions/mercadopago'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle2, Loader2, XCircle } from 'lucide-react'
import Link from 'next/link'

export default function MercadoPagoSuccessPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading')
  const [orderData, setOrderData] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const processPayment = async () => {
      try {
        const paymentId = searchParams.get('payment_id')
        const preferenceId = searchParams.get('preference_id')
        const paymentStatus = searchParams.get('status')

        console.log('[v0] Mercado Pago callback:', { paymentId, preferenceId, paymentStatus })

        if (!paymentId || !preferenceId) {
          throw new Error('Informações de pagamento não encontradas')
        }

        if (paymentStatus !== 'approved') {
          throw new Error('Pagamento não foi aprovado')
        }

        const order = await createOrderFromMercadoPago(paymentId, preferenceId)
        
        setOrderData(order)
        setStatus('success')
      } catch (err) {
        console.error('[v0] Erro ao processar pagamento:', err)
        setError(err instanceof Error ? err.message : 'Erro ao processar pagamento')
        setStatus('error')
      }
    }

    processPayment()
  }, [searchParams])

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 p-6 md:p-10">
        <div className="max-w-2xl mx-auto">
          {status === 'loading' && (
            <Card className="border-border">
              <CardContent className="p-12 text-center">
                <Loader2 className="w-16 h-16 animate-spin text-neon mx-auto mb-4" />
                <h2 className="text-2xl font-bold mb-2">Processando seu pedido...</h2>
                <p className="text-muted-foreground">
                  Aguarde enquanto confirmamos seu pagamento
                </p>
              </CardContent>
            </Card>
          )}

          {status === 'success' && orderData && (
            <Card className="border-border">
              <CardHeader className="text-center">
                <CheckCircle2 className="w-16 h-16 text-neon mx-auto mb-4" />
                <CardTitle className="text-3xl">Pedido Confirmado!</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-card/50 p-6 rounded-lg border border-border">
                  <div className="grid gap-4">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Número do Pedido</span>
                      <span className="font-semibold">#{orderData.orderId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Código de Rastreio</span>
                      <span className="font-semibold text-neon">{orderData.trackingNumber}</span>
                    </div>
                    <div className="flex justify-between border-t border-border pt-4">
                      <span className="text-muted-foreground">Total Pago</span>
                      <span className="font-bold text-xl text-neon">
                        R$ {orderData.totalPrice.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="text-center space-y-4">
                  <p className="text-muted-foreground">
                    Seu pedido foi confirmado e está sendo preparado para envio.
                    Você receberá atualizações por email.
                  </p>
                  
                  <div className="flex gap-4 justify-center">
                    <Link href="/dashboard">
                      <Button className="bg-neon text-black hover:bg-neon-bright">
                        Ver Meus Pedidos
                      </Button>
                    </Link>
                    <Link href="/shop">
                      <Button variant="outline" className="border-border">
                        Continuar Comprando
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {status === 'error' && (
            <Card className="border-destructive">
              <CardHeader className="text-center">
                <XCircle className="w-16 h-16 text-destructive mx-auto mb-4" />
                <CardTitle className="text-3xl">Erro no Pagamento</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-center text-muted-foreground">
                  {error || 'Ocorreu um erro ao processar seu pagamento.'}
                </p>
                
                <div className="flex gap-4 justify-center">
                  <Link href="/checkout">
                    <Button className="bg-neon text-black hover:bg-neon-bright">
                      Tentar Novamente
                    </Button>
                  </Link>
                  <Link href="/shop">
                    <Button variant="outline" className="border-border">
                      Voltar para Loja
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
