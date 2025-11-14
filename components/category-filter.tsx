'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

interface Category {
  id: string
  nome: string
  slug: string
  product_count?: number
}

export default function CategoryFilter() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('/api/categories?include_products=true')
        const data = await response.json()
        setCategories(data.data || [])
      } catch (error) {
        console.error('[v0] Erro ao carregar categorias:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchCategories()
  }, [])

  if (loading) {
    return (
      <div className="flex gap-2 overflow-x-auto pb-2">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="h-10 w-32 bg-card animate-pulse rounded-lg"
          />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold">Categorias</h3>
      <div className="flex flex-wrap gap-2">
        <Link href="/shop">
          <Button variant="outline" className="border-neon hover:bg-neon/10">
            Todos
          </Button>
        </Link>
        {categories.map((category) => (
          <Link key={category.id} href={`/categorias/${category.slug}`}>
            <Button
              variant="outline"
              className="border-border hover:border-neon hover:bg-neon/10"
            >
              {category.nome}
              {category.product_count !== undefined && (
                <span className="ml-2 text-xs text-muted-foreground">
                  ({category.product_count})
                </span>
              )}
            </Button>
          </Link>
        ))}
      </div>
    </div>
  )
}
