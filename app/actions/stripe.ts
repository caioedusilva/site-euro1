'use server'

import { stripe } from '@/lib/stripe'
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export async function createCheckoutSession(
  cartItems: Array<{ id: string; quantity: number }>,
  userId: string
) {
  try {
    console.log('[v0] Criando sessão Stripe para userId:', userId)
    console.log('[v0] Items do carrinho:', cartItems)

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

    const productIds = cartItems.map(item => item.id)
    const { data: products, error } = await supabase
      .from('products')
      .select('id, name, description, price')
      .in('id', productIds)

    if (error) {
      console.error('[v0] Erro ao buscar produtos:', error)
      throw new Error('Erro ao buscar produtos do banco')
    }

    console.log('[v0] Produtos encontrados:', products?.length)

    const lineItems = cartItems.map(item => {
      const product = products?.find(p => p.id === item.id)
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
          unit_amount: Math.round(product.price * 100), // Converter para centavos
        },
        quantity: item.quantity,
      }
    })

    console.log('[v0] Line items criados:', lineItems.length)

    const session = await stripe.checkout.sessions.create({
      ui_mode: 'embedded',
      redirect_on_completion: 'never',
      line_items: lineItems,
      mode: 'payment',
      locale: 'pt',
      metadata: {
        userId,
      },
    })

    console.log('[v0] Sessão Stripe criada:', session.id)

    return {
      clientSecret: session.client_secret,
      sessionId: session.id,
    }
  } catch (error) {
    console.error('[v0] Stripe Error:', error)
    throw error
  }
}

export async function verifyCheckoutSession(sessionId: string) {
  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId)
    
    return {
      status: session.payment_status,
      complete: session.payment_status === 'paid',
      amount: (session.amount_total || 0) / 100,
      customerEmail: session.customer_email,
    }
  } catch (error) {
    console.error('[v0] Status Check Error:', error)
    throw error
  }
}

export async function createOrderFromCheckout(
  sessionId: string,
  shippingData: {
    firstName: string
    lastName: string
    email: string
    phone: string
    address: string
    number?: string
    complement?: string
    city: string
    state: string
    zipCode: string
    cpf?: string  // Add optional CPF field
  },
  cartItems: Array<{ id: string; quantity: number }>
) {
  try {
    const checkoutSession = await stripe.checkout.sessions.retrieve(sessionId)
    
    if (checkoutSession.payment_status !== 'paid') {
      throw new Error('Pagamento não foi confirmado')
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

    const userId = checkoutSession.metadata?.userId
    if (!userId) {
      throw new Error('User ID não encontrado')
    }

    const { error: profileError } = await supabase
      .from('profiles')
      .update({
        first_name: shippingData.firstName,
        last_name: shippingData.lastName,
        phone: shippingData.phone,
        email: shippingData.email,
        shipping_address_full: shippingData.address,
        shipping_number: shippingData.number || '',
        shipping_complement: shippingData.complement || '',
        shipping_city: shippingData.city,
        shipping_state: shippingData.state,
        shipping_zip_code: shippingData.zipCode,
        cpf: shippingData.cpf || null,
        updated_at: new Date().toISOString(),
      })
      .eq('id', userId)

    if (profileError) {
      console.warn('[v0] Failed to update profile:', profileError)
    }

    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        user_id: userId,
        total_price: (checkoutSession.amount_total || 0) / 100,
        status: 'completed',
        stripe_session_id: sessionId,
        first_name: shippingData.firstName,
        last_name: shippingData.lastName,
        email: shippingData.email,
        phone: shippingData.phone,
        address: shippingData.address,
        number: shippingData.number || '',
        complement: shippingData.complement || '',
        city: shippingData.city,
        state: shippingData.state,
        zip_code: shippingData.zipCode,
        payment_method: 'stripe',
        paid_at: new Date().toISOString(),
        tracking_number: `ET-${Date.now()}`,
      })
      .select()
      .single()

    if (orderError) throw orderError

    const orderItems = cartItems.map(item => {
      const product = PRODUCTS.find(p => p.id === item.id)
      return {
        order_id: order.id,
        product_id: item.id,
        quantity: item.quantity,
        price: (product?.priceInCents || 0) / 100,
      }
    })

    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(orderItems)

    if (itemsError) throw itemsError

    return {
      orderId: order.id,
      totalPrice: order.total_price,
      trackingNumber: order.tracking_number,
    }
  } catch (error) {
    console.error('[v0] Order Creation Error:', error)
    throw error
  }
}
