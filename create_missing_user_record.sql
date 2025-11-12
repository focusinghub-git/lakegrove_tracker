-- Create missing user record for existing authenticated user
-- Run this in Supabase SQL Editor
-- Replace the UUID and email with your actual user's values

-- First, check if user exists in auth.users but not in public.users
SELECT 
  au.id,
  au.email,
  au.raw_user_meta_data->>'full_name' as full_name,
  au.raw_user_meta_data->>'phone_number' as phone_number
FROM auth.users au
LEFT JOIN public.users pu ON au.id = pu.id
WHERE pu.id IS NULL;

-- If you see your user above, run this to create the record:
-- User ID from console error: 10b52871-193f-472d-92e5-97e538c412d3

INSERT INTO public.users (
  id,
  email,
  full_name,
  phone_number,
  role,
  society_id,
  is_verified
)
SELECT 
  id,
  email,
  COALESCE(raw_user_meta_data->>'full_name', 'User'),
  raw_user_meta_data->>'phone_number',
  'resident',
  '00000000-0000-0000-0000-000000000001', -- Default society UUID
  COALESCE(email_confirmed_at IS NOT NULL, false)
FROM auth.users
WHERE id = '10b52871-193f-472d-92e5-97e538c412d3'
ON CONFLICT (id) DO NOTHING;

-- Check if record already exists (run this first to verify)
SELECT * FROM public.users WHERE id = '10b52871-193f-472d-92e5-97e538c412d3';

-- If the above query returns a row, the record already exists - no need to insert!
-- If it returns no rows, then run the INSERT statement above


