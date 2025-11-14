'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Package, Plus, Edit, Trash2, BarChart3 } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
  has_variants: boolean;
}

interface ProductVariant {
  id: string;
  size: string;
  stock: number;
  price_adjustment: number;
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [variants, setVariants] = useState<ProductVariant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('name');

    if (!error && data) {
      setProducts(data);
    }
    setLoading(false);
  };

  const fetchVariants = async (productId: string) => {
    const supabase = createClient();
    const { data } = await supabase
      .from('product_variants')
      .select('*')
      .eq('product_id', productId)
      .order('size');

    if (data) {
      setVariants(data);
    }
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    if (product.has_variants) {
      fetchVariants(product.id);
    } else {
      setVariants([]);
    }
  };

  const getTotalStock = (product: Product) => {
    if (product.has_variants) {
      return 'Ver variações';
    }
    return product.stock;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="inline-block w-12 h-12 border-4 border-neon border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-muted-foreground">Carregando produtos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-foreground">Gerenciar Produtos</h1>
          <p className="text-muted-foreground mt-1">
            Controle de estoque por variação de tamanho
          </p>
        </div>
        <Button className="bg-neon text-black hover:bg-neon-bright">
          <Plus className="w-4 h-4 mr-2" />
          Novo Produto
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Lista de Produtos */}
        <Card className="p-6 border-2 border-border">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Package className="w-5 h-5 text-neon" />
            Produtos ({products.length})
          </h2>
          <div className="space-y-3 max-h-[600px] overflow-y-auto">
            {products.map((product) => (
              <button
                key={product.id}
                onClick={() => handleProductClick(product)}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                  selectedProduct?.id === product.id
                    ? 'border-neon bg-neon/10'
                    : 'border-border hover:border-neon/50'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-bold text-foreground">{product.name}</h3>
                    <p className="text-sm text-muted-foreground">{product.category}</p>
                  </div>
                  <Badge variant="secondary" className="ml-2">
                    R$ {product.price.toFixed(2)}
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">
                    Estoque: <span className="font-bold text-neon">{getTotalStock(product)}</span>
                  </span>
                  {product.has_variants && (
                    <Badge variant="outline" className="text-neon border-neon">
                      Com variações
                    </Badge>
                  )}
                </div>
              </button>
            ))}
          </div>
        </Card>

        <Card className="p-6 border-2 border-border">
          {selectedProduct ? (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-neon" />
                  Estoque por Tamanho
                </h2>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline" className="text-red-500 hover:text-red-600">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="mb-6 p-4 bg-secondary rounded-lg">
                <h3 className="font-bold text-lg mb-1">{selectedProduct.name}</h3>
                <p className="text-sm text-muted-foreground mb-2">{selectedProduct.category}</p>
                <p className="text-2xl font-black text-neon">R$ {selectedProduct.price.toFixed(2)}</p>
              </div>

              {selectedProduct.has_variants && variants.length > 0 ? (
                <div className="space-y-3">
                  <h3 className="font-bold text-sm uppercase tracking-wide text-muted-foreground mb-3">
                    Variações Disponíveis:
                  </h3>
                  {variants.map((variant) => (
                    <div
                      key={variant.id}
                      className="p-4 bg-card border-2 border-border rounded-lg hover:border-neon/50 transition"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <span className="font-bold text-lg">Tamanho {variant.size}</span>
                          {variant.price_adjustment !== 0 && (
                            <span className="ml-2 text-sm text-neon">
                              {variant.price_adjustment > 0 ? '+' : ''}
                              R$ {variant.price_adjustment.toFixed(2)}
                            </span>
                          )}
                        </div>
                        <Badge
                          variant={variant.stock > 10 ? 'default' : variant.stock > 0 ? 'secondary' : 'destructive'}
                        >
                          {variant.stock} un.
                        </Badge>
                      </div>
                      <div className="flex gap-2">
                        <Input
                          type="number"
                          placeholder="Ajustar estoque"
                          className="flex-1"
                          min="0"
                        />
                        <Button size="sm" className="bg-neon text-black hover:bg-neon-bright">
                          Atualizar
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Package className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
                  <p className="text-muted-foreground">
                    Este produto não possui variações de tamanho
                  </p>
                  <Button size="sm" className="mt-4 bg-neon text-black hover:bg-neon-bright">
                    <Plus className="w-4 h-4 mr-2" />
                    Adicionar Variações
                  </Button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center justify-center h-full min-h-[400px]">
              <div className="text-center">
                <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                <p className="text-muted-foreground">
                  Selecione um produto para ver os detalhes
                </p>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
