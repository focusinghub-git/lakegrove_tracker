-- Fix: Add INSERT policy for users table to allow registration
-- Run this in Supabase SQL Editor

-- Allow users to insert their own record during registration
-- The id must match their auth.uid() from Supabase Auth
CREATE POLICY "Users can insert their own profile"
  ON public.users FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Also allow users to update their own profile
CREATE POLICY "Users can update their own profile"
  ON public.users FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);



