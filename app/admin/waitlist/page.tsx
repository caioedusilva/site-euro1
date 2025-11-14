import { createClient } from '@/lib/supabase/server'
import AdminWaitlistManager from '@/components/admin-waitlist-manager'

export default async function AdminWaitlistPage() {
  const supabase = await createClient()

  const { data: waitlist } = await supabase
    .from('waitlist')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="p-6 md:p-10">
      <div className="mb-8">
        <h1 className="text-4xl font-black mb-2">
          Lista de <span className="text-neon">Espera</span>
        </h1>
        <p className="text-muted-foreground">
          Gerencie inscrições e exporte dados da lista de espera
        </p>
      </div>

      <AdminWaitlistManager waitlist={waitlist || []} />
    </div>
  )
}
