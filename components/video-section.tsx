'use client'

import { useEffect, useState } from 'react'
import VideoPlayer from './video-player'

interface Video {
  id: string
  titulo: string
  descricao?: string
  video_url: string
  video_type: 'youtube' | 'mp4' | 'upload'
  thumbnail_url?: string
}

interface VideoSectionProps {
  pagina: string
  produtoId?: string
  blogId?: string
}

export default function VideoSection({ pagina, produtoId, blogId }: VideoSectionProps) {
  const [videos, setVideos] = useState<Video[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        let url = `/api/videos?pagina=${pagina}`
        if (produtoId) url += `&produto_id=${produtoId}`
        if (blogId) url += `&blog_id=${blogId}`

        const response = await fetch(url)
        const data = await response.json()
        setVideos(data.data || [])
      } catch (error) {
        console.error('[v0] Erro ao carregar vídeos:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchVideos()
  }, [pagina, produtoId, blogId])

  if (loading) {
    return (
      <div className="animate-pulse">
        <div className="bg-card h-64 rounded-lg" />
      </div>
    )
  }

  if (videos.length === 0) return null

  return (
    <section className="space-y-6">
      {videos.length === 1 ? (
        <div className="w-full h-96">
          <VideoPlayer
            videoUrl={videos[0].video_url}
            videoType={videos[0].video_type}
            titulo={videos[0].titulo}
            thumbnailUrl={videos[0].thumbnail_url}
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {videos.map((video) => (
            <div key={video.id} className="space-y-2">
              <div className="h-64">
                <VideoPlayer
                  videoUrl={video.video_url}
                  videoType={video.video_type}
                  titulo={video.titulo}
                  thumbnailUrl={video.thumbnail_url}
                />
              </div>
              <div>
                <h3 className="font-bold text-foreground">{video.titulo}</h3>
                {video.descricao && (
                  <p className="text-sm text-muted-foreground">{video.descricao}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
