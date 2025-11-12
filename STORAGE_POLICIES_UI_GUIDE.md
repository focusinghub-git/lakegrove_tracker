# 📸 Adding Storage Policies via Supabase UI

## Current Status ✅
- Bucket `activity-photos` created ✅
- Set to PUBLIC ✅
- Policies needed: Add now

---

## Method 1: Using UI (Recommended - You're Already Here!)

### Policy 1: Allow Uploads

1. **Click "New policy"** button (next to ACTIVITY-PHOTOS bucket)

2. **Select:** "Create policy from scratch"

3. **Fill in the form:**
   - **Policy name:** `Users can upload photos`
   - **Allowed operation:** Select `INSERT`
   - **Target roles:** Select `authenticated`
   - **Policy definition (USING expression):** Leave empty or use:
     ```sql
     bucket_id = 'activity-photos'
     ```
   - **Policy definition (WITH CHECK expression):** Paste this:
     ```sql
     bucket_id = 'activity-photos' AND auth.role() = 'authenticated'
     ```

4. **Click "Review"** → **"Save policy"**

---

### Policy 2: Allow Public Read

1. **Click "New policy"** button again

2. **Select:** "Create policy from scratch"

3. **Fill in the form:**
   - **Policy name:** `Public can read photos`
   - **Allowed operation:** Select `SELECT`
   - **Target roles:** Select `public`
   - **Policy definition (USING expression):** Paste this:
     ```sql
     bucket_id = 'activity-photos'
     ```
   - **Policy definition (WITH CHECK expression):** Leave empty

4. **Click "Review"** → **"Save policy"**

---

## Method 2: Using SQL Editor (Alternative)

If UI is confusing, use SQL Editor:

1. Go to **SQL Editor** in left sidebar
2. Click **"New query"**
3. Copy and paste this:

```sql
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
```

4. Click **"Run"**

---

## ✅ Verify Policies

After adding policies, you should see:
- ✅ "Users can upload photos" (INSERT, authenticated)
- ✅ "Public can read photos" (SELECT, public)

**Storage setup complete! ✅**



