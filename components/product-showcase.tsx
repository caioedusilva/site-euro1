'use client'

import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { getProductImageUrl } from '@/lib/utils/product-image'

interface Product {
  id: string
  name: string
  category: string
  price: number
  image_url: string
}

export default function ProductShowcase() {
  const router = useRouter()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      const supabase = createClient()
      console.log('[v0] ProductShowcase: Buscando produtos...')
      
      const { data, error } = await supabase
        .from('products')
        .select('id, name, category, price, image_url')
        .limit(4)

      if (error) {
        console.error('[v0] ProductShowcase: Erro ao buscar produtos:', error)
      } else {
        console.log('[v0] ProductShowcase: Produtos carregados:', data?.length || 0)
        setProducts(data || [])
      }
      setLoading(false)
    }

    fetchProducts()
  }, [])

  const handleProductClick = (productId: string) => {
    console.log('[v0] Navegando para produto:', productId)
    router.push(`/produtos/${productId}`)
  }

  if (loading) {
    return (
      <section className="py-20 px-4 bg-background">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-block w-16 h-16 border-4 border-neon border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-muted-foreground">Carregando produtos...</p>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-black mb-4 text-balance">
            Produtos em <span className="text-neon">Destaque</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            Conheça nossa coleção agressiva e moderna de vestuário fitness
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {products.map((product) => (
            <div
              key={product.id}
              className="group bg-card border-2 border-border rounded-lg overflow-hidden hover:border-neon transition-all duration-300 cursor-pointer"
            >
              <div 
                className="relative h-64 bg-secondary overflow-hidden"
                onClick={() => handleProductClick(product.id)}
              >
                <Image
                  src={getProductImageUrl(product, 'medium') || "/placeholder.svg"}
                  alt={product.name}
                  width={400}
                  height={400}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    console.log('[v0] Erro ao carregar imagem:', product.id)
                    e.currentTarget.src = getProductImageUrl(product, 'medium')
                  }}
                />
              </div>

              <div className="p-4">
                <p className="text-xs font-bold text-neon uppercase tracking-wider mb-2">
                  {product.category}
                </p>
                <h3 className="font-bold text-foreground mb-3 group-hover:text-neon transition line-clamp-2">
                  {product.name}
                </h3>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-neon">
                    R$ {product.price.toFixed(2)}
                  </span>
                  <Button 
                    size="sm" 
                    className="bg-neon text-black hover:bg-neon-bright transition"
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      handleProductClick(product.id)
                    }}
                  >
                    Ver
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link href="/shop">
            <Button size="lg" className="bg-neon text-black hover:bg-neon-bright px-12 py-6 text-lg font-bold rounded-lg transition-all">
              Ver Todos os Produtos
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
