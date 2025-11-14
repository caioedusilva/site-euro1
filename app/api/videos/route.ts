import { NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

// GET - Listar vídeos
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const pagina = searchParams.get('pagina')
    const produtoId = searchParams.get('produto_id')
    const blogId = searchParams.get('blog_id')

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
      .from('site_videos')
      .select('*')
      .eq('ativo', true)
      .order('ordem', { ascending: true })

    if (pagina) query = query.eq('pagina', pagina)
    if (produtoId) query = query.eq('produto_id', produtoId)
    if (blogId) query = query.eq('blog_id', blogId)

    const { data, error } = await query

    if (error) throw error

    return NextResponse.json({ data })
  } catch (error) {
    console.error('[v0] Erro ao buscar vídeos:', error)
    return NextResponse.json(
      { error: 'Erro ao buscar vídeos' },
      { status: 500 }
    )
  }
}

// POST - Adicionar vídeo (admin)
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { titulo, descricao, video_url, video_type, thumbnail_url, pagina, produto_id, blog_id, ordem } = body

    if (!titulo || !video_url || !pagina) {
      return NextResponse.json(
        { error: 'Título, URL do vídeo e página são obrigatórios' },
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
      .from('site_videos')
      .insert([{
        titulo,
        descricao,
        video_url,
        video_type: video_type || 'youtube',
        thumbnail_url,
        pagina,
        produto_id,
        blog_id,
        ordem: ordem || 0
      }])
      .select()

    if (error) throw error

    return NextResponse.json({ data })
  } catch (error) {
    console.error('[v0] Erro ao adicionar vídeo:', error)
    return NextResponse.json(
      { error: 'Erro ao adicionar vídeo' },
      { status: 500 }
    )
  }
}
