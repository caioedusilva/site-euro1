-- Tabela para armazenar sugestões de usuários logados
CREATE TABLE IF NOT EXISTS suggestions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  name TEXT NOT NULL,
  suggestion_type TEXT NOT NULL, -- 'website' ou 'clothing'
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  status TEXT DEFAULT 'pending', -- pending, reviewed, implemented
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Habilitar RLS
ALTER TABLE suggestions ENABLE ROW LEVEL SECURITY;

-- Política para usuários verem apenas suas sugestões
CREATE POLICY "Users can view their own suggestions"
  ON suggestions FOR SELECT
  USING (auth.uid() = user_id);

-- Política para usuários inserirem suas sugestões
CREATE POLICY "Users can insert their own suggestions"
  ON suggestions FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Política para usuários atualizarem suas sugestões
CREATE POLICY "Users can update their own suggestions"
  ON suggestions FOR UPDATE
  USING (auth.uid() = user_id);

-- Índices para performance
CREATE INDEX IF NOT EXISTS suggestions_user_id_idx ON suggestions(user_id);
CREATE INDEX IF NOT EXISTS suggestions_created_at_idx ON suggestions(created_at DESC);
CREATE INDEX IF NOT EXISTS suggestions_status_idx ON suggestions(status);

-- Trigger para atualizar updated_at
CREATE OR REPLACE FUNCTION update_suggestions_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER suggestions_updated_at_trigger
BEFORE UPDATE ON suggestions
FOR EACH ROW
EXECUTE FUNCTION update_suggestions_updated_at();
