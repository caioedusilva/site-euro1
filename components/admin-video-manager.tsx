'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Plus, Trash2, Edit, CheckCircle2 } from 'lucide-react'

interface Video {
  id: string
  titulo: string
  descricao?: string
  video_url: string
  video_type: string
  thumbnail_url?: string
  pagina: string
  ordem: number
  ativo: boolean
}

interface AdminVideoManagerProps {
  videos: Video[]
}

export default function AdminVideoManager({ videos: initialVideos }: AdminVideoManagerProps) {
  const [videos, setVideos] = useState(initialVideos)
  const [isAdding, setIsAdding] = useState(false)
  const [formData, setFormData] = useState({
    titulo: '',
    descricao: '',
    video_url: '',
    video_type: 'youtube',
    thumbnail_url: '',
    pagina: 'home',
    ordem: 0
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')

    try {
      const response = await fetch('/api/videos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (response.ok) {
        setStatus('success')
        setMessage('Vídeo adicionado com sucesso!')
        setVideos([...videos, data.data[0]])
        setFormData({
          titulo: '',
          descricao: '',
          video_url: '',
          video_type: 'youtube',
          thumbnail_url: '',
          pagina: 'home',
          ordem: 0
        })
        setIsAdding(false)
      } else {
        setStatus('error')
        setMessage(data.error || 'Erro ao adicionar vídeo')
      }
    } catch (error) {
      setStatus('error')
      setMessage('Erro ao conectar com o servidor')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Deseja realmente remover este vídeo?')) return

    try {
      const response = await fetch(`/api/videos/${id}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        setVideos(videos.filter(v => v.id !== id))
        setStatus('success')
        setMessage('Vídeo removido com sucesso!')
      }
    } catch (error) {
      setStatus('error')
      setMessage('Erro ao remover vídeo')
    }
  }

  return (
    <div className="space-y-6">
      {/* Add Video Button */}
      {!isAdding && (
        <Button
          onClick={() => setIsAdding(true)}
          className="bg-neon text-black hover:bg-neon-bright"
        >
          <Plus className="h-4 w-4 mr-2" />
          Adicionar Vídeo
        </Button>
      )}

      {/* Add Video Form */}
      {isAdding && (
        <Card className="border-2 border-neon">
          <CardHeader>
            <CardTitle>Adicionar Novo Vídeo</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="titulo">Título</Label>
                <Input
                  id="titulo"
                  required
                  value={formData.titulo}
                  onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
                  className="bg-background border-border focus:border-neon"
                />
              </div>

              <div>
                <Label htmlFor="descricao">Descrição (opcional)</Label>
                <Textarea
                  id="descricao"
                  value={formData.descricao}
                  onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
                  className="bg-background border-border focus:border-neon"
                />
              </div>

              <div>
                <Label htmlFor="video_type">Tipo de Vídeo</Label>
                <Select
                  value={formData.video_type}
                  onValueChange={(value) => setFormData({ ...formData, video_type: value })}
                >
                  <SelectTrigger className="bg-background border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="youtube">YouTube</SelectItem>
                    <SelectItem value="mp4">MP4 (Link)</SelectItem>
                    <SelectItem value="upload">Upload</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="video_url">URL do Vídeo</Label>
                <Input
                  id="video_url"
                  required
                  type="url"
                  placeholder="https://youtube.com/watch?v=... ou https://exemplo.com/video.mp4"
                  value={formData.video_url}
                  onChange={(e) => setFormData({ ...formData, video_url: e.target.value })}
                  className="bg-background border-border focus:border-neon"
                />
              </div>

              <div>
                <Label htmlFor="thumbnail_url">URL da Thumbnail (opcional)</Label>
                <Input
                  id="thumbnail_url"
                  type="url"
                  value={formData.thumbnail_url}
                  onChange={(e) => setFormData({ ...formData, thumbnail_url: e.target.value })}
                  className="bg-background border-border focus:border-neon"
                />
              </div>

              <div>
                <Label htmlFor="pagina">Página</Label>
                <Select
                  value={formData.pagina}
                  onValueChange={(value) => setFormData({ ...formData, pagina: value })}
                >
                  <SelectTrigger className="bg-background border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="home">Home</SelectItem>
                    <SelectItem value="produto">Produto</SelectItem>
                    <SelectItem value="blog">Blog</SelectItem>
                    <SelectItem value="sobre">Sobre</SelectItem>
                  </SelectContent>
                </Select>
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
                  {status === 'loading' ? 'Adicionando...' : 'Adicionar Vídeo'}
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

      {/* Videos List */}
      <div className="grid gap-4">
        <h2 className="text-2xl font-bold">Vídeos Cadastrados</h2>
        {videos.length === 0 ? (
          <Card className="border-2 border-border">
            <CardContent className="p-6 text-center">
              <p className="text-muted-foreground">Nenhum vídeo cadastrado ainda</p>
            </CardContent>
          </Card>
        ) : (
          videos.map((video) => (
            <Card key={video.id} className="border-2 border-border hover:border-neon transition">
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-2">{video.titulo}</h3>
                    {video.descricao && (
                      <p className="text-sm text-muted-foreground mb-2">{video.descricao}</p>
                    )}
                    <div className="flex gap-2 flex-wrap">
                      <span className="text-xs bg-neon/20 text-neon px-2 py-1 rounded">
                        {video.pagina}
                      </span>
                      <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">
                        {video.video_type}
                      </span>
                      <span className="text-xs bg-secondary text-foreground px-2 py-1 rounded">
                        Ordem: {video.ordem}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2 truncate">
                      URL: {video.video_url}
                    </p>
                  </div>
                  <Button
                    variant="destructive"
                    size="icon"
                    onClick={() => handleDelete(video.id)}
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
