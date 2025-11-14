import { NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export async function POST(request: Request) {
  try {
    const { nome, email, telefone } = await request.json()

    // Validações
    if (!nome || !email) {
      return NextResponse.json(
        { error: 'Nome e e-mail são obrigatórios' },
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

    // Capturar IP e user agent
    const ip = request.headers.get('x-forwarded-for') || 'unknown'
    const userAgent = request.headers.get('user-agent') || 'unknown'

    // Inserir na tabela waitlist
    const { data, error } = await supabase
      .from('waitlist')
      .insert([
        {
          nome,
          email,
          telefone: telefone || null,
          ip,
          user_agent: userAgent,
        }
      ])
      .select()

    if (error) {
      console.error('[v0] Erro ao inserir na waitlist:', error)
      return NextResponse.json(
        { error: 'Erro ao processar inscrição' },
        { status: 500 }
      )
    }

    // Enviar e-mail de confirmação (placeholder para implementação futura)
    // await sendWaitlistConfirmationEmail(email, nome)

    return NextResponse.json({
      success: true,
      message: 'Inscrição realizada com sucesso!',
      data
    })
  } catch (error) {
    console.error('[v0] Erro no endpoint de waitlist:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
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
      .from('waitlist')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error

    return NextResponse.json({ data })
  } catch (error) {
    console.error('[v0] Erro ao buscar waitlist:', error)
    return NextResponse.json(
      { error: 'Erro ao buscar dados' },
      { status: 500 }
    )
  }
}
