import { createClient } from '@/lib/supabase/server'
import AdminExportManager from '@/components/admin-export-manager'

export default async function AdminExportsPage() {
  const supabase = await createClient()

  return (
    <div className="p-6 md:p-10">
      <div className="mb-8">
        <h1 className="text-4xl font-black mb-2">
          <span className="text-neon">Exportações</span>
        </h1>
        <p className="text-muted-foreground">
          Exporte relatórios em Excel ou XML
        </p>
      </div>

      <AdminExportManager />
    </div>
  )
}
