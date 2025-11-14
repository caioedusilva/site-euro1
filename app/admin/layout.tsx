import { createClient } from '@/lib/supabase/server'
import { getAdminUser } from '@/lib/supabase/admin-auth'
import { redirect } from 'next/navigation'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { LayoutDashboard, Package, ShoppingCart, Percent, Gift, Newspaper, Tag, Megaphone, Users, Video, FileSpreadsheet, Truck, Settings } from 'lucide-react'

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    console.log('[v0] Admin Layout: No user session, redirecting to /admin/auth/login')
    redirect('/admin/auth/login')
  }

  console.log('[v0] Admin Layout: Checking admin role for user:', user.id)

  const adminUser = await getAdminUser(user.id)

  if (!adminUser) {
    console.log('[v0] Admin Layout: User not found in admin_users table')
    await supabase.auth.signOut()
    redirect('/admin/auth/login')
  }

  if (adminUser.role !== 'admin' && adminUser.role !== 'manager') {
    console.log('[v0] Admin Layout: Invalid role:', adminUser.role)
    await supabase.auth.signOut()
    redirect('/admin/auth/login')
  }

  console.log('[v0] Admin Layout: User authorized as:', adminUser.role)

  const adminMenuItems = [
    { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/products', label: 'Produtos', icon: Package },
    { href: '/admin/orders', label: 'Pedidos', icon: ShoppingCart },
    { href: '/admin/categories', label: 'Categorias', icon: Tag },
    { href: '/admin/promotions', label: 'Promoções', icon: Percent },
    { href: '/admin/points', label: 'Pontos', icon: Gift },
    { href: '/admin/news', label: 'Notícias', icon: Newspaper },
    { href: '/admin/waitlist', label: 'Lista de Espera', icon: Users },
    { href: '/admin/social-proof', label: 'Pop-ups Prova Social', icon: Megaphone },
    { href: '/admin/videos', label: 'Vídeos', icon: Video },
    { href: '/admin/shipping', label: 'Frete', icon: Truck },
    { href: '/admin/exports', label: 'Exportações', icon: FileSpreadsheet },
    { href: '/admin/settings', label: 'Configurações', icon: Settings },
  ]

  return (
    <div className="flex gap-0 min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="w-64 bg-card border-r border-border p-6 hidden md:flex flex-col overflow-y-auto">
        <Link href="/" className="mb-8">
          <div className="text-2xl font-bold text-neon">ET</div>
          <div className="text-xs text-muted-foreground font-bold">EUROTREINO ADMIN</div>
        </Link>

        <nav className="space-y-1 flex-1">
          {adminMenuItems.map(item => {
            const Icon = item.icon
            return (
              <Link key={item.href} href={item.href}>
                <Button
                  variant="ghost"
                  className="w-full justify-start text-left hover:bg-neon/10 hover:text-neon"
                >
                  <Icon className="h-4 w-4 mr-2" />
                  {item.label}
                </Button>
              </Link>
            )
          })}
        </nav>

        <div className="space-y-2 border-t border-border pt-4">
          <Link href="/dashboard">
            <Button variant="outline" className="w-full justify-start border-border hover:border-neon hover:bg-neon/10">
              Voltar para Cliente
            </Button>
          </Link>
          <form action="/auth/logout" method="POST">
            <Button type="submit" variant="destructive" className="w-full justify-start">
              Sair
            </Button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  )
}
