-- Adicionar coluna para payment ID do Mercado Pago na tabela orders
ALTER TABLE orders 
ADD COLUMN IF NOT EXISTS mercadopago_payment_id TEXT;

-- Criar índice para melhorar performance de busca por payment_id
CREATE INDEX IF NOT EXISTS idx_orders_mercadopago_payment_id 
ON orders(mercadopago_payment_id);

-- Comentário sobre a coluna
COMMENT ON COLUMN orders.mercadopago_payment_id IS 'ID do pagamento no Mercado Pago';
