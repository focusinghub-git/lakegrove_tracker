# 🚀 Supabase Setup - Step by Step

Follow these steps to set up your Supabase backend.

## Step 1: Create Supabase Project (5 minutes)

1. **Go to:** https://app.supabase.com
2. **Click:** "New Project"
3. **Fill in:**
   - **Name:** `lakegrove-maintenance-tracker`
   - **Database Password:** Choose a strong password (save it somewhere safe!)
   - **Region:** Choose **South Asia (Mumbai)** for best performance in India
4. **Click:** "Create new project"
5. **Wait:** 2-3 minutes for initialization

---

## Step 2: Setup Database Schema (5 minutes)

1. In Supabase dashboard, click **"SQL Editor"** (left sidebar)
2. Click **"New query"**
3. Open `supabase_schema.sql` from your project folder
4. **Copy ALL the content** from the file
5. **Paste** into the SQL Editor
6. Click **"Run"** (or press Ctrl+Enter)
7. Wait for success message ✅
8. **Verify tables were created:**
   - Click **"Table Editor"** (left sidebar)
   - You should see these tables:
     - ✅ users
     - ✅ activities
     - ✅ comments
     - ✅ activity_photos
     - ✅ important_contacts
     - ✅ notifications
     - ✅ performance_metrics
     - ✅ activity_history

---

## Step 3: Create Storage Bucket (5 minutes)

1. Click **"Storage"** (left sidebar)
2. Click **"New bucket"**
3. **Name:** `activity-photos`
4. **IMPORTANT:** Toggle **"Public bucket"** to **ON** ✅
5. Click **"Create bucket"**

### Add Storage Policies:

1. Click on the `activity-photos` bucket
2. Go to **"Policies"** tab
3. Click **"New Policy"** → **"Create policy from scratch"**

**Policy 1: Allow Uploads**
- Policy name: `Users can upload photos`
- Allowed operation: `INSERT`
- Target roles: `authenticated`
- Policy definition (USING expression):
```sql
bucket_id = 'activity-photos' AND auth.role() = 'authenticated'
```

**Policy 2: Allow Public Read**
- Policy name: `Public can read photos`
- Allowed operation: `SELECT`
- Target roles: `public`
- Policy definition (USING expression):
```sql
bucket_id = 'activity-photos'
```

---

## Step 4: Configure Authentication (3 minutes)

1. Click **"Authentication"** → **"Providers"** (left sidebar)
2. Find **"Email"** provider
3. Toggle **"Enable Email provider"** to **ON** ✅
4. Click **"URL Configuration"** (under Authentication)
5. Set:
   - **Site URL:** `http://localhost:5173` (we'll update this after deployment)
   - **Redirect URLs:** Add `http://localhost:5173/**`

---

## Step 5: Get Your API Keys (2 minutes)

1. Click **"Settings"** → **"API"** (left sidebar)
2. **Copy these values** (you'll need them for `.env.local` and Vercel):
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon public** key (long string starting with `eyJ...`)

---

## Step 6: Create Environment File

Create a file named `.env.local` in your project root with:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
VITE_APP_NAME=LakeGrove Maintenance Tracker
VITE_APP_URL=http://localhost:5173
```

**Replace:**
- `your-project-id` with your actual Supabase project ID
- `your-anon-key-here` with your actual anon key

---

## Step 7: Test Locally (5 minutes)

```bash
# Install dependencies (if not done)
npm install

# Start development server
npm run dev
```

**Test Checklist:**
- [ ] App loads at http://localhost:5173
- [ ] Can register a new user
- [ ] Can login
- [ ] Dashboard loads
- [ ] No console errors

---

## ✅ Next Steps After Supabase Setup:

1. Test the app locally
2. Deploy to Vercel
3. Update Supabase URLs to production

---

**Estimated Time: ~25 minutes**

**Let me know when you've completed these steps!**

