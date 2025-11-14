-- Criar tabela de variações de produtos (tamanhos, cores, etc)
CREATE TABLE IF NOT EXISTS public.product_variants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  size TEXT NOT NULL, -- PP, P, M, G, GG, XG, etc
  color TEXT, -- Opcional: preto, branco, verde, etc
  stock INTEGER NOT NULL DEFAULT 0,
  sku TEXT, -- Código único da variação
  price_adjustment DECIMAL(10, 2) DEFAULT 0.00, -- Ajuste de preço (pode ser positivo ou negativo)
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Criar índices para melhor performance
CREATE INDEX idx_product_variants_product_id ON public.product_variants(product_id);
CREATE INDEX idx_product_variants_size ON public.product_variants(size);
CREATE INDEX idx_product_variants_active ON public.product_variants(active);

-- Garantir que não haja variações duplicadas (mesmo produto + tamanho + cor)
CREATE UNIQUE INDEX idx_unique_variant ON public.product_variants(product_id, size, COALESCE(color, ''));

-- Adicionar coluna para indicar se produto usa variações
ALTER TABLE public.products 
ADD COLUMN IF NOT EXISTS has_variants BOOLEAN DEFAULT false;

-- Comentários explicativos
COMMENT ON TABLE public.product_variants IS 'Armazena variações de produtos como tamanhos e cores com estoque individual';
COMMENT ON COLUMN public.product_variants.size IS 'Tamanho do produto: PP, P, M, G, GG, XG, etc';
COMMENT ON COLUMN public.product_variants.stock IS 'Estoque disponível desta variação específica';
COMMENT ON COLUMN public.product_variants.price_adjustment IS 'Ajuste no preço base do produto (pode ser positivo ou negativo)';

-- Inserir variações para produtos existentes (tamanhos padrão brasileiros)
INSERT INTO public.product_variants (product_id, size, stock, active)
SELECT 
  id as product_id,
  size,
  CASE 
    WHEN size IN ('M', 'G') THEN 50 -- Tamanhos mais vendidos
    WHEN size IN ('P', 'GG') THEN 30
    ELSE 20
  END as stock,
  true as active
FROM public.products
CROSS JOIN (
  VALUES ('PP'), ('P'), ('M'), ('G'), ('GG'), ('XG')
) AS sizes(size)
ON CONFLICT DO NOTHING;

-- Marcar produtos como tendo variações
UPDATE public.products SET has_variants = true WHERE id IN (
  SELECT DISTINCT product_id FROM public.product_variants
);

-- Criar trigger para atualizar updated_at
CREATE OR REPLACE FUNCTION update_product_variants_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_product_variants_timestamp
BEFORE UPDATE ON public.product_variants
FOR EACH ROW
EXECUTE FUNCTION update_product_variants_updated_at();

-- Inserir configuração de alerta de estoque baixo
CREATE TABLE IF NOT EXISTS public.stock_alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  variant_id UUID REFERENCES public.product_variants(id) ON DELETE CASCADE,
  product_id UUID REFERENCES public.products(id) ON DELETE CASCADE,
  threshold INTEGER DEFAULT 5, -- Alerta quando estoque menor que isso
  notified BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_stock_alerts_variant ON public.stock_alerts(variant_id);
CREATE INDEX idx_stock_alerts_product ON public.stock_alerts(product_id);
