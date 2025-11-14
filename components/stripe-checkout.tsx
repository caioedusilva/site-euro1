'use client'

import { useCallback, useState, useEffect } from 'react'
import {
  EmbeddedCheckout,
  EmbeddedCheckoutProvider,
} from '@stripe/react-stripe-js'
import { loadStripe } from '@stripe/stripe-js'
import { createCheckoutSession } from '@/app/actions/stripe'

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

interface StripeCheckoutProps {
  cartItems: Array<{ id: string; quantity: number }>
  userId: string
  onSuccess?: (sessionId: string) => void
}

export default function StripeCheckout({ cartItems, userId, onSuccess }: StripeCheckoutProps) {
  const [error, setError] = useState<string | null>(null)
  const [clientSecret, setClientSecret] = useState<string | null>(null)

  const fetchClientSecret = useCallback(async () => {
    try {
      console.log('[v0] Iniciando criação de sessão Stripe...')
      const response = await createCheckoutSession(cartItems, userId)
      console.log('[v0] Sessão criada com sucesso:', response.sessionId)
      
      setClientSecret(response.clientSecret)
      setError(null)
      
      if (onSuccess && response.sessionId) {
        onSuccess(response.sessionId)
      }
      
      return response.clientSecret
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao carregar checkout'
      setError(message)
      console.error('[v0] Checkout Error:', err)
      throw err
    }
  }, [cartItems, userId, onSuccess])

  useEffect(() => {
    if (!clientSecret && !error) {
      fetchClientSecret()
    }
  }, []) // Executar apenas na montagem

  if (error) {
    return (
      <div className="p-6 bg-destructive/10 text-destructive rounded-lg border border-destructive/20">
        <p className="font-semibold mb-2">Erro ao carregar o checkout</p>
        <p className="text-sm">{error}</p>
        <button
          onClick={() => {
            setError(null)
            setClientSecret(null)
            fetchClientSecret()
          }}
          className="mt-4 px-4 py-2 bg-neon text-black rounded hover:bg-neon-bright transition"
        >
          Tentar Novamente
        </button>
      </div>
    )
  }

  if (!clientSecret) {
    return (
      <div className="flex items-center justify-center p-12">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-neon mb-4"></div>
          <p className="text-muted-foreground">Carregando checkout seguro...</p>
        </div>
      </div>
    )
  }

  return (
    <div id="checkout" className="w-full">
      <EmbeddedCheckoutProvider 
        stripe={stripePromise} 
        options={{ 
          clientSecret,
          onComplete: () => {
            console.log('[v0] Checkout completado!')
          }
        }}
      >
        <EmbeddedCheckout />
      </EmbeddedCheckoutProvider>
    </div>
  )
}
