import { createClient } from '@/lib/supabase/server'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default async function NewsPage() {
  const supabase = await createClient()

  const { data: news } = await supabase
    .from('news')
    .select('*')
    .eq('published', true)
    .order('created_at', { ascending: false })

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 p-6 md:p-10">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 text-center">
            <h1 className="text-4xl font-bold text-foreground mb-4">Blog & Notícias</h1>
            <p className="text-muted-foreground text-lg">
              Dicas de fitness, saúde, motivação e novidades sobre EUROTREINO
            </p>
          </div>

          {news && news.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {news.map(article => (
                <Card key={article.id} className="border-primary/20 hover:border-primary/50 transition-colors overflow-hidden">
                  {article.featured_image && (
                    <div className="w-full h-48 bg-secondary overflow-hidden">
                      <img
                        src={article.featured_image || "/placeholder.svg"}
                        alt={article.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <CardContent className="p-6">
                    <div className="flex gap-2 mb-3">
                      {article.category && (
                        <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">
                          {article.category}
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-2 line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                      {article.excerpt || article.content.substring(0, 100)}...
                    </p>
                    <div className="flex justify-between items-center text-xs text-muted-foreground mb-4">
                      <span>{new Date(article.created_at).toLocaleDateString('pt-BR')}</span>
                      <span>{article.author || 'EUROTREINO'}</span>
                    </div>
                    <Link href={`/news/${article.slug}`}>
                      <Button variant="ghost" className="text-primary hover:bg-primary/10">
                        Ler Artigo
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">Nenhum artigo publicado ainda</p>
              <p className="text-sm text-muted-foreground mt-2">Volte em breve para conteúdo exclusivo</p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
