-- Check All Users Email Confirmation Status
-- Run this to see all users and their confirmation status

SELECT 
  email,
  email_confirmed_at,
  created_at,
  last_sign_in_at,
  CASE 
    WHEN email_confirmed_at IS NOT NULL THEN '✅ Confirmed'
    ELSE '❌ Not Confirmed'
  END as confirmation_status
FROM auth.users
ORDER BY created_at DESC;

-- This shows you which users have confirmed emails and which don't



