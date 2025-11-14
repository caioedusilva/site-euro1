-- Adicionar coluna image_url caso não exista e atualizar com imagens reais dos produtos
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS image_url TEXT;

-- Atualizar produtos com URLs de imagens reais
UPDATE public.products
SET image_url = '/camiseta-fitness-preta-masculina-oversized.jpg'
WHERE name = 'Camiseta Oversized Masculina';

UPDATE public.products
SET image_url = '/top-fitness-feminino-preto-neon.jpg'
WHERE name = 'Top Feminino Polietileno';

UPDATE public.products
SET image_url = '/macaquinho-fitness-feminino-preto.jpg'
WHERE name = 'Macaquinho Feminino Fitness';

UPDATE public.products
SET image_url = '/camiseta-fitness-feminina-preta-oversized.jpg'
WHERE name = 'Camiseta Oversized Feminina';

UPDATE public.products
SET image_url = '/camiseta-fitness-estampa-peso.jpg'
WHERE name = 'Camiseta com Estampa Fitness';

-- Adicionar comentário
COMMENT ON COLUMN public.products.image_url IS 'URL da imagem do produto armazenada em /public';
