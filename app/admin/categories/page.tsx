import { createClient } from '@/lib/supabase/server'
import AdminCategoryManager from '@/components/admin-category-manager'

export default async function AdminCategoriesPage() {
  const supabase = await createClient()

  const { data: categories } = await supabase
    .from('product_categories')
    .select('*')
    .order('ordem', { ascending: true })

  return (
    <div className="p-6 md:p-10">
      <div className="mb-8">
        <h1 className="text-4xl font-black mb-2">
          Gerenciar <span className="text-neon">Categorias</span>
        </h1>
        <p className="text-muted-foreground">
          Crie, edite e organize categorias de produtos
        </p>
      </div>

      <AdminCategoryManager categories={categories || []} />
    </div>
  )
}
