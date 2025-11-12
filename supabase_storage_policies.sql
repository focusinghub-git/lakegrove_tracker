-- Storage Policies for activity-photos bucket
-- Run these in Supabase SQL Editor after creating the bucket

-- Policy 1: Allow authenticated users to upload photos
CREATE POLICY "Users can upload photos"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'activity-photos' AND auth.role() = 'authenticated');

-- Policy 2: Allow public read access to photos
CREATE POLICY "Public can read photos"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'activity-photos');

-- Policy 3: Allow authenticated users to update their own uploads (optional)
CREATE POLICY "Users can update own photos"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'activity-photos' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Policy 4: Allow authenticated users to delete their own uploads (optional)
CREATE POLICY "Users can delete own photos"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'activity-photos' AND auth.uid()::text = (storage.foldername(name))[1]);

