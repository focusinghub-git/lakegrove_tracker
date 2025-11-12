-- Check existing policies on users table
-- Run this first to see what policies exist

SELECT 
  policyname as "Policy Name",
  cmd as "Operation",
  roles as "Roles",
  qual as "USING Expression",
  with_check as "WITH CHECK Expression"
FROM pg_policies 
WHERE tablename = 'users'
ORDER BY cmd, policyname;

-- If this returns no rows, no policies exist yet
-- If it returns rows, you'll see what policies are already there



