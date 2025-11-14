'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'

interface Product {
  id: string
  name: string
  price: number
  images?: string[]
  description?: string
}

interface CategoryProductGridProps {
  products: Product[]
}

export default function CategoryProductGrid({ products }: CategoryProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-xl text-muted-foreground mb-6">
          Nenhum produto encontrado nesta categoria.
        </p>
        <Link href="/shop">
          <Button className="bg-neon text-black hover:bg-neon-bright">
            Ver Todos os Produtos
          </Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <Link
          key={product.id}
          href={`/produtos/${product.id}`}
          className="group"
        >
          <div className="bg-card border-2 border-border rounded-lg overflow-hidden hover:border-neon transition-all duration-300">
            {/* Product Image */}
            <div className="relative h-64 bg-secondary overflow-hidden">
              {product.images && product.images[0] ? (
                <img
                  src={product.images[0] || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                  <span className="text-4xl">📦</span>
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="p-4">
              <h3 className="font-bold text-foreground mb-2 group-hover:text-neon transition line-clamp-2">
                {product.name}
              </h3>
              {product.description && (
                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                  {product.description}
                </p>
              )}
              <div className="flex items-center justify-between">
                <span className="text-xl font-bold text-neon">
                  R$ {product.price.toFixed(2)}
                </span>
                <Button size="sm" className="bg-primary hover:bg-primary/90">
                  Ver Detalhes
                </Button>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}
