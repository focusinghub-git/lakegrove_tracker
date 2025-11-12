-- FIX: Remove infinite recursion in RLS policies
-- The "Users can view society members" policy causes recursion because it queries users table
-- Run this in Supabase SQL Editor

-- Step 1: Drop the problematic policy
DROP POLICY IF EXISTS "Users can view society members" ON public.users;

-- Step 2: Drop all other policies to start fresh
DROP POLICY IF EXISTS "Users can insert their own profile" ON public.users;
DROP POLICY IF EXISTS "Users can update their own profile" ON public.users;
DROP POLICY IF EXISTS "Users can view their own profile" ON public.users;

-- Step 3: Create simple, non-recursive policies

-- SELECT: Users can view their own profile only
CREATE POLICY "Users can view their own profile"
  ON public.users FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

-- INSERT: Users can insert their own profile (for registration/trigger)
CREATE POLICY "Users can insert their own profile"
  ON public.users FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- UPDATE: Users can update their own profile
CREATE POLICY "Users can update their own profile"
  ON public.users FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Note: If you need users to view other society members, we'll need to use
-- a security definer function instead of a direct policy to avoid recursion.

-- Step 4: Verify policies
SELECT 
  policyname as "Policy Name",
  cmd as "Operation",
  roles as "Roles"
FROM pg_policies 
WHERE tablename = 'users'
ORDER BY cmd, policyname;

-- Expected output:
-- Users can insert their own profile | INSERT | {authenticated}
-- Users can update their own profile | UPDATE | {authenticated}
-- Users can view their own profile | SELECT | {authenticated}



