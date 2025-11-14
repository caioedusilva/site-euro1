'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Plus, Trash2, Edit, CheckCircle2 } from 'lucide-react'

interface Category {
  id: string
  nome: string
  slug: string
  descricao?: string
  imagem_url?: string
  ordem: number
  ativo: boolean
}

export default function AdminCategoryManager({ categories: initialCategories }: { categories: Category[] }) {
  const [categories, setCategories] = useState(initialCategories)
  const [isAdding, setIsAdding] = useState(false)
  const [formData, setFormData] = useState({
    nome: '',
    slug: '',
    descricao: '',
    imagem_url: '',
    ordem: 0
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')

    try {
      const response = await fetch('/api/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (response.ok) {
        setStatus('success')
        setMessage('Categoria adicionada com sucesso!')
        setCategories([...categories, data.data[0]])
        setFormData({ nome: '', slug: '', descricao: '', imagem_url: '', ordem: 0 })
        setIsAdding(false)
      } else {
        setStatus('error')
        setMessage(data.error || 'Erro ao adicionar categoria')
      }
    } catch (error) {
      setStatus('error')
      setMessage('Erro ao conectar com o servidor')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Deseja realmente remover esta categoria?')) return

    try {
      const response = await fetch(`/api/categories/${id}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        setCategories(categories.filter(c => c.id !== id))
        setStatus('success')
        setMessage('Categoria removida com sucesso!')
      }
    } catch (error) {
      setStatus('error')
      setMessage('Erro ao remover categoria')
    }
  }

  const generateSlug = (nome: string) => {
    return nome
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
  }

  return (
    <div className="space-y-6">
      {!isAdding && (
        <Button
          onClick={() => setIsAdding(true)}
          className="bg-neon text-black hover:bg-neon-bright"
        >
          <Plus className="h-4 w-4 mr-2" />
          Adicionar Categoria
        </Button>
      )}

      {isAdding && (
        <Card className="border-2 border-neon">
          <CardHeader>
            <CardTitle>Adicionar Nova Categoria</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="nome">Nome da Categoria</Label>
                <Input
                  id="nome"
                  required
                  value={formData.nome}
                  onChange={(e) => {
                    const nome = e.target.value
                    setFormData({ 
                      ...formData, 
                      nome,
                      slug: generateSlug(nome)
                    })
                  }}
                  className="bg-background border-border focus:border-neon"
                />
              </div>

              <div>
                <Label htmlFor="slug">Slug (URL amigável)</Label>
                <Input
                  id="slug"
                  required
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  className="bg-background border-border focus:border-neon"
                  placeholder="jaquetas"
                />
              </div>

              <div>
                <Label htmlFor="descricao">Descrição</Label>
                <Textarea
                  id="descricao"
                  value={formData.descricao}
                  onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
                  className="bg-background border-border focus:border-neon"
                />
              </div>

              <div>
                <Label htmlFor="imagem_url">URL da Imagem</Label>
                <Input
                  id="imagem_url"
                  type="url"
                  value={formData.imagem_url}
                  onChange={(e) => setFormData({ ...formData, imagem_url: e.target.value })}
                  className="bg-background border-border focus:border-neon"
                />
              </div>

              <div>
                <Label htmlFor="ordem">Ordem de Exibição</Label>
                <Input
                  id="ordem"
                  type="number"
                  value={formData.ordem}
                  onChange={(e) => setFormData({ ...formData, ordem: parseInt(e.target.value) })}
                  className="bg-background border-border focus:border-neon"
                />
              </div>

              {status === 'success' && (
                <Alert className="bg-neon/10 border-neon">
                  <CheckCircle2 className="h-4 w-4 text-neon" />
                  <AlertDescription>{message}</AlertDescription>
                </Alert>
              )}

              {status === 'error' && (
                <Alert variant="destructive">
                  <AlertDescription>{message}</AlertDescription>
                </Alert>
              )}

              <div className="flex gap-2">
                <Button
                  type="submit"
                  disabled={status === 'loading'}
                  className="bg-neon text-black hover:bg-neon-bright"
                >
                  {status === 'loading' ? 'Adicionando...' : 'Adicionar'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsAdding(false)}
                >
                  Cancelar
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4">
        <h2 className="text-2xl font-bold">Categorias Cadastradas</h2>
        {categories.length === 0 ? (
          <Card className="border-2 border-border">
            <CardContent className="p-6 text-center">
              <p className="text-muted-foreground">Nenhuma categoria cadastrada</p>
            </CardContent>
          </Card>
        ) : (
          categories.map((category) => (
            <Card key={category.id} className="border-2 border-border hover:border-neon transition">
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-2">{category.nome}</h3>
                    {category.descricao && (
                      <p className="text-sm text-muted-foreground mb-2">{category.descricao}</p>
                    )}
                    <div className="flex gap-2 flex-wrap">
                      <span className="text-xs bg-neon/20 text-neon px-2 py-1 rounded">
                        /{category.slug}
                      </span>
                      <span className="text-xs bg-secondary text-foreground px-2 py-1 rounded">
                        Ordem: {category.ordem}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded ${category.ativo ? 'bg-neon/20 text-neon' : 'bg-destructive/20 text-destructive'}`}>
                        {category.ativo ? 'Ativo' : 'Inativo'}
                      </span>
                    </div>
                  </div>
                  <Button
                    variant="destructive"
                    size="icon"
                    onClick={() => handleDelete(category.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
