-- Adicionar campos de frete à tabela de pedidos
ALTER TABLE orders
ADD COLUMN IF NOT EXISTS shipping_service VARCHAR(20),
ADD COLUMN IF NOT EXISTS shipping_price DECIMAL(10, 2) DEFAULT 0,
ADD COLUMN IF NOT EXISTS shipping_days INTEGER;

-- Comentários para documentação
COMMENT ON COLUMN orders.shipping_service IS 'Serviço de frete escolhido (PAC, SEDEX, etc)';
COMMENT ON COLUMN orders.shipping_price IS 'Valor do frete em reais';
COMMENT ON COLUMN orders.shipping_days IS 'Prazo de entrega em dias úteis';
