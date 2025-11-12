-- Manually Confirm Email for User
-- Replace 'your-email@example.com' with the actual email address

-- Step 1: Check current status
SELECT 
  email,
  email_confirmed_at,
  CASE 
    WHEN email_confirmed_at IS NOT NULL THEN '✅ Already Confirmed'
    ELSE '❌ Not Confirmed - Will fix below'
  END as status
FROM auth.users
WHERE email = 'your-email@example.com';  -- REPLACE WITH YOUR EMAIL

-- Step 2: Manually confirm the email
UPDATE auth.users
SET email_confirmed_at = now()
WHERE email = 'your-email@example.com'  -- REPLACE WITH YOUR EMAIL
  AND email_confirmed_at IS NULL;

-- Step 3: Verify it was updated
SELECT 
  email,
  email_confirmed_at,
  '✅ Email Confirmed!' as result
FROM auth.users
WHERE email = 'your-email@example.com';  -- REPLACE WITH YOUR EMAIL

-- After running this, try logging in again!



