-- Tabela para armazenar vídeos do site
CREATE TABLE IF NOT EXISTS site_videos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  titulo TEXT NOT NULL,
  descricao TEXT,
  video_url TEXT NOT NULL, -- URL do vídeo (YouTube, mp4, etc)
  video_type TEXT DEFAULT 'youtube', -- 'youtube', 'mp4', 'upload'
  thumbnail_url TEXT,
  pagina TEXT NOT NULL, -- 'home', 'produto', 'blog', etc
  produto_id UUID REFERENCES products(id) ON DELETE CASCADE,
  blog_id UUID REFERENCES news(id) ON DELETE CASCADE,
  ordem INTEGER DEFAULT 0,
  ativo BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índices
CREATE INDEX IF NOT EXISTS idx_videos_pagina ON site_videos(pagina);
CREATE INDEX IF NOT EXISTS idx_videos_produto ON site_videos(produto_id);
CREATE INDEX IF NOT EXISTS idx_videos_blog ON site_videos(blog_id);
CREATE INDEX IF NOT EXISTS idx_videos_ativo ON site_videos(ativo);
