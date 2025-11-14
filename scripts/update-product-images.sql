-- Script para atualizar URLs de imagens dos produtos
UPDATE products 
SET image_url = '/images/img-20251113-142720.png'
WHERE name LIKE '%Oversized Masculina%' OR name LIKE '%Estampada%' OR name LIKE '%Camiseta%Homem%';

UPDATE products 
SET image_url = '/images/1763052946258.png'
WHERE name LIKE '%Top Feminino%' OR name LIKE '%Top%Fitness%';

UPDATE products 
SET image_url = '/images/1763052205805.png'
WHERE name LIKE '%Macaquinho%';

UPDATE products 
SET image_url = '/images/1763053067113.png'
WHERE name LIKE '%Oversized Feminina%' OR name LIKE '%Camiseta%Feminina%';

-- Verificar se as imagens foram atualizadas
SELECT id, name, image_url FROM products WHERE image_url IS NOT NULL AND image_url != '';
