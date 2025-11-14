'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { useCartStore } from '@/lib/store/cart-store'
import { verifyCheckoutSession, createOrderFromCheckout } from '@/app/actions/stripe'
import StripeCheckout from '@/components/stripe-checkout'
import MercadoPagoCheckout from '@/components/mercadopago-checkout'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import Link from 'next/link'
import { Loader2, Package, CreditCard } from 'lucide-react'

interface ShippingForm {
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
  number: string
  complement: string
  city: string
  state: string
  zipCode: string
  cpf: string  // Add CPF field
}

interface ShippingOption {
  service: 'PAC' | 'SEDEX'
  price: number
  days: number
}

interface AuthUser {
  id: string
  email?: string
}

const FIXED_DELIVERY_RECIPIENT = {
  name: 'Dalila de Jesus de Oliveira',
  address: 'Rua 100',
  number: '100',
  complement: '',
  city: 'Marília',
  state: 'SP',
  zipCode: '17518-090'
}

export default function CheckoutPage() {
  const router = useRouter()
  const supabase = createClient()
  const { items, getTotalPrice, clearCart } = useCartStore()
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [checkoutStep, setCheckoutStep] = useState<'shipping' | 'payment' | 'loading'>('shipping')
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [shippingForm, setShippingForm] = useState<ShippingForm>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    number: '',
    complement: '',
    city: '',
    state: '',
    zipCode: '',
    cpf: '',  // Initialize CPF field
  })
  
  const [shippingOptions, setShippingOptions] = useState<ShippingOption[]>([])
  const [selectedShipping, setSelectedShipping] = useState<ShippingOption | null>(null)
  const [loadingShipping, setLoadingShipping] = useState(false)
  const [loadingAddress, setLoadingAddress] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState<'stripe' | 'mercadopago'>('stripe')
  const [deliveryRecipientOverride, setDeliveryRecipientOverride] = useState(false)

  const subtotalPrice = getTotalPrice()
  const totalPrice = subtotalPrice + (selectedShipping?.price || 0)

  useEffect(() => {
    const initUser = async () => {
      try {
        const { data: { user: authUser } } = await supabase.auth.getUser()
        if (!authUser) {
          router.push('/auth/login')
        } else {
          setUser(authUser as AuthUser)
          const savedShipping = localStorage.getItem('lastShippingAddress')
          if (savedShipping) {
            const parsed = JSON.parse(savedShipping)
            setShippingForm(parsed)
          } else {
            setShippingForm(prev => ({
              ...prev,
              email: authUser.email || '',
            }))
          }
        }
      } catch (err) {
        console.error('[v0] User init error:', err)
      }
    }
    initUser()
  }, [supabase, router])

  if (!items.length) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <main className="flex-1 p-6 md:p-10">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-muted-foreground mb-6">Seu carrinho está vazio</p>
            <Link href="/shop">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                Voltar para Loja
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const handleCepBlur = async () => {
    const cep = shippingForm.zipCode.replace(/\D/g, '')
    
    if (cep.length !== 8) {
      setError('CEP deve conter 8 dígitos')
      return
    }

    setLoadingAddress(true)
    setError(null)

    try {
      const response = await fetch(`/api/shipping/address?cep=${cep}`)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Erro ao buscar endereço')
      }

      setShippingForm(prev => ({
        ...prev,
        address: data.address.street || prev.address,
        city: data.address.city || prev.city,
        state: data.address.state || prev.state,
      }))

      await calculateShipping(cep)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao buscar endereço')
    } finally {
      setLoadingAddress(false)
    }
  }

  const calculateShipping = async (cep: string) => {
    setLoadingShipping(true)
    setError(null)

    try {
      const totalWeight = items.reduce((sum, item) => sum + (item.quantity * 0.5), 0)

      const response = await fetch('/api/shipping/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cep, weight: totalWeight }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Erro ao calcular frete')
      }

      setShippingOptions(data.options)
      if (data.options.length > 0) {
        setSelectedShipping(data.options[0])
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao calcular frete')
    } finally {
      setLoadingShipping(false)
    }
  }

  const handleShippingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setShippingForm(prev => ({ ...prev, [name]: value }))
  }

  const handleContinueToPayment = async () => {
    const recipientData = !deliveryRecipientOverride ? FIXED_DELIVERY_RECIPIENT : shippingForm
    
    const { firstName, lastName, email, phone, address, number, complement, city, state, zipCode } = recipientData
    
    if (!firstName || !lastName || !email || !phone || !address || !number || !city || !state || !zipCode) {
      setError('Por favor, preencha todos os campos obrigatórios')
      return
    }

    if (!selectedShipping) {
      setError('Por favor, calcule o frete antes de continuar')
      return
    }

    try {
      const completeData = {
        ...recipientData,
        cpf: shippingForm.cpf,
      }
      localStorage.setItem('lastShippingAddress', JSON.stringify(completeData))
    } catch (err) {
      console.warn('[v0] Failed to save shipping address to localStorage')
    }

    setCheckoutStep('payment')
  }

  const handlePaymentSuccess = async (newSessionId: string) => {
    try {
      setCheckoutStep('loading')
      setError(null)
      console.log('[v0] Payment success, sessionId:', newSessionId)

      let verified = false
      let attempts = 0
      const maxAttempts = 5

      while (!verified && attempts < maxAttempts) {
        try {
          await new Promise(resolve => setTimeout(resolve, Math.pow(2, attempts) * 1000))
          
          const paymentVerified = await verifyCheckoutSession(newSessionId)
          
          if (paymentVerified.complete) {
            verified = true
            break
          }

          console.log(`[v0] Payment verification attempt ${attempts + 1}: not ready yet`)
          attempts++
        } catch (err) {
          console.error(`[v0] Payment verification attempt ${attempts + 1} failed:`, err)
          attempts++
        }
      }

      if (!verified) {
        throw new Error('Pagamento ainda está sendo processado. Por favor, aguarde e tente novamente.')
      }

      // Use fixed recipient or form data based on toggle
      const recipientData = !deliveryRecipientOverride ? FIXED_DELIVERY_RECIPIENT : shippingForm

      const order = await createOrderFromCheckout(
        newSessionId,
        {
          ...recipientData,
          email: recipientData.email || shippingForm.email,
        },
        items.map(item => ({ id: item.id, quantity: item.quantity }))
      )

      clearCart()
      router.push(`/order-success/${order.orderId}?tracking=${order.trackingNumber}`)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao processar pedido'
      console.error('[v0] Payment error:', err)
      setError(message)
      setCheckoutStep('payment')
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 p-6 md:p-10">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-foreground mb-8">Checkout</h1>

          {/* Step Indicator */}
          <div className="flex gap-4 mb-8">
            <div className={`flex-1 p-4 rounded-lg text-center font-semibold transition-colors ${
              checkoutStep === 'shipping' ? 'bg-neon text-black' : 'bg-card'
            }`}>
              1. Endereço
            </div>
            <div className={`flex-1 p-4 rounded-lg text-center font-semibold transition-colors ${
              checkoutStep === 'payment' ? 'bg-neon text-black' : 'bg-card'
            }`}>
              2. Pagamento
            </div>
          </div>

          {/* Shipping Form */}
          {checkoutStep === 'shipping' && (
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle>Informações de Entrega</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={(e) => { e.preventDefault(); handleContinueToPayment(); }} className="space-y-4">
                      <div className="flex items-center gap-2 p-4 bg-neon/10 rounded-lg border border-neon/20">
                        <input
                          type="checkbox"
                          id="useFixedRecipient"
                          checked={!deliveryRecipientOverride}
                          onChange={(e) => setDeliveryRecipientOverride(!e.target.checked)}
                          className="w-4 h-4"
                        />
                        <label htmlFor="useFixedRecipient" className="text-sm font-medium cursor-pointer">
                          Entregar no endereço padrão: {FIXED_DELIVERY_RECIPIENT.name}
                        </label>
                      </div>

                      {deliveryRecipientOverride && (
                        <>
                          <div className="grid md:grid-cols-2 gap-4">
                            <div className="grid gap-2">
                              <Label htmlFor="firstName">Primeiro Nome *</Label>
                              <Input
                                id="firstName"
                                name="firstName"
                                value={shippingForm.firstName}
                                onChange={handleShippingChange}
                                required={deliveryRecipientOverride}
                                className="border-border"
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="lastName">Último Nome *</Label>
                              <Input
                                id="lastName"
                                name="lastName"
                                value={shippingForm.lastName}
                                onChange={handleShippingChange}
                                required={deliveryRecipientOverride}
                                className="border-border"
                              />
                            </div>
                          </div>

                          <div className="grid md:grid-cols-2 gap-4">
                            <div className="grid gap-2">
                              <Label htmlFor="email">Email *</Label>
                              <Input
                                id="email"
                                type="email"
                                name="email"
                                value={shippingForm.email}
                                onChange={handleShippingChange}
                                required={deliveryRecipientOverride}
                                className="border-border"
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="phone">Telefone *</Label>
                              <Input
                                id="phone"
                                name="phone"
                                value={shippingForm.phone}
                                onChange={handleShippingChange}
                                placeholder="(11) 99999-9999"
                                required={deliveryRecipientOverride}
                                className="border-border"
                              />
                            </div>
                          </div>

                          <div className="grid gap-2">
                            <Label htmlFor="zipCode">CEP *</Label>
                            <div className="flex gap-2">
                              <Input
                                id="zipCode"
                                name="zipCode"
                                value={shippingForm.zipCode}
                                onChange={handleShippingChange}
                                onBlur={handleCepBlur}
                                placeholder="12345-678"
                                required={deliveryRecipientOverride}
                                className="border-border"
                              />
                              {loadingAddress && <Loader2 className="w-5 h-5 animate-spin" />}
                            </div>
                          </div>

                          <div className="grid gap-2">
                            <Label htmlFor="address">Endereço (Rua/Avenida) *</Label>
                            <Input
                              id="address"
                              name="address"
                              value={shippingForm.address}
                              onChange={handleShippingChange}
                              placeholder="Ex: Rua das Flores"
                              required={deliveryRecipientOverride}
                              className="border-border"
                            />
                          </div>

                          <div className="grid md:grid-cols-2 gap-4">
                            <div className="grid gap-2">
                              <Label htmlFor="number">Número *</Label>
                              <Input
                                id="number"
                                name="number"
                                value={shippingForm.number}
                                onChange={handleShippingChange}
                                placeholder="Ex: 123"
                                required={deliveryRecipientOverride}
                                className="border-border"
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="complement">Complemento (Apto, Sala, etc)</Label>
                              <Input
                                id="complement"
                                name="complement"
                                value={shippingForm.complement}
                                onChange={handleShippingChange}
                                placeholder="Ex: Apto 42"
                                className="border-border"
                              />
                            </div>
                          </div>

                          <div className="grid md:grid-cols-2 gap-4">
                            <div className="grid gap-2">
                              <Label htmlFor="city">Cidade *</Label>
                              <Input
                                id="city"
                                name="city"
                                value={shippingForm.city}
                                onChange={handleShippingChange}
                                required={deliveryRecipientOverride}
                                className="border-border"
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="state">UF *</Label>
                              <Input
                                id="state"
                                name="state"
                                value={shippingForm.state}
                                onChange={handleShippingChange}
                                maxLength={2}
                                required={deliveryRecipientOverride}
                                className="border-border"
                              />
                            </div>
                          </div>

                          <div className="grid gap-2">
                            <Label htmlFor="cpf">CPF (Para Nota Fiscal)</Label>
                            <Input
                              id="cpf"
                              name="cpf"
                              value={shippingForm.cpf}
                              onChange={handleShippingChange}
                              placeholder="000.000.000-00"
                              className="border-border"
                            />
                            <p className="text-xs text-muted-foreground">Opcional - Será salvo para futuras compras</p>
                          </div>
                        </>
                      )}

                      {shippingOptions.length > 0 && (
                        <div className="grid gap-3">
                          <Label>Escolha o frete</Label>
                          <div className="space-y-2">
                            {shippingOptions.map((option) => (
                              <button
                                key={option.service}
                                type="button"
                                onClick={() => setSelectedShipping(option)}
                                className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                                  selectedShipping?.service === option.service
                                    ? 'border-neon bg-neon/10'
                                    : 'border-border hover:border-neon/50'
                                }`}
                              >
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-3">
                                    <Package className="w-5 h-5 text-neon" />
                                    <div>
                                      <p className="font-semibold">{option.service}</p>
                                      <p className="text-sm text-muted-foreground">
                                        Entrega em até {option.days} dias úteis
                                      </p>
                                    </div>
                                  </div>
                                  <p className="font-bold text-neon">
                                    R$ {option.price.toFixed(2)}
                                  </p>
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {loadingShipping && (
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Calculando frete...</span>
                        </div>
                      )}

                      {error && <p className="text-sm text-destructive">{error}</p>}

                      <Button
                        type="submit"
                        className="w-full bg-neon text-black hover:bg-neon-bright"
                        disabled={!selectedShipping || loadingShipping}
                      >
                        Continuar para Pagamento
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <Card className="border-border sticky top-6">
                  <CardHeader>
                    <CardTitle>Resumo do Pedido</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2 border-b border-border pb-4">
                      {items.map((item) => (
                        <div key={item.id} className="flex justify-between text-sm">
                          <span>{item.name} x{item.quantity}</span>
                          <span>R$ {(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Subtotal</span>
                        <span>R$ {subtotalPrice.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Frete</span>
                        <span className="text-neon">
                          {selectedShipping
                            ? `R$ ${selectedShipping.price.toFixed(2)}`
                            : 'Calcular'}
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-between font-bold text-lg border-t border-border pt-4">
                      <span>Total</span>
                      <span className="text-neon">R$ {totalPrice.toFixed(2)}</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* Payment Step */}
          {(checkoutStep === 'payment' || checkoutStep === 'loading') && (
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                {checkoutStep === 'loading' ? (
                  <Card className="border-border">
                    <CardContent className="p-8 text-center">
                      <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-neon mb-4"></div>
                      <p className="text-muted-foreground">Processando seu pedido...</p>
                      <p className="text-xs text-muted-foreground mt-2">Isso pode levar alguns segundos</p>
                    </CardContent>
                  </Card>
                ) : (
                  <>
                    <Card className="border-border mb-4">
                      <CardHeader>
                        <CardTitle>Endereço de Entrega</CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm space-y-1">
                        <p>{!deliveryRecipientOverride ? FIXED_DELIVERY_RECIPIENT.name : `${shippingForm.firstName} ${shippingForm.lastName}`}</p>
                        <p>{!deliveryRecipientOverride ? FIXED_DELIVERY_RECIPIENT.address : shippingForm.address}, {!deliveryRecipientOverride ? FIXED_DELIVERY_RECIPIENT.number : shippingForm.number}{shippingForm.complement && ` - ${shippingForm.complement}`}</p>
                        <p>{!deliveryRecipientOverride ? FIXED_DELIVERY_RECIPIENT.city : shippingForm.city}, {!deliveryRecipientOverride ? FIXED_DELIVERY_RECIPIENT.state : shippingForm.state} {!deliveryRecipientOverride ? FIXED_DELIVERY_RECIPIENT.zipCode : shippingForm.zipCode}</p>
                        {selectedShipping && (
                          <p className="text-neon font-semibold mt-2">
                            Frete {selectedShipping.service}: R$ {selectedShipping.price.toFixed(2)}
                          </p>
                        )}
                        <Button
                          onClick={() => setCheckoutStep('shipping')}
                          variant="link"
                          className="p-0 h-auto text-xs mt-2 text-neon"
                        >
                          Editar endereço
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className="border-border">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <CreditCard className="w-5 h-5 text-neon" />
                          Escolha a forma de pagamento
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <Tabs value={paymentMethod} onValueChange={(v) => setPaymentMethod(v as any)}>
                          <TabsList className="grid w-full grid-cols-2 mb-6">
                            <TabsTrigger value="stripe" className="data-[state=active]:bg-neon data-[state=active]:text-black">
                              Cartão de Crédito
                            </TabsTrigger>
                            <TabsTrigger value="mercadopago" className="data-[state=active]:bg-[#00B1EA] data-[state=active]:text-white">
                              Mercado Pago
                            </TabsTrigger>
                          </TabsList>

                          <TabsContent value="stripe">
                            {user && (
                              <StripeCheckout
                                cartItems={items.map(item => ({ id: item.id, quantity: item.quantity }))}
                                userId={user.id}
                                onSuccess={handlePaymentSuccess}
                              />
                            )}
                          </TabsContent>

                          <TabsContent value="mercadopago">
                            {user && (
                              <MercadoPagoCheckout
                                cartItems={items.map(item => ({ id: item.id, quantity: item.quantity }))}
                                userId={user.id}
                                shippingData={!deliveryRecipientOverride ? { ...FIXED_DELIVERY_RECIPIENT, email: shippingForm.email } : shippingForm}
                                shippingCost={selectedShipping?.price || 0}
                              />
                            )}
                          </TabsContent>
                        </Tabs>
                      </CardContent>
                    </Card>
                  </>
                )}
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <Card className="border-border sticky top-6">
                  <CardHeader>
                    <CardTitle>Resumo do Pedido</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2 border-b border-border pb-4">
                      {items.map((item) => (
                        <div key={item.id} className="flex justify-between text-sm">
                          <span>{item.name} x{item.quantity}</span>
                          <span>R$ {(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Subtotal</span>
                        <span>R$ {subtotalPrice.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Frete ({selectedShipping?.service})</span>
                        <span className="text-neon">
                          R$ {(selectedShipping?.price || 0).toFixed(2)}
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-between font-bold text-lg border-t border-border pt-4">
                      <span>Total</span>
                      <span className="text-neon">R$ {totalPrice.toFixed(2)}</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
