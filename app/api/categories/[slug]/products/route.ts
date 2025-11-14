import { NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

// GET - Buscar produtos por categoria
export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params

    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      {
        cookies: {
          getAll: async () => (await cookies()).getAll(),
          setAll: async () => {},
        },
      }
    )

    // Buscar categoria pelo slug
    const { data: category, error: categoryError } = await supabase
      .from('product_categories')
      .select('*')
      .eq('slug', slug)
      .eq('ativo', true)
      .single()

    if (categoryError || !category) {
      return NextResponse.json(
        { error: 'Categoria não encontrada' },
        { status: 404 }
      )
    }

    // Buscar produtos da categoria
    const { data: relations, error: relationsError } = await supabase
      .from('product_category_relations')
      .select('product_id')
      .eq('category_id', category.id)

    if (relationsError) throw relationsError

    const productIds = relations?.map((r) => r.product_id) || []

    if (productIds.length === 0) {
      return NextResponse.json({
        category,
        products: []
      })
    }

    const { data: products, error: productsError } = await supabase
      .from('products')
      .select('*')
      .in('id', productIds)

    if (productsError) throw productsError

    return NextResponse.json({
      category,
      products: products || []
    })
  } catch (error) {
    console.error('[v0] Erro ao buscar produtos da categoria:', error)
    return NextResponse.json(
      { error: 'Erro ao buscar produtos' },
      { status: 500 }
    )
  }
}
