'use server'

import { headers } from 'next/headers'
import { stripe } from '@/lib/stripe'
import { getProductById, PRODUCTS } from '@/lib/products'
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export async function createCheckoutSession(
  cartItems: Array<{ id: string; quantity: number }>
) {
  try {
    const lineItems = cartItems.map(item => {
      const product = getProductById(item.id)
      if (!product) {
        throw new Error(`Produto com id "${item.id}" não encontrado`)
      }
      return {
        price_data: {
          currency: 'brl',
          product_data: {
            name: product.name,
            description: product.description,
          },
          unit_amount: product.priceInCents,
        },
        quantity: item.quantity,
      }
    })

    const session = await stripe.checkout.sessions.create({
      ui_mode: 'embedded',
      redirect_on_completion: 'never',
      line_items: lineItems,
      mode: 'payment',
      locale: 'pt',
    })

    return {
      clientSecret: session.client_secret,
    }
  } catch (error) {
    console.error('[Stripe Error]', error)
    throw error
  }
}

export async function createOrderAfterPayment(
  sessionId: string,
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
) {
  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId)
    
    if (!session) {
      throw new Error('Sessão de checkout não encontrada')
    }

    const cookieStore = await cookies()
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      {
        cookies: {
          getAll() {
            return cookieStore.getAll()
          },
        },
      }
    )

    const { data: { user } } = await supabase.auth.admin.getUserById(session.metadata?.userId || '')
    
    if (!user) {
      throw new Error('Usuário não encontrado')
    }

    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        user_id: user.id,
        total_price: (session.amount_total || 0) / 100,
        status: 'completed',
        stripe_session_id: sessionId,
        first_name: shippingData.firstName,
        last_name: shippingData.lastName,
        email: shippingData.email,
        phone: shippingData.phone,
        address: shippingData.address,
        city: shippingData.city,
        state: shippingData.state,
        zip_code: shippingData.zipCode,
      })
      .select()
      .single()

    if (orderError) throw orderError

    return {
      orderId: order.id,
      totalPrice: order.total_price,
      status: order.status,
    }
  } catch (error) {
    console.error('[Order Creation Error]', error)
    throw error
  }
}

export async function checkCheckoutStatus(sessionId: string) {
  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId)
    return {
      status: session.payment_status,
      complete: session.payment_status === 'paid',
    }
  } catch (error) {
    console.error('[Status Check Error]', error)
    throw error
  }
}
