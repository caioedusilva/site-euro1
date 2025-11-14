import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export async function GET(request: Request) {
  const cookieStore = await cookies()
  
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
      },
    }
  )

  const { data: products, error } = await supabase
    .from('products')
    .select(`
      *,
      variants: product_variants(id, size, stock, color, price_adjustment)
    `)
    .eq('active', true)

  if (error) {
    return Response.json({ error: error.message }, { status: 500 })
  }

  return Response.json(products)
}
