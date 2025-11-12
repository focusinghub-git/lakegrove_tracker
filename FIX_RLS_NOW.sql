-- COMPLETE FIX: Create all necessary RLS policies for users table
-- Run this ENTIRE script in Supabase SQL Editor

-- Step 1: Check current policies (for reference)
SELECT 
  policyname as "Policy Name",
  cmd as "Operation"
FROM pg_policies 
WHERE tablename = 'users';

-- Step 2: Drop existing policies if they exist (to avoid conflicts)
DROP POLICY IF EXISTS "Users can insert their own profile" ON public.users;
DROP POLICY IF EXISTS "Users can update their own profile" ON public.users;
DROP POLICY IF EXISTS "Users can view their own profile" ON public.users;
DROP POLICY IF EXISTS "Users can view society members" ON public.users;

-- Step 3: Create INSERT policy (CRITICAL for registration)
-- This allows authenticated users to create their own user record
CREATE POLICY "Users can insert their own profile"
  ON public.users FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Step 4: Create UPDATE policy
CREATE POLICY "Users can update their own profile"
  ON public.users FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Step 5: Create SELECT policies (if not already exist)
CREATE POLICY IF NOT EXISTS "Users can view their own profile"
  ON public.users FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY IF NOT EXISTS "Users can view society members"
  ON public.users FOR SELECT
  TO authenticated
  USING (society_id = (SELECT society_id FROM public.users WHERE id = auth.uid()));

-- Step 6: Verify all policies were created
SELECT 
  policyname as "Policy Name",
  cmd as "Operation",
  roles as "Roles"
FROM pg_policies 
WHERE tablename = 'users'
ORDER BY cmd, policyname;

-- Expected output should show:
-- Users can insert their own profile | INSERT | {authenticated}
-- Users can update their own profile | UPDATE | {authenticated}
-- Users can view their own profile | SELECT | {authenticated}
-- Users can view society members | SELECT | {authenticated}



