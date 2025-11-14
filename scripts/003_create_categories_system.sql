-- Criar tabela de categorias/tópicos de produtos
CREATE TABLE IF NOT EXISTS product_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  descricao TEXT,
  imagem_url TEXT,
  ordem INTEGER DEFAULT 0,
  ativo BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de relacionamento produtos-categorias (muitos para muitos)
CREATE TABLE IF NOT EXISTS product_category_relations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  category_id UUID NOT NULL REFERENCES product_categories(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(product_id, category_id)
);

-- Índices para performance
CREATE INDEX IF NOT EXISTS idx_categories_slug ON product_categories(slug);
CREATE INDEX IF NOT EXISTS idx_categories_ativo ON product_categories(ativo);
CREATE INDEX IF NOT EXISTS idx_product_category_relations_product ON product_category_relations(product_id);
CREATE INDEX IF NOT EXISTS idx_product_category_relations_category ON product_category_relations(category_id);

-- Inserir categorias padrão
INSERT INTO product_categories (nome, slug, descricao, ordem) VALUES
  ('Jaquetas', 'jaquetas', 'Jaquetas fitness de alta performance', 1),
  ('Camisetas', 'camisetas', 'Camisetas oversized e tradicionais', 2),
  ('Tops', 'tops', 'Tops femininos para treino', 3),
  ('Macaquinhos', 'macaquinhos', 'Macaquinhos femininos fitness', 4),
  ('Calças', 'calcas', 'Calças e leggings para treino', 5),
  ('Shorts', 'shorts', 'Shorts masculinos e femininos', 6)
ON CONFLICT (slug) DO NOTHING;
