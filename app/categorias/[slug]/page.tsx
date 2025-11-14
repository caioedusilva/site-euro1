import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import Header from '@/components/header'
import Footer from '@/components/footer'
import HomeButton from '@/components/home-button'
import CategoryProductGrid from '@/components/category-product-grid'

interface CategoryPageProps {
  params: Promise<{ slug: string }>
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params
  
  const supabase = await createClient()

  // Buscar categoria
  const { data: category } = await supabase
    .from('product_categories')
    .select('*')
    .eq('slug', slug)
    .eq('ativo', true)
    .single()

  if (!category) {
    notFound()
  }

  // Buscar produtos da categoria
  const { data: relations } = await supabase
    .from('product_category_relations')
    .select('product_id')
    .eq('category_id', category.id)

  const productIds = relations?.map((r) => r.product_id) || []

  const { data: products } = await supabase
    .from('products')
    .select('*')
    .in('id', productIds)

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background py-12 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Category Header */}
          <div className="mb-12">
            {category.imagem_url && (
              <div className="mb-6 h-64 rounded-lg overflow-hidden">
                <img
                  src={category.imagem_url || "/placeholder.svg"}
                  alt={category.nome}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <h1 className="text-4xl sm:text-5xl font-black mb-4">
              {category.nome}
            </h1>
            {category.descricao && (
              <p className="text-lg text-muted-foreground max-w-2xl">
                {category.descricao}
              </p>
            )}
            <p className="text-sm text-muted-foreground mt-2">
              {products?.length || 0} produtos encontrados
            </p>
          </div>

          {/* Products Grid */}
          <CategoryProductGrid products={products || []} />
        </div>
      </main>
      <Footer />
      <HomeButton />
    </>
  )
}
