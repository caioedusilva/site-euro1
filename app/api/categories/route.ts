import { NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

// GET - Listar todas as categorias
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const includeProducts = searchParams.get('include_products') === 'true'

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

    let query = supabase
      .from('product_categories')
      .select('*')
      .eq('ativo', true)
      .order('ordem', { ascending: true })

    const { data: categories, error } = await query

    if (error) throw error

    // Se solicitado, incluir contagem de produtos por categoria
    if (includeProducts && categories) {
      const categoriesWithCounts = await Promise.all(
        categories.map(async (category) => {
          const { count } = await supabase
            .from('product_category_relations')
            .select('*', { count: 'exact', head: true })
            .eq('category_id', category.id)

          return { ...category, product_count: count || 0 }
        })
      )

      return NextResponse.json({ data: categoriesWithCounts })
    }

    return NextResponse.json({ data: categories })
  } catch (error) {
    console.error('[v0] Erro ao buscar categorias:', error)
    return NextResponse.json(
      { error: 'Erro ao buscar categorias' },
      { status: 500 }
    )
  }
}

// POST - Criar nova categoria (admin)
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { nome, slug, descricao, imagem_url, ordem } = body

    if (!nome || !slug) {
      return NextResponse.json(
        { error: 'Nome e slug são obrigatórios' },
        { status: 400 }
      )
    }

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

    const { data, error } = await supabase
      .from('product_categories')
      .insert([{ nome, slug, descricao, imagem_url, ordem }])
      .select()

    if (error) throw error

    return NextResponse.json({ data })
  } catch (error) {
    console.error('[v0] Erro ao criar categoria:', error)
    return NextResponse.json(
      { error: 'Erro ao criar categoria' },
      { status: 500 }
    )
  }
}
