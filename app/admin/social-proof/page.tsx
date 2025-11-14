import { createClient } from '@/lib/supabase/server'
import AdminSocialProofManager from '@/components/admin-social-proof-manager'

export default async function AdminSocialProofPage() {
  const supabase = await createClient()

  const { data: config } = await supabase
    .from('social_proof_config')
    .select('*')
    .single()

  const { data: logs } = await supabase
    .from('social_proof_logs')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(100)

  return (
    <div className="p-6 md:p-10">
      <div className="mb-8">
        <h1 className="text-4xl font-black mb-2">
          Pop-ups de <span className="text-neon">Prova Social</span>
        </h1>
        <p className="text-muted-foreground">
          Configure mensagens automáticas de vendas e visualize estatísticas
        </p>
      </div>

      <AdminSocialProofManager config={config} logs={logs || []} />
    </div>
  )
}
