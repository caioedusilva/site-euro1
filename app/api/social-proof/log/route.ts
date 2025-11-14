import { NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export async function POST(request: Request) {
  try {
    const { message } = await request.json()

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

    await supabase
      .from('social_proof_logs')
      .insert([{ message }])

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('[v0] Erro ao registrar log:', error)
    return NextResponse.json(
      { error: 'Erro ao registrar' },
      { status: 500 }
    )
  }
}
