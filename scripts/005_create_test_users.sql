-- Criar usuarios de teste para desenvolvimento
-- IMPORTANTE: Remover em producao

-- Admin: admin_teste@eurotreino.test / Euro@1234
-- Cliente: cliente_teste@eurotreino.test / Cliente@1234

-- Criar usuario admin de teste
DO $$
DECLARE
  v_user_id uuid;
BEGIN
  -- Verificar e criar usuario admin
  IF NOT EXISTS (SELECT 1 FROM auth.users WHERE email = 'admin_teste@eurotreino.test') THEN
    INSERT INTO auth.users (
      instance_id,
      id,
      aud,
      role,
      email,
      encrypted_password,
      email_confirmed_at,
      created_at,
      updated_at,
      raw_app_meta_data,
      raw_user_meta_data
    ) VALUES (
      '00000000-0000-0000-0000-000000000000',
      gen_random_uuid(),
      'authenticated',
      'authenticated',
      'admin_teste@eurotreino.test',
      crypt('Euro@1234', gen_salt('bf')),
      NOW(),
      NOW(),
      NOW(),
      '{"provider":"email","providers":["email"]}',
      '{"name":"Admin Teste","role":"admin"}'
    )
    RETURNING id INTO v_user_id;
    
    RAISE NOTICE 'Usuario admin criado com sucesso';
  END IF;

  -- Verificar e criar usuario cliente
  IF NOT EXISTS (SELECT 1 FROM auth.users WHERE email = 'cliente_teste@eurotreino.test') THEN
    INSERT INTO auth.users (
      instance_id,
      id,
      aud,
      role,
      email,
      encrypted_password,
      email_confirmed_at,
      created_at,
      updated_at,
      raw_app_meta_data,
      raw_user_meta_data
    ) VALUES (
      '00000000-0000-0000-0000-000000000000',
      gen_random_uuid(),
      'authenticated',
      'authenticated',
      'cliente_teste@eurotreino.test',
      crypt('Cliente@1234', gen_salt('bf')),
      NOW(),
      NOW(),
      NOW(),
      '{"provider":"email","providers":["email"]}',
      '{"name":"Cliente Teste","role":"user"}'
    );
    
    RAISE NOTICE 'Usuario cliente criado com sucesso';
  END IF;
END $$;

-- Inserir perfis admin se a tabela existir
DO $$
BEGIN
  IF EXISTS (SELECT FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'admin_users') THEN
    INSERT INTO admin_users (id, role, created_at)
    SELECT id, 'admin', NOW()
    FROM auth.users
    WHERE email = 'admin_teste@eurotreino.test'
    ON CONFLICT (id) DO NOTHING;
    
    RAISE NOTICE 'Perfil admin inserido na tabela admin_users';
  END IF;
END $$;
