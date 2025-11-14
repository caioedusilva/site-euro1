'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import Header from '@/components/header';
import Footer from '@/components/footer';
import HomeButton from '@/components/home-button';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useCartStore } from '@/lib/store/cart-store';
import { getProductImageUrl } from '@/lib/utils/product-image';
import { ShoppingCart, Eye, AlertCircle } from 'lucide-react';
import Image from 'next/image';
import CategoryFilter from '@/components/category-filter';
import { useToast } from '@/hooks/use-toast';

interface ProductVariant {
  size: string
  stock: number
}

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
  category: string;
  stock: number;
  has_variants?: boolean;
  variants?: ProductVariant[];
}

export default function ShopPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [selectedSizes, setSelectedSizes] = useState<{ [productId: string]: string }>({});
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    const fetchProducts = async () => {
      const supabase = createClient();
      
      const { data, error } = await supabase
        .from('products')
        .select(`
          *,
          variants: product_variants(size, stock)
        `);

      if (!error && data) {
        setProducts(data);
      }
      setLoading(false);
    };

    fetchProducts();
  }, []);

  const categories = ['Todos', ...new Set(products.map((p) => p.category))];
  const filteredProducts =
    selectedCategory === 'Todos'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const handleAddToCart = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (product.has_variants && !selectedSizes[product.id]) {
      toast({
        title: 'Tamanho obrigatório',
        description: 'Por favor, selecione um tamanho antes de adicionar ao carrinho',
        variant: 'destructive',
      });
      return;
    }

    addItem({
      id: product.id,
      name: selectedSizes[product.id] 
        ? `${product.name} - Tamanho ${selectedSizes[product.id]}`
        : product.name,
      price: product.price,
      quantity: 1,
      image_url: product.image_url,
    });

    toast({
      title: 'Adicionado!',
      description: `${product.name} foi adicionado ao carrinho`,
    });
  };

  const handleViewProduct = (productId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    router.push(`/produtos/${productId}`);
  };

  const handleCardClick = (productId: string) => {
    router.push(`/produtos/${productId}`);
  };

  const getTotalStock = (product: Product) => {
    if (product.variants && product.variants.length > 0) {
      return product.variants.reduce((sum, v) => sum + v.stock, 0);
    }
    return product.stock;
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 p-6 md:p-10">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-foreground mb-2">Loja <span className="text-neon">EUROTREINO</span></h1>
          <p className="text-muted-foreground mb-8 text-pretty">
            Descubra nossa coleção completa de produtos fitness de alta qualidade
          </p>

          <div className="mb-8">
            <CategoryFilter />
          </div>

          <div className="mb-8 flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                onClick={() => setSelectedCategory(category)}
                variant={selectedCategory === category ? 'default' : 'outline'}
                className={selectedCategory === category ? 'bg-neon text-black hover:bg-neon-bright' : 'hover:border-neon hover:bg-neon/10'}
              >
                {category}
              </Button>
            ))}
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block w-16 h-16 border-4 border-neon border-t-transparent rounded-full animate-spin mb-4"></div>
              <p className="text-muted-foreground">Carregando produtos...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => {
                const totalStock = getTotalStock(product);
                const imageUrl = getProductImageUrl(product, 'medium');
                
                return (
                  <Card 
                    key={product.id} 
                    className="border-2 border-border hover:border-neon transition-all overflow-hidden cursor-pointer group"
                    onClick={() => handleCardClick(product.id)}
                  >
                    <CardHeader className="p-0 bg-secondary h-64 flex items-center justify-center overflow-hidden relative">
                      <Image
                        src={imageUrl || "/placeholder.svg"}
                        alt={product.name}
                        width={400}
                        height={400}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          const currentSrc = e.currentTarget.src;
                          if (!currentSrc.includes('placeholder.svg')) {
                            e.currentTarget.src = getProductImageUrl(product, 'medium');
                          }
                        }}
                      />
                    </CardHeader>
                    <CardContent className="p-4">
                      <div className="mb-2">
                        <span className="text-xs font-bold text-neon uppercase tracking-wider">
                          {product.category}
                        </span>
                      </div>
                      <CardTitle className="mb-2 hover:text-neon transition line-clamp-1">{product.name}</CardTitle>
                      <CardDescription className="mb-4 line-clamp-2">
                        {product.description}
                      </CardDescription>
                      
                      {product.has_variants && product.variants && product.variants.length > 0 && (
                        <div className="mb-3">
                          <label className="text-xs font-semibold text-muted-foreground mb-1 block">
                            Tamanho:
                          </label>
                          <select
                            onClick={(e) => e.stopPropagation()}
                            onChange={(e) => {
                              e.stopPropagation();
                              setSelectedSizes(prev => ({ ...prev, [product.id]: e.target.value }));
                            }}
                            value={selectedSizes[product.id] || ''}
                            className="w-full px-2 py-1 text-xs border border-border rounded bg-card text-foreground focus:outline-none focus:border-neon"
                          >
                            <option value="">Selecionar...</option>
                            {product.variants.map(v => (
                              <option key={v.size} value={v.size} disabled={v.stock === 0}>
                                {v.size} {v.stock === 0 ? '(Indisponível)' : ''}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}

                      <div className="flex justify-between items-center mb-4">
                        <span className="text-2xl font-bold text-neon">
                          R$ {product.price.toFixed(2)}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {totalStock > 0 ? `${totalStock} em estoque` : 'Fora de estoque'}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          onClick={(e) => handleViewProduct(product.id, e)}
                          variant="outline"
                          className="flex-1 border-2 border-border hover:border-neon hover:bg-neon/10"
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          Ver
                        </Button>
                        <Button
                          onClick={(e) => handleAddToCart(product, e)}
                          disabled={totalStock === 0}
                          className={`flex-1 ${
                            product.has_variants && !selectedSizes[product.id]
                              ? 'bg-neon/50 cursor-not-allowed'
                              : 'bg-neon text-black hover:bg-neon-bright'
                          }`}
                        >
                          <ShoppingCart className="w-4 h-4 mr-2" />
                          {product.has_variants && !selectedSizes[product.id] ? 'Selecionar' : 'Adicionar'}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}

          {!loading && filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Nenhum produto encontrado nesta categoria</p>
            </div>
          )}
        </div>
      </main>

      <Footer />
      <HomeButton />
    </div>
  );
}
