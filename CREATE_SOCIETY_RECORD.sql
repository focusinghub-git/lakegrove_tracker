-- Create Default Society Record for LakeGrove Maintenance Tracker
-- Run this in Supabase SQL Editor

-- Create LakeGrove Kundli Society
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

-- Verify the record was created
SELECT * FROM public.societies WHERE id = '00000000-0000-0000-0000-000000000001';

-- Note: This UUID (00000000-0000-0000-0000-000000000001) is used as the default
-- society_id in the registration form. All new users will be assigned to this society.



