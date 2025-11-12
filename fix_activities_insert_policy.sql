-- Fix: Add INSERT policy for activities table
-- This allows authenticated users with appropriate roles to create activities

-- Drop existing INSERT policy if it exists (to avoid conflicts)
DROP POLICY IF EXISTS "Users can create activities" ON public.activities;

-- Create INSERT policy: Allow authenticated users with non-resident roles to create activities
-- Only rwa_admin, builder, vendor, and super_admin can create activities
CREATE POLICY "Users can create activities"
  ON public.activities FOR INSERT
  TO authenticated
  WITH CHECK (
    -- Check that the user exists and has a non-resident role
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() 
      AND role IN ('rwa_admin', 'builder', 'vendor', 'super_admin')
    )
    -- Ensure created_by matches the authenticated user
    AND created_by = auth.uid()
    -- Ensure society_id matches the user's society
    AND society_id = (SELECT society_id FROM public.users WHERE id = auth.uid())
  );

-- Verify the policy was created
SELECT 
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd,
  qual,
  with_check
FROM pg_policies 
WHERE tablename = 'activities'
ORDER BY policyname;


