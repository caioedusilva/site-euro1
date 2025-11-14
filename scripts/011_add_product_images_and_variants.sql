-- Add professional images to existing products and create size variants
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&h=800&fit=crop' WHERE id = (SELECT id FROM products WHERE name ILIKE '%Oversized Masculina%' LIMIT 1);

UPDATE products SET image_url = 'https://images.unsplash.com/photo-1506629082632-33565a1697ce?w=800&h=800&fit=crop' WHERE id = (SELECT id FROM products WHERE name ILIKE '%Top Feminino%' LIMIT 1);

UPDATE products SET image_url = 'https://images.unsplash.com/photo-1475621681699-843d29c9d2de?w=800&h=800&fit=crop' WHERE id = (SELECT id FROM products WHERE name ILIKE '%Macaquinho%' LIMIT 1);

UPDATE products SET image_url = 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=800&fit=crop' WHERE id = (SELECT id FROM products WHERE name ILIKE '%Estampada%' LIMIT 1);

UPDATE products SET image_url = 'https://images.unsplash.com/photo-1618886673667-6a12b7bf2bf0?w=800&h=800&fit=crop' WHERE id = (SELECT id FROM products WHERE name ILIKE '%Oversized Feminina%' LIMIT 1);

-- Insert size variants (P, M, G, G1, G2) for each product with stock
INSERT INTO product_variants (product_id, size, stock, color, active, created_at, updated_at)
SELECT id, 'P', 15, 'Preto', true, NOW(), NOW() FROM products WHERE stock > 0
ON CONFLICT DO NOTHING;

INSERT INTO product_variants (product_id, size, stock, color, active, created_at, updated_at)
SELECT id, 'M', 20, 'Preto', true, NOW(), NOW() FROM products WHERE stock > 0
ON CONFLICT DO NOTHING;

INSERT INTO product_variants (product_id, size, stock, color, active, created_at, updated_at)
SELECT id, 'G', 18, 'Preto', true, NOW(), NOW() FROM products WHERE stock > 0
ON CONFLICT DO NOTHING;

INSERT INTO product_variants (product_id, size, stock, color, active, created_at, updated_at)
SELECT id, 'G1', 12, 'Preto', true, NOW(), NOW() FROM products WHERE stock > 0
ON CONFLICT DO NOTHING;

INSERT INTO product_variants (product_id, size, stock, color, active, created_at, updated_at)
SELECT id, 'G2', 10, 'Preto', true, NOW(), NOW() FROM products WHERE stock > 0
ON CONFLICT DO NOTHING;
