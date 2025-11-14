-- Removida referência a coluna updated_at que não existe na tabela admin_users
-- Script para garantir que o usuário admin seja inserido corretamente na tabela admin_users

DO $$
DECLARE
  v_admin_id uuid;
BEGIN
  -- Buscar o ID do usuário admin de teste
  SELECT id INTO v_admin_id FROM auth.users WHERE email = 'admin_teste@eurotreino.test' LIMIT 1;

  IF v_admin_id IS NOT NULL THEN
    -- Inserir na tabela admin_users se não existir
    INSERT INTO admin_users (id, role, created_at)
    VALUES (v_admin_id, 'admin', NOW())
    ON CONFLICT (id) DO UPDATE SET role = 'admin';
  END IF;
END $$;
