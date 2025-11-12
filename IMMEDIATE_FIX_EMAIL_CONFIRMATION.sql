-- IMMEDIATE FIX: Set email_confirmed_at for your user
-- Replace 'your-email@example.com' with your actual email address

-- Step 1: Check current status
SELECT 
  email,
  email_confirmed_at,
  created_at,
  CASE 
    WHEN email_confirmed_at IS NOT NULL THEN '✅ Confirmed'
    ELSE '❌ NOT Confirmed - Will fix now'
  END as status
FROM auth.users
WHERE email = 'your-email@example.com';  -- ⚠️ REPLACE WITH YOUR EMAIL

-- Step 2: Manually confirm the email (set timestamp)
UPDATE auth.users
SET email_confirmed_at = now()
WHERE email = 'your-email@example.com'  -- ⚠️ REPLACE WITH YOUR EMAIL
  AND email_confirmed_at IS NULL;

-- Step 3: Verify it was updated
SELECT 
  email,
  email_confirmed_at,
  '✅ Email is now confirmed! Try login again.' as result
FROM auth.users
WHERE email = 'your-email@example.com';  -- ⚠️ REPLACE WITH YOUR EMAIL

-- After running this, login should work!



