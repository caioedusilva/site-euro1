import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export async function isAdmin(userId: string): Promise<boolean> {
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

    const { data, error } = await supabase
      .from('admin_users')
      .select('role')
      .eq('id', userId)
      .single()

    if (error) return false
    return data?.role === 'admin' || data?.role === 'manager'
  } catch (error) {
    console.error('[v0] Admin check error:', error)
    return false
  }
}
