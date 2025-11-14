import { createClient } from '@/lib/supabase/server'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Plus, Edit2 } from 'lucide-react'

export default async function AdminNews() {
  const supabase = await createClient()

  const { data: news } = await supabase
    .from('news')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="p-6 md:p-10">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Gerenciar Notícias</h1>
          <p className="text-muted-foreground mt-1">Total: {news?.length || 0} artigos</p>
        </div>
        <Link href="/admin/news/new">
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Plus className="h-4 w-4 mr-2" />
            Novo Artigo
          </Button>
        </Link>
      </div>

      <div className="space-y-4">
        {news?.map(article => (
          <Card key={article.id} className="border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground text-lg">{article.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mt-2">{article.content}</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    Publicado em {new Date(article.created_at).toLocaleDateString('pt-BR')}
                  </p>
                </div>
                <Link href={`/admin/news/${article.id}/edit`}>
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
