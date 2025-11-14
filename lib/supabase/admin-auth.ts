import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

/**
 * Check if user is admin and return admin role
 * Handles both synchronous and asynchronous Supabase calls
 */
export async function getAdminUser(userId: string) {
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

    // Query admin_users table with timeout
    const { data, error } = await Promise.race([
      supabase
        .from('admin_users')
        .select('role')
        .eq('id', userId),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Admin query timeout')), 5000)
      ),
    ]) as any

    if (error) {
      console.error('[v0] Admin query error:', error)
      return null
    }

    // Supabase returns array, get first element
    return data && data.length > 0 ? data[0] : null
  } catch (error) {
    console.error('[v0] Admin fetch error:', error)
    return null
  }
}

export async function isAdminUser(userId: string): Promise<boolean> {
  const adminUser = await getAdminUser(userId)
  return adminUser?.role === 'admin' || adminUser?.role === 'manager'
}
