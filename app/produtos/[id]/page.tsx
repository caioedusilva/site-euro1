'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useParams, useRouter } from 'next/navigation';
import Header from '@/components/header';
import Footer from '@/components/footer';
import HomeButton from '@/components/home-button';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useCartStore } from '@/lib/store/cart-store';
import { Minus, Plus, ShoppingCart, ArrowLeft, Package } from 'lucide-react';
import Image from 'next/image';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
  category: string;
  stock: number;
  has_variants: boolean;
}

interface ProductVariant {
  id: string;
  product_id: string;
  size: string;
  color?: string;
  stock: number;
  price_adjustment: number;
  active: boolean;
}

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [variants, setVariants] = useState<ProductVariant[]>([]);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    const fetchProduct = async () => {
      const supabase = createClient();
      
      const { data: productData, error: productError } = await supabase
        .from('products')
        .select('*')
        .eq('id', params.id)
        .single();

      if (productError) {
        console.error('[v0] Erro ao buscar produto:', productError);
        setLoading(false);
        return;
      }

      setProduct(productData);

      if (productData.has_variants) {
        const { data: variantsData, error: variantsError } = await supabase
          .from('product_variants')
          .select('*')
          .eq('product_id', params.id)
          .eq('active', true)
          .order('size', { ascending: true });

        if (!variantsError && variantsData) {
          const sizeOrder = ['P', 'M', 'G', 'G1', 'G2'];
          const sortedVariants = variantsData.sort((a, b) => {
            const indexA = sizeOrder.indexOf(a.size);
            const indexB = sizeOrder.indexOf(b.size);
            return (indexA === -1 ? 999 : indexA) - (indexB === -1 ? 999 : indexB);
          });
          
          setVariants(sortedVariants);
          const firstAvailable = sortedVariants.find((v) => v.stock > 0);
          if (firstAvailable) {
            setSelectedVariant(firstAvailable);
          }
        }
      }

      setLoading(false);
    };

    if (params.id) {
      fetchProduct();
    }
  }, [params.id]);

  const handleAddToCart = () => {
    if (product) {
      const finalPrice = product.price + (selectedVariant?.price_adjustment || 0);
      addItem({
        id: selectedVariant ? `${product.id}-${selectedVariant.id}` : product.id,
        name: selectedVariant ? `${product.name} - Tamanho ${selectedVariant.size}` : product.name,
        price: finalPrice,
        quantity,
        image_url: product.image_url || '/product-fitness.jpg',
      });
      setAddedToCart(true);
      setTimeout(() => setAddedToCart(false), 2000);
    }
  };

  const getCurrentStock = () => {
    if (product?.has_variants && selectedVariant) {
      return selectedVariant.stock;
    }
    return product?.stock || 0;
  };

  const incrementQuantity = () => {
    const currentStock = getCurrentStock();
    if (quantity < currentStock) {
      setQuantity(quantity + 1);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const getFinalPrice = () => {
    if (!product) return 0;
    return product.price + (selectedVariant?.price_adjustment || 0);
  };

  const getProductImageUrl = () => {
    if (product?.image_url && product.image_url.trim() !== '') {
      try {
        new URL(product.image_url);
        return product.image_url;
      } catch {
        return `/placeholder.svg?height=600&width=600&query=${encodeURIComponent(product.name + ' produto fitness')}`;
      }
    }
    return `/placeholder.svg?height=600&width=600&query=${encodeURIComponent(product?.name + ' camiseta vestuário fitness eurotreino')}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center p-6">
          <div className="text-center">
            <div className="inline-block w-16 h-16 border-4 border-neon border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-muted-foreground">Carregando produto...</p>
          </div>
        </main>
        <Footer />
        <HomeButton />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center p-6">
          <Card className="p-8 text-center border-2 border-border max-w-md">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Produto não encontrado</h2>
            <p className="text-muted-foreground mb-6">
              O produto que você procura não está disponível no momento.
            </p>
            <Button onClick={() => router.push('/shop')} className="bg-neon text-black hover:bg-neon-bright">
              Voltar para Loja
            </Button>
          </Card>
        </main>
        <Footer />
        <HomeButton />
      </div>
    );
  }

  const currentStock = getCurrentStock();
  const finalPrice = getFinalPrice();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 p-6 md:p-10">
        <div className="max-w-7xl mx-auto">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-muted-foreground hover:text-neon transition mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Imagem do Produto */}
            <div className="bg-card border-2 border-border rounded-lg overflow-hidden">
              <Image
                src={getProductImageUrl() || "/placeholder.svg"}
                alt={product.name}
                width={600}
                height={600}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                priority
                onError={(e) => {
                  const currentSrc = e.currentTarget.src;
                  if (!currentSrc.includes('placeholder.svg')) {
                    e.currentTarget.src = `/placeholder.svg?height=600&width=600&query=${encodeURIComponent(product.name + ' fitness')}`;
                  }
                }}
              />
            </div>

            {/* Informações do Produto */}
            <div className="flex flex-col">
              <div className="mb-2">
                <span className="text-xs font-bold text-neon uppercase tracking-wider">
                  {product.category}
                </span>
              </div>
              
              <h1 className="text-4xl font-black text-foreground mb-4 text-balance">
                {product.name}
              </h1>
              
              <div className="mb-6">
                <span className="text-5xl font-black text-neon">
                  R$ {finalPrice.toFixed(2)}
                </span>
              </div>

              <p className="text-muted-foreground text-lg mb-6 leading-relaxed text-pretty">
                {product.description}
              </p>

              {product.has_variants && variants.length > 0 && (
                <div className="mb-6">
                  <label className="block text-sm font-bold text-foreground mb-3 uppercase tracking-wide">
                    Selecione o Tamanho:
                  </label>
                  <div className="grid grid-cols-6 gap-3">
                    {variants.map((variant) => (
                      <button
                        key={variant.id}
                        onClick={() => {
                          setSelectedVariant(variant);
                          setQuantity(1); // Resetar quantidade ao trocar tamanho
                        }}
                        disabled={variant.stock === 0}
                        className={`
                          relative p-4 border-2 rounded-lg font-bold text-sm transition-all
                          ${selectedVariant?.id === variant.id
                            ? 'border-neon bg-neon text-black'
                            : variant.stock > 0
                            ? 'border-border hover:border-neon text-foreground'
                            : 'border-border opacity-30 cursor-not-allowed text-muted-foreground'
                          }
                        `}
                      >
                        {variant.size}
                        {variant.stock === 0 && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-full h-0.5 bg-red-500 rotate-45"></div>
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                  {selectedVariant && (
                    <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
                      <Package className="w-3 h-3" />
                      {selectedVariant.stock} unidades disponíveis no tamanho {selectedVariant.size}
                    </p>
                  )}
                </div>
              )}

              {/* Disponibilidade */}
              <div className="mb-6 p-4 bg-card border-2 border-border rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">Disponibilidade:</span>
                  {currentStock > 0 ? (
                    <span className="text-sm font-bold text-neon">
                      {currentStock} unidades em estoque
                    </span>
                  ) : (
                    <span className="text-sm font-bold text-red-500">Fora de estoque</span>
                  )}
                </div>
              </div>

              {/* Controle de Quantidade */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-foreground mb-3">
                  Quantidade:
                </label>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border-2 border-border rounded-lg overflow-hidden">
                    <button
                      onClick={decrementQuantity}
                      disabled={quantity <= 1}
                      className="px-4 py-3 bg-card hover:bg-neon hover:text-black transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Minus className="w-5 h-5" />
                    </button>
                    <span className="px-8 py-3 bg-secondary font-bold text-foreground min-w-[80px] text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={incrementQuantity}
                      disabled={quantity >= currentStock}
                      className="px-4 py-3 bg-card hover:bg-neon hover:text-black transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    Subtotal: <span className="font-bold text-neon">R$ {(finalPrice * quantity).toFixed(2)}</span>
                  </span>
                </div>
              </div>

              {/* Botões de Ação */}
              <div className="space-y-4">
                <Button
                  onClick={handleAddToCart}
                  disabled={currentStock === 0 || addedToCart || (product.has_variants && !selectedVariant)}
                  className="w-full bg-neon text-black hover:bg-neon-bright py-6 text-lg font-bold transition-all disabled:opacity-50"
                >
                  {addedToCart ? (
                    'Adicionado ao Carrinho!'
                  ) : product.has_variants && !selectedVariant ? (
                    'Selecione um Tamanho'
                  ) : (
                    <>
                      <ShoppingCart className="w-5 h-5 mr-2" />
                      Adicionar ao Carrinho
                    </>
                  )}
                </Button>
                
                <Button
                  onClick={() => router.push('/shop')}
                  variant="outline"
                  className="w-full border-2 border-border hover:border-neon py-6 text-lg font-bold"
                >
                  Continuar Comprando
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <HomeButton />
    </div>
  );
}
