import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'

export default async function AdminOrders() {
  const supabase = await createClient()

  const { data: orders } = await supabase
    .from('orders')
    .select(`
      *,
      order_items (
        quantity,
        price,
        products (name)
      )
    `)
    .order('created_at', { ascending: false })
    .limit(50)

  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      completed: 'bg-green-100 text-green-800',
      pending: 'bg-yellow-100 text-yellow-800',
      cancelled: 'bg-red-100 text-red-800',
      shipped: 'bg-blue-100 text-blue-800',
    }
    return variants[status] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="p-6 md:p-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Gerenciar Pedidos</h1>
        <p className="text-muted-foreground mt-1">Total: {orders?.length || 0} pedidos</p>
      </div>

      <div className="space-y-4">
        {orders?.map(order => (
          <Card key={order.id} className="border-primary/20">
            <CardContent className="p-6">
              <div className="grid md:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Pedido</p>
                  <p className="font-bold text-foreground">{order.id.slice(0, 8)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Cliente</p>
                  <p className="font-semibold">{order.first_name} {order.last_name}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total</p>
                  <p className="font-bold text-primary">R$ {order.total_price?.toFixed(2)}</p>
                </div>
                <div className="flex items-end gap-2">
                  <Badge className={getStatusBadge(order.status)}>
                    {order.status}
                  </Badge>
                  <Link href={`/admin/orders/${order.id}`}>
                    <button className="text-sm text-primary hover:underline">
                      Detalhes
                    </button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
