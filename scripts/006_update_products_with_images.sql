-- Atualizar produtos existentes com URLs de imagens placeholder
UPDATE public.products
SET image_url = '/placeholder.svg?height=600&width=600&query=' || REPLACE(name, ' ', '+')
WHERE image_url IS NULL OR image_url = '';

-- Adicionar comentário explicativo
COMMENT ON COLUMN public.products.image_url IS 'URL da imagem do produto. Pode ser um caminho local, URL externa ou placeholder';
