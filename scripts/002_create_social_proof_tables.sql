-- Tabela de configuração dos pop-ups de prova social
CREATE TABLE IF NOT EXISTS social_proof_config (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  enabled BOOLEAN DEFAULT false,
  frequency INTEGER DEFAULT 30, -- segundos entre cada pop-up
  duration INTEGER DEFAULT 5, -- duração em segundos
  messages JSONB DEFAULT '[]', -- array de mensagens template
  names JSONB DEFAULT '[]', -- array de nomes fictícios
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Inserir configuração padrão
INSERT INTO social_proof_config (enabled, frequency, duration, messages, names)
VALUES (
  false,
  30,
  5,
  '["{{name}} acabou de comprar {{product}}", "{{name}} adicionou {{product}} ao carrinho", "{{name}} está visualizando {{product}}"]'::jsonb,
  '["João Silva", "Maria Santos", "Pedro Oliveira", "Ana Costa", "Carlos Souza", "Juliana Lima", "Rafael Alves", "Fernanda Rocha"]'::jsonb
)
ON CONFLICT DO NOTHING;

-- Tabela de logs dos pop-ups exibidos
CREATE TABLE IF NOT EXISTS social_proof_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índice para relatórios por data
CREATE INDEX IF NOT EXISTS idx_social_proof_logs_created_at ON social_proof_logs(created_at DESC);
