'use client'

import { useState } from 'react'
import { Play } from 'lucide-react'

interface VideoPlayerProps {
  videoUrl: string
  videoType: 'youtube' | 'mp4' | 'upload'
  titulo: string
  thumbnailUrl?: string
}

export default function VideoPlayer({ videoUrl, videoType, titulo, thumbnailUrl }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)

  const getYoutubeEmbedUrl = (url: string) => {
    const videoId = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/)?.[1]
    return videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=1` : url
  }

  const renderVideo = () => {
    if (videoType === 'youtube') {
      if (!isPlaying && thumbnailUrl) {
        return (
          <div className="relative w-full h-full cursor-pointer group" onClick={() => setIsPlaying(true)}>
            <img
              src={thumbnailUrl || "/placeholder.svg"}
              alt={titulo}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center group-hover:bg-black/60 transition">
              <div className="bg-neon rounded-full p-4 group-hover:scale-110 transition-transform">
                <Play className="h-8 w-8 text-black fill-black" />
              </div>
            </div>
          </div>
        )
      }

      return (
        <iframe
          src={getYoutubeEmbedUrl(videoUrl)}
          title={titulo}
          className="w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      )
    }

    if (videoType === 'mp4' || videoType === 'upload') {
      return (
        <video
          controls
          className="w-full h-full"
          poster={thumbnailUrl}
        >
          <source src={videoUrl} type="video/mp4" />
          Seu navegador não suporta vídeos.
        </video>
      )
    }

    return null
  }

  return (
    <div className="relative w-full h-full bg-black rounded-lg overflow-hidden">
      {renderVideo()}
    </div>
  )
}
