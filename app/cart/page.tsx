'use client';

import { useCartStore } from '@/lib/store/cart-store';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import Image from 'next/image';
import { Minus, Plus, Trash2 } from 'lucide-react';

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotalPrice, getTotalItems, clearCart } = useCartStore();
  const totalPrice = getTotalPrice();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 p-6 md:p-10">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-foreground mb-8">Seu Carrinho</h1>

          {items.length === 0 ? (
            <Card className="border-primary/20">
              <CardContent className="p-8 text-center">
                <p className="text-muted-foreground mb-6">Seu carrinho está vazio</p>
                <Link href="/shop">
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                    Continuar Comprando
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Itens do Carrinho */}
              <div className="lg:col-span-2 space-y-4">
                {items.map((item) => (
                  <Card key={item.id} className="border-primary/20">
                    <CardContent className="p-6">
                      <div className="flex gap-6">
                        {item.image_url && (
                          <div className="w-24 h-24 bg-secondary rounded-lg overflow-hidden flex-shrink-0">
                            <Image
                              src={item.image_url || "/placeholder.svg"}
                              alt={item.name}
                              width={96}
                              height={96}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                        <div className="flex-1">
                          <h3 className="font-semibold text-foreground mb-2">{item.name}</h3>
                          <p className="text-primary font-bold mb-4">
                            R$ {item.price.toFixed(2)} un.
                          </p>
                          
                          <div className="flex items-center gap-2 mb-4">
                            <Button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              size="sm"
                              variant="outline"
                              className="h-8 w-8 p-0"
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <span className="w-8 text-center font-semibold">{item.quantity}</span>
                            <Button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              size="sm"
                              variant="outline"
                              className="h-8 w-8 p-0"
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>

                        <div className="text-right">
                          <p className="text-lg font-bold text-foreground mb-4">
                            R$ {(item.price * item.quantity).toFixed(2)}
                          </p>
                          <Button
                            onClick={() => removeItem(item.id)}
                            size="sm"
                            variant="destructive"
                            className="h-8 w-8 p-0"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Resumo do Carrinho */}
              <div className="lg:col-span-1">
                <Card className="border-primary/20 sticky top-6">
                  <CardHeader>
                    <CardTitle>Resumo do Pedido</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2 border-b border-primary/20 pb-4">
                      <div className="flex justify-between text-sm">
                        <span>Itens ({getTotalItems()})</span>
                        <span>R$ {totalPrice.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>Frete</span>
                        <span>A calcular</span>
                      </div>
                    </div>

                    <div className="flex justify-between font-bold text-lg">
                      <span>Total</span>
                      <span className="text-primary">R$ {totalPrice.toFixed(2)}</span>
                    </div>

                    <Link href="/checkout">
                      <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                        Ir para Checkout
                      </Button>
                    </Link>

                    <Button
                      onClick={() => clearCart()}
                      variant="outline"
                      className="w-full"
                    >
                      Limpar Carrinho
                    </Button>

                    <Link href="/shop">
                      <Button variant="ghost" className="w-full">
                        Continuar Comprando
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
