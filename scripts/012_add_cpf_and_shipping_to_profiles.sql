-- Add CPF and shipping address fields to profiles for invoicing and saved addresses

-- Add CPF and shipping address columns to profiles table
ALTER TABLE profiles 
ADD COLUMN IF NOT EXISTS cpf TEXT UNIQUE,
ADD COLUMN IF NOT EXISTS shipping_address_full TEXT,
ADD COLUMN IF NOT EXISTS shipping_number TEXT,
ADD COLUMN IF NOT EXISTS shipping_complement TEXT,
ADD COLUMN IF NOT EXISTS shipping_city TEXT,
ADD COLUMN IF NOT EXISTS shipping_state TEXT,
ADD COLUMN IF NOT EXISTS shipping_zip_code TEXT;

-- Create index for CPF lookups (for invoicing)
CREATE INDEX IF NOT EXISTS idx_profiles_cpf ON profiles(cpf);

-- Add comment explaining the CPF field
COMMENT ON COLUMN profiles.cpf IS 'CPF do cliente para emissão de notas fiscais - Unique identifier for invoice generation';

-- Update profiles RLS policies to allow users to update their CPF and shipping data
DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;

CREATE POLICY "Users can update their own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);
