import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Header from '@/components/header'
import Footer from '@/components/footer'
import HomeButton from '@/components/home-button'
import AdminVideoManager from '@/components/admin-video-manager'

export default async function AdminVideosPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  // Verificar se é admin
  const { data: adminUser } = await supabase
    .from('users')
    .select('role')
    .eq('id', user.id)
    .single()

  if (!adminUser || adminUser.role !== 'admin') {
    redirect('/dashboard')
  }

  const { data: videos } = await supabase
    .from('site_videos')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-black mb-2">
              Gerenciar <span className="text-neon">Vídeos</span>
            </h1>
            <p className="text-muted-foreground">
              Adicione, edite ou remova vídeos das páginas do site
            </p>
          </div>

          <AdminVideoManager videos={videos || []} />
        </div>
      </main>
      <Footer />
      <HomeButton />
    </>
  )
}
