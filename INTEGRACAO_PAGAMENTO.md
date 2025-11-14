# Integração de Pagamento - Eurotreino

## 🎯 Status Atual

### ✅ Stripe - CONFIGURADO E FUNCIONANDO

O sistema Eurotreino está integrado com **Stripe** e funcionando corretamente.

#### Credenciais Configuradas:
\`\`\`
✅ STRIPE_PUBLISHABLE_KEY
✅ NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY  
✅ STRIPE_SECRET_KEY
✅ STRIPE_MCP_KEY
\`\`\`

#### Componentes Implementados:
- ✅ `components/stripe-checkout.tsx` - Interface de checkout Stripe
- ✅ `app/actions/stripe.ts` - Server Actions para processamento
- ✅ `app/checkout/page.tsx` - Página de checkout completa
- ✅ Integração com cálculo de frete
- ✅ Criação automática de pedidos
- ✅ Página de confirmação de pedido

#### Como Funciona:
1. Cliente adiciona produtos ao carrinho
2. Vai para `/checkout`
3. Preenche endereço de entrega
4. Sistema calcula frete automaticamente via CEP
5. Cliente escolhe método de envio (PAC ou SEDEX)
6. Sistema mostra: Subtotal + Frete = Total
7. Cliente clica em "Continuar para Pagamento"
8. Interface Stripe aparece (cartão de crédito)
9. Cliente finaliza pagamento
10. Sistema cria pedido no banco de dados
11. Redirecionamento para página de sucesso com número do pedido

## ❌ Mercado Pago - NÃO CONFIGURADO

O Mercado Pago **NÃO está integrado** no momento.

### Para Adicionar Mercado Pago:

Se você deseja adicionar o Mercado Pago como opção adicional de pagamento, siga estes passos:

#### 1. Obter Credenciais do Mercado Pago

Acesse: https://www.mercadopago.com.br/developers

Obtenha:
- **Public Key**: `APP_USR-xxxxxxxx-xxxxxxxx` (usado no frontend)
- **Access Token**: `APP_USR-xxxxxxxx-xxxxxxxx` (usado no backend)

#### 2. Adicionar Variáveis de Ambiente

No Vercel ou arquivo `.env.local`:

\`\`\`bash
# Mercado Pago
NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY=APP_USR-xxxxxxxx
MERCADOPAGO_ACCESS_TOKEN=APP_USR-xxxxxxxx
\`\`\`

#### 3. Instalar SDK do Mercado Pago

\`\`\`bash
npm install mercadopago
\`\`\`

#### 4. Criar Componente de Checkout

Criar arquivo: `components/mercadopago-checkout.tsx`

\`\`\`typescript
'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'

interface MercadoPagoCheckoutProps {
  cartItems: Array<{ id: string; quantity: number }>
  userId: string
  totalAmount: number
  onSuccess: (preferenceId: string) => void
}

export default function MercadoPagoCheckout({
  cartItems,
  userId,
  totalAmount,
  onSuccess
}: MercadoPagoCheckoutProps) {
  const [loading, setLoading] = useState(false)

  const handleCheckout = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/mercadopago/create-preference', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cartItems, userId, totalAmount })
      })

      const { preferenceId, initPoint } = await response.json()
      
      // Redirecionar para página de pagamento do Mercado Pago
      window.location.href = initPoint
    } catch (error) {
      console.error('Erro ao criar preferência:', error)
      setLoading(false)
    }
  }

  return (
    <Button
      onClick={handleCheckout}
      disabled={loading}
      className="w-full bg-blue-500 hover:bg-blue-600"
    >
      {loading ? 'Processando...' : 'Pagar com Mercado Pago'}
    </Button>
  )
}
\`\`\`

#### 5. Criar API Route

Criar arquivo: `app/api/mercadopago/create-preference/route.ts`

\`\`\`typescript
import { NextRequest, NextResponse } from 'next/server'
import mercadopago from 'mercadopago'

mercadopago.configure({
  access_token: process.env.MERCADOPAGO_ACCESS_TOKEN!
})

export async function POST(request: NextRequest) {
  try {
    const { cartItems, userId, totalAmount } = await request.json()

    const preference = {
      items: cartItems.map((item: any) => ({
        title: item.name,
        quantity: item.quantity,
        unit_price: item.price,
        currency_id: 'BRL'
      })),
      back_urls: {
        success: `${process.env.NEXT_PUBLIC_URL}/order-success`,
        failure: `${process.env.NEXT_PUBLIC_URL}/checkout`,
        pending: `${process.env.NEXT_PUBLIC_URL}/checkout`
      },
      auto_return: 'approved',
      external_reference: userId
    }

    const response = await mercadopago.preferences.create(preference)

    return NextResponse.json({
      preferenceId: response.body.id,
      initPoint: response.body.init_point
    })
  } catch (error) {
    console.error('Erro ao criar preferência:', error)
    return NextResponse.json(
      { error: 'Erro ao criar preferência de pagamento' },
      { status: 500 }
    )
  }
}
\`\`\`

#### 6. Atualizar Página de Checkout

Em `app/checkout/page.tsx`, adicione opção para escolher método de pagamento:

\`\`\`typescript
// Adicionar estado
const [paymentMethod, setPaymentMethod] = useState<'stripe' | 'mercadopago'>('stripe')

// No formulário de pagamento
<div className="mb-4">
  <Label>Método de Pagamento</Label>
  <div className="flex gap-4">
    <button
      type="button"
      onClick={() => setPaymentMethod('stripe')}
      className={paymentMethod === 'stripe' ? 'border-neon' : ''}
    >
      Cartão de Crédito (Stripe)
    </button>
    <button
      type="button"
      onClick={() => setPaymentMethod('mercadopago')}
      className={paymentMethod === 'mercadopago' ? 'border-neon' : ''}
    >
      Mercado Pago
    </button>
  </div>
</div>

{/* Renderizar componente baseado na escolha */}
{paymentMethod === 'stripe' ? (
  <StripeCheckout {...props} />
) : (
  <MercadoPagoCheckout {...props} />
)}
\`\`\`

## 💡 Recomendação

**Mantenha apenas o Stripe** se:
- Você já tem conta Stripe configurada
- Seus clientes aceitam pagamento com cartão
- Quer simplicidade

**Adicione Mercado Pago** se:
- Quer oferecer mais opções (Pix, boleto, parcelamento)
- Seu público prefere Mercado Pago
- Quer aumentar taxa de conversão

## 🔧 Suporte

Para dúvidas sobre integração:
- Stripe: https://stripe.com/docs
- Mercado Pago: https://www.mercadopago.com.br/developers
