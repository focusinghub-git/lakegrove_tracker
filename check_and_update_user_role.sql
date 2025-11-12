-- Script to check and update user role
-- This will help you see your current role and update it if needed

-- Step 1: Check your current user role
-- Replace 'your-email@example.com' with your actual email address
SELECT 
  id,
  email,
  full_name,
  role,
  society_id,
  is_verified,
  created_at
FROM public.users 
WHERE email = 'manoj.sachdeva297@gmail.com'; -- Update with your email

-- Step 2: If you need to update your role, use one of these:
-- Option A: Make yourself an RWA Admin (can create activities)
UPDATE public.users 
SET role = 'rwa_admin' 
WHERE email = 'manoj.sachdeva297@gmail.com'; -- Update with your email

-- Option B: Make yourself a Builder (can create activities)
-- UPDATE public.users 
-- SET role = 'builder' 
-- WHERE email = 'manoj.sachdeva297@gmail.com';

-- Option C: Make yourself a Vendor (can create activities)
-- UPDATE public.users 
-- SET role = 'vendor' 
-- WHERE email = 'manoj.sachdeva297@gmail.com';

-- Option D: Make yourself a Super Admin (can create activities and manage everything)
-- UPDATE public.users 
-- SET role = 'super_admin' 
-- WHERE email = 'manoj.sachdeva297@gmail.com';

-- Step 3: Verify the update worked
SELECT 
  id,
  email,
  role,
  updated_at
FROM public.users 
WHERE email = 'manoj.sachdeva297@gmail.com';

-- Note: After updating your role in the database:
-- 1. Log out of the application
-- 2. Log back in
-- 3. The "New Activity" button should now appear


