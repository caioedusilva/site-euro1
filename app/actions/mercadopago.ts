'use server'

import { preferenceClient } from '@/lib/mercadopago'
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export async function createMercadoPagoPreference(
  cartItems: Array<{ id: string; quantity: number }>,
  userId: string,
  shippingData: {
    firstName: string
    lastName: string
    email: string
    phone: string
    address: string
    city: string
    state: string
    zipCode: string
  },
  shippingCost: number
) {
  try {
    console.log('[v0] Criando preferência Mercado Pago para userId:', userId)

    if (!preferenceClient) {
      throw new Error('Mercado Pago não está configurado. Adicione MERCADOPAGO_ACCESS_TOKEN nas variáveis de ambiente.')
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

    const productIds = cartItems.map(item => item.id)
    const { data: products, error } = await supabase
      .from('products')
      .select('id, name, description, price')
      .in('id', productIds)

    if (error) {
      console.error('[v0] Erro ao buscar produtos:', error)
      throw new Error('Erro ao buscar produtos do banco')
    }

    const items = cartItems.map(item => {
      const product = products?.find(p => p.id === item.id)
      if (!product) {
        throw new Error(`Produto com id "${item.id}" não encontrado`)
      }
      return {
        id: product.id,
        title: product.name,
        description: product.description || '',
        quantity: item.quantity,
        unit_price: product.price,
        currency_id: 'BRL',
      }
    })

    if (shippingCost > 0) {
      items.push({
        id: 'shipping',
        title: 'Frete',
        description: 'Custo de envio',
        quantity: 1,
        unit_price: shippingCost,
        currency_id: 'BRL',
      })
    }

    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

    const preference = await preferenceClient.create({
      body: {
        items,
        payer: {
          name: shippingData.firstName,
          surname: shippingData.lastName,
          email: shippingData.email,
          phone: {
            number: shippingData.phone.replace(/\D/g, ''),
          },
          address: {
            street_name: shippingData.address,
            city: shippingData.city,
            federal_unit: shippingData.state,
            zip_code: shippingData.zipCode.replace(/\D/g, ''),
          },
        },
        back_urls: {
          success: `${baseUrl}/order-success/mercadopago`,
          failure: `${baseUrl}/checkout`,
          pending: `${baseUrl}/checkout`,
        },
        auto_return: 'approved',
        statement_descriptor: 'EUROTREINO',
        metadata: {
          user_id: userId,
          shipping_data: JSON.stringify(shippingData),
          cart_items: JSON.stringify(cartItems),
        },
      },
    })

    console.log('[v0] Preferência Mercado Pago criada:', preference.id)

    return {
      preferenceId: preference.id,
      initPoint: preference.init_point,
      sandboxInitPoint: preference.sandbox_init_point,
    }
  } catch (error) {
    console.error('[v0] Mercado Pago Error:', error)
    throw error
  }
}

export async function verifyMercadoPagoPayment(paymentId: string) {
  try {
    // Buscar informações do pagamento via API do Mercado Pago
    const response = await fetch(
      `https://api.mercadopago.com/v1/payments/${paymentId}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.MERCADOPAGO_ACCESS_TOKEN}`,
        },
      }
    )

    if (!response.ok) {
      throw new Error('Erro ao verificar pagamento')
    }

    const payment = await response.json()

    return {
      status: payment.status,
      approved: payment.status === 'approved',
      amount: payment.transaction_amount,
      email: payment.payer?.email,
    }
  } catch (error) {
    console.error('[v0] Payment Verification Error:', error)
    throw error
  }
}

export async function createOrderFromMercadoPago(
  paymentId: string,
  preferenceId: string
) {
  try {
    const payment = await verifyMercadoPagoPayment(paymentId)

    if (!payment.approved) {
      throw new Error('Pagamento não foi aprovado')
    }

    const preferenceResponse = await fetch(
      `https://api.mercadopago.com/checkout/preferences/${preferenceId}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.MERCADOPAGO_ACCESS_TOKEN}`,
        },
      }
    )

    if (!preferenceResponse.ok) {
      throw new Error('Erro ao buscar preferência')
    }

    const preference = await preferenceResponse.json()
    const metadata = preference.metadata || {}
    const userId = metadata.user_id
    const shippingData = JSON.parse(metadata.shipping_data || '{}')
    const cartItems = JSON.parse(metadata.cart_items || '[]')

    if (!userId) {
      throw new Error('User ID não encontrado')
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
        total_price: payment.amount,
        status: 'completed',
        mercadopago_payment_id: paymentId,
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
        payment_method: 'mercadopago',
        paid_at: new Date().toISOString(),
        tracking_number: `ET-${Date.now()}`,
      })
      .select()
      .single()

    if (orderError) throw orderError

    // Buscar produtos para pegar preços
    const productIds = cartItems.map((item: any) => item.id)
    const { data: products } = await supabase
      .from('products')
      .select('id, price')
      .in('id', productIds)

    const orderItems = cartItems.map((item: any) => {
      const product = products?.find(p => p.id === item.id)
      return {
        order_id: order.id,
        product_id: item.id,
        quantity: item.quantity,
        price: product?.price || 0,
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
