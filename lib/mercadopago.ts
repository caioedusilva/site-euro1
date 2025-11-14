import { MercadoPagoConfig, Preference } from 'mercadopago'

const accessToken = process.env.MERCADOPAGO_ACCESS_TOKEN

if (!accessToken) {
  console.warn('[v0] MERCADOPAGO_ACCESS_TOKEN não configurado')
}

export const mercadopago = accessToken
  ? new MercadoPagoConfig({ accessToken })
  : null

export const preferenceClient = mercadopago ? new Preference(mercadopago) : null
