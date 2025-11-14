'use client'

import { useState } from 'react'
import { createMercadoPagoPreference } from '@/app/actions/mercadopago'
import { Button } from '@/components/ui/button'
import { Loader2 } from 'lucide-react'

interface MercadoPagoCheckoutProps {
  cartItems: Array<{ id: string; quantity: number }>
  userId: string
  shippingData: {
    firstName: string
    lastName: string
    email: string
    phone: string
    address: string
    city: string
    state: string
    zipCode: string
  }
  shippingCost: number
}

export default function MercadoPagoCheckout({
  cartItems,
  userId,
  shippingData,
  shippingCost,
}: MercadoPagoCheckoutProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handlePayment = async () => {
    try {
      setLoading(true)
      setError(null)

      console.log('[v0] Iniciando pagamento Mercado Pago...')

      const response = await createMercadoPagoPreference(
        cartItems,
        userId,
        shippingData,
        shippingCost
      )

      console.log('[v0] Preferência criada:', response.preferenceId)

      // Redirecionar para checkout do Mercado Pago
      // Em produção, usar init_point. Em desenvolvimento/teste, usar sandbox_init_point
      const checkoutUrl = process.env.NODE_ENV === 'production'
        ? response.initPoint
        : response.sandboxInitPoint || response.initPoint

      if (checkoutUrl) {
        window.location.href = checkoutUrl
      } else {
        throw new Error('URL de checkout não disponível')
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao processar pagamento'
      setError(message)
      console.error('[v0] Mercado Pago Error:', err)
      setLoading(false)
    }
  }

  if (error) {
    return (
      <div className="p-6 bg-destructive/10 text-destructive rounded-lg border border-destructive/20">
        <p className="font-semibold mb-2">Erro ao processar pagamento</p>
        <p className="text-sm mb-4">{error}</p>
        <Button
          onClick={() => {
            setError(null)
            handlePayment()
          }}
          className="bg-neon text-black hover:bg-neon-bright"
        >
          Tentar Novamente
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="p-6 bg-card border border-border rounded-lg">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-[#00B1EA] rounded flex items-center justify-center">
            <span className="text-white font-bold text-xl">MP</span>
          </div>
          <div>
            <h3 className="font-semibold">Mercado Pago</h3>
            <p className="text-sm text-muted-foreground">
              Pague com cartão, Pix ou boleto
            </p>
          </div>
        </div>

        <div className="space-y-2 text-sm text-muted-foreground mb-4">
          <p>✓ Pagamento seguro e criptografado</p>
          <p>✓ Aceita todas as principais bandeiras</p>
          <p>✓ Pix aprovado na hora</p>
          <p>✓ Parcele em até 12x sem juros</p>
        </div>

        <Button
          onClick={handlePayment}
          disabled={loading}
          className="w-full bg-[#00B1EA] text-white hover:bg-[#009DD1]"
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Redirecionando para Mercado Pago...
            </>
          ) : (
            'Pagar com Mercado Pago'
          )}
        </Button>
      </div>

      <p className="text-xs text-muted-foreground text-center">
        Você será redirecionado para o ambiente seguro do Mercado Pago
      </p>
    </div>
  )
}
