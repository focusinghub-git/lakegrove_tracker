-- Complete RLS Policies for Users Table
-- Run this in Supabase SQL Editor
-- This will create all necessary policies for user registration and management

-- First, drop existing policies if they exist (to avoid conflicts)
DROP POLICY IF EXISTS "Users can insert their own profile" ON public.users;
DROP POLICY IF EXISTS "Users can update their own profile" ON public.users;
DROP POLICY IF EXISTS "Users can view their own profile" ON public.users;
DROP POLICY IF EXISTS "Users can view society members" ON public.users;

-- Create SELECT policy: Users can view their own profile
CREATE POLICY "Users can view their own profile"
  ON public.users FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

-- Create SELECT policy: Users can view society members
CREATE POLICY "Users can view society members"
  ON public.users FOR SELECT
  TO authenticated
  USING (society_id = (SELECT society_id FROM public.users WHERE id = auth.uid()));

-- Create INSERT policy: Users can insert their own profile (for registration)
CREATE POLICY "Users can insert their own profile"
  ON public.users FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Create UPDATE policy: Users can update their own profile
CREATE POLICY "Users can update their own profile"
  ON public.users FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Verify policies were created
SELECT 
  policyname as "Policy Name",
  cmd as "Operation"
FROM pg_policies 
WHERE tablename = 'users'
ORDER BY cmd, policyname;



