import { NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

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
      .from('social_proof_config')
      .select('*')
      .single()

    if (error) {
      // Retornar configuração padrão se não existir
      return NextResponse.json({
        enabled: false,
        frequency: 30,
        duration: 5,
        messages: [],
        names: []
      })
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error('[v0] Erro ao buscar configuração:', error)
    return NextResponse.json({
      enabled: false,
      frequency: 30,
      duration: 5,
      messages: [],
      names: []
    })
  }
}
