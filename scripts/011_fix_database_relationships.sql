-- Fix database relationships and admin user setup

-- 1. ENSURE ADMIN USER EXISTS IN AUTH
DO $$
DECLARE
  v_admin_id uuid;
BEGIN
  -- Create admin user if it doesn't exist
  IF NOT EXISTS (SELECT 1 FROM auth.users WHERE email = 'admin_teste@eurotreino.test') THEN
    INSERT INTO auth.users (
      instance_id,
      id,
      aud,
      role,
      email,
      encrypted_password,
      email_confirmed_at,
      raw_app_meta_data,
      raw_user_meta_data,
      created_at,
      updated_at
    ) VALUES (
      '00000000-0000-0000-0000-000000000000',
      gen_random_uuid(),
      'authenticated',
      'authenticated',
      'admin_teste@eurotreino.test',
      crypt('Euro@1234', gen_salt('bf')),
      NOW(),
      '{"provider":"email","providers":["email"]}'::jsonb,
      '{"name":"Admin Teste"}'::jsonb,
      NOW(),
      NOW()
    )
    RETURNING id INTO v_admin_id;
    
    RAISE NOTICE 'Admin user created: %', v_admin_id;
  ELSE
    SELECT id INTO v_admin_id FROM auth.users WHERE email = 'admin_teste@eurotreino.test' LIMIT 1;
    RAISE NOTICE 'Admin user already exists: %', v_admin_id;
  END IF;

  -- 2. ENSURE ADMIN PROFILE EXISTS
  IF NOT EXISTS (SELECT 1 FROM profiles WHERE id = v_admin_id) THEN
    INSERT INTO profiles (id, email, first_name, last_name, created_at, updated_at)
    VALUES (v_admin_id, 'admin_teste@eurotreino.test', 'Admin', 'Teste', NOW(), NOW())
    ON CONFLICT (id) DO NOTHING;
    
    RAISE NOTICE 'Admin profile created';
  END IF;

  -- 3. ENSURE ADMIN ROLE EXISTS
  INSERT INTO admin_users (id, role, created_at)
  VALUES (v_admin_id, 'admin', NOW())
  ON CONFLICT (id) DO UPDATE SET role = 'admin';
  
  RAISE NOTICE 'Admin role ensured: admin';
END $$;

-- 2. ADD MISSING PROFILE REFERENCE TO CUSTOMER_POINTS
-- Check if relationship exists and add if missing
DO $$
BEGIN
  -- Add user profile relationship to customer_points if missing
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.referential_constraints 
    WHERE constraint_name = 'customer_points_user_id_fkey'
  ) THEN
    ALTER TABLE customer_points 
    ADD CONSTRAINT customer_points_user_id_fkey 
    FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
    
    RAISE NOTICE 'Added foreign key constraint to customer_points';
  END IF;
END $$;

-- 3. CREATE INDEX FOR CUSTOMER_POINTS LOOKUPS (already exists, but ensure)
CREATE INDEX IF NOT EXISTS idx_customer_points_user_id ON customer_points(user_id);
CREATE INDEX IF NOT EXISTS idx_profiles_email ON profiles(email);

-- 4. ENSURE RLS POLICIES ARE CORRECT FOR ADMIN_USERS
DO $$
BEGIN
  -- Drop existing policies if they exist
  DROP POLICY IF EXISTS "admin_users_read_own" ON admin_users;
  DROP POLICY IF EXISTS "admin_users_insert_own" ON admin_users;
  DROP POLICY IF EXISTS "admin_users_update_own" ON admin_users;
  DROP POLICY IF EXISTS "allow_service_role" ON admin_users;
  
  -- Create new policies
  CREATE POLICY "allow_service_role" ON admin_users
    FOR ALL USING (auth.jwt() ->> 'role' = 'service_role' OR current_setting('request.jwt.claims', true)::jsonb ->> 'role' = 'service_role');

  RAISE NOTICE 'RLS policies updated for admin_users';
END $$;

-- 5. VERIFY TABLES EXIST
DO $$
BEGIN
  RAISE NOTICE 'Database verification:';
  RAISE NOTICE '- admin_users table: %', EXISTS(SELECT 1 FROM information_schema.tables WHERE table_name='admin_users');
  RAISE NOTICE '- customer_points table: %', EXISTS(SELECT 1 FROM information_schema.tables WHERE table_name='customer_points');
  RAISE NOTICE '- profiles table: %', EXISTS(SELECT 1 FROM information_schema.tables WHERE table_name='profiles');
END $$;
