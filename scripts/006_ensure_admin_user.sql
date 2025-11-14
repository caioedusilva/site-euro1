-- Ensure admin user exists for testing
-- Run this after 005_create_test_users.sql

DO $$
DECLARE
  v_user_id uuid;
BEGIN
  -- Get the admin user ID
  SELECT id INTO v_user_id FROM auth.users WHERE email = 'admin_teste@eurotreino.test';
  
  IF v_user_id IS NOT NULL THEN
    -- Ensure admin entry exists in admin_users table
    INSERT INTO admin_users (id, role, created_at)
    VALUES (v_user_id, 'admin', NOW())
    ON CONFLICT (id) DO UPDATE
    SET role = 'admin', updated_at = NOW();
    
    RAISE NOTICE 'Admin user verified: %', v_user_id;
  ELSE
    RAISE NOTICE 'Admin user not found. Run 005_create_test_users.sql first.';
  END IF;
END $$;
