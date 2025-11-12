-- Initial Data Setup for LakeGrove Maintenance Tracker
-- Run this AFTER running supabase_schema.sql

-- Create default society (LakeGrove Kundli)
-- Replace the UUID and details with your actual society information
INSERT INTO public.societies (id, name, address, city, state, postal_code, total_members)
VALUES (
  '00000000-0000-0000-0000-000000000001',
  'LakeGrove Kundli Society',
  'Sector XX, Kundli',
  'Kundli',
  'Haryana',
  '131028',
  0
)
ON CONFLICT (id) DO NOTHING;

-- Note: After users register, you can update their society_id to match this UUID
-- Or create a new society record and use that UUID

-- Example: Update a user's society_id (run this after user registration)
-- UPDATE public.users 
-- SET society_id = '00000000-0000-0000-0000-000000000001'
-- WHERE email = 'user@example.com';

