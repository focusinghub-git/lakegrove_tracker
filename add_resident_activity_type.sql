-- Migration: Add 'resident' to activity_type CHECK constraint
-- This allows residents to create maintenance issue reports

-- Step 1: Drop the existing CHECK constraint
ALTER TABLE public.activities 
DROP CONSTRAINT IF EXISTS activities_activity_type_check;

-- Step 2: Add the new CHECK constraint with 'resident' included
ALTER TABLE public.activities 
ADD CONSTRAINT activities_activity_type_check 
CHECK (activity_type IN ('rwa', 'builder', 'vendor', 'resident'));

-- Verify the constraint
SELECT 
  conname AS constraint_name,
  pg_get_constraintdef(oid) AS constraint_definition
FROM pg_constraint
WHERE conrelid = 'public.activities'::regclass
  AND conname = 'activities_activity_type_check';

