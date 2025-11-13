-- Migration: Update RLS policy to allow residents to create activities
-- This allows residents to create activities of type 'resident' only

-- Step 1: Drop the existing policy
DROP POLICY IF EXISTS "Users can create activities" ON public.activities;

-- Step 2: Create the updated policy that allows residents to create 'resident' type activities
CREATE POLICY "Users can create activities"
  ON public.activities FOR INSERT
  TO authenticated
  WITH CHECK (
    -- Check that the user exists
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid()
    )
    -- Ensure created_by matches the authenticated user
    AND created_by = auth.uid()
    -- Ensure society_id matches the user's society
    AND society_id = (SELECT society_id FROM public.users WHERE id = auth.uid())
    -- Allow non-resident roles to create any activity type, or residents to create only 'resident' type activities
    AND (
      EXISTS (
        SELECT 1 FROM public.users 
        WHERE id = auth.uid() 
        AND role IN ('rwa_admin', 'builder', 'vendor', 'super_admin')
      )
      OR (
        EXISTS (
          SELECT 1 FROM public.users 
          WHERE id = auth.uid() 
          AND role = 'resident'
        )
        AND activity_type = 'resident'
      )
    )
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
WHERE tablename = 'activities' AND policyname = 'Users can create activities';

