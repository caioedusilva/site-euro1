import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Plus, Edit2 } from 'lucide-react'

export default async function AdminPromotions() {
  const supabase = await createClient()

  const { data: promotions } = await supabase
    .from('promotions')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="p-6 md:p-10">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Gerenciar Promoções</h1>
          <p className="text-muted-foreground mt-1">Total: {promotions?.length || 0} promoções</p>
        </div>
        <Link href="/admin/promotions/new">
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Plus className="h-4 w-4 mr-2" />
            Nova Promoção
          </Button>
        </Link>
      </div>

      <div className="space-y-4">
        {promotions?.map(promo => (
          <Card key={promo.id} className="border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">{promo.title}</h3>
                  <p className="text-sm text-muted-foreground">{promo.description}</p>
                  <div className="flex gap-4 mt-2 text-sm">
                    <span>Código: <span className="font-mono font-bold">{promo.code}</span></span>
                    <span>Desconto: <span className="font-bold text-primary">
                      {promo.discount_value}{promo.discount_type === 'percentage' ? '%' : ' R$'}
                    </span></span>
                    <span>Usos: {promo.used_count}/{promo.max_uses || '∞'}</span>
                  </div>
                </div>
                <Link href={`/admin/promotions/${promo.id}/edit`}>
                  <Button size="sm" variant="outline">
                    <Edit2 className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
