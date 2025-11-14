// Simple route to validate and fix product image URLs
import { createServerClient } from '@supabase/ssr'
import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'

export async function POST(request: Request) {
  try {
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
      .select('id, name, image_url')

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    let fixed = 0
    let invalid = 0

    for (const product of products || []) {
      const url = product.image_url || ''
      const isValid = url.startsWith('http://') || url.startsWith('https://')

      if (!isValid && url.trim() !== '') {
        invalid++
        console.log(`[v0] Invalid image URL for product ${product.id}: ${url}`)
        
        // Update to empty so placeholder will be used
        await supabase
          .from('products')
          .update({ image_url: null })
          .eq('id', product.id)
        fixed++
      }
    }

    return NextResponse.json({
      success: true,
      checked: products?.length || 0,
      fixed,
      invalid,
    })
  } catch (error) {
    console.error('[v0] Product sync error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
