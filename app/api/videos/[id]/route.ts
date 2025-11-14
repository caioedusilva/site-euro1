import { NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

// PUT - Atualizar vídeo
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()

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
      .update({ ...body, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()

    if (error) throw error

    return NextResponse.json({ data })
  } catch (error) {
    console.error('[v0] Erro ao atualizar vídeo:', error)
    return NextResponse.json(
      { error: 'Erro ao atualizar vídeo' },
      { status: 500 }
    )
  }
}

// DELETE - Remover vídeo
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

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

    const { error } = await supabase
      .from('site_videos')
      .delete()
      .eq('id', id)

    if (error) throw error

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('[v0] Erro ao deletar vídeo:', error)
    return NextResponse.json(
      { error: 'Erro ao deletar vídeo' },
      { status: 500 }
    )
  }
}
