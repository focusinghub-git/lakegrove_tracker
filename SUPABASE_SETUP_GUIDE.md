# 🚀 Supabase Setup Guide - Step by Step

This guide will walk you through setting up Supabase for the LakeGrove Maintenance Tracker.

**Estimated Time:** 30-40 minutes

---

## Step 1: Create Supabase Account & Project (10 minutes)

### 1.1 Sign Up / Login
1. Go to **https://app.supabase.com**
2. Sign up for a free account (or login if you already have one)
3. Verify your email if required

### 1.2 Create New Project
1. Click **"New Project"** button (top right)
2. Fill in the details:
   - **Name:** `lakegrove-maintenance-tracker`
   - **Database Password:** Create a strong password (save it securely!)
   - **Region:** Choose **South Asia (Mumbai)** for best performance in India
   - **Pricing Plan:** Free tier is fine to start
3. Click **"Create new project"**
4. **Wait 2-3 minutes** for project initialization (you'll see a progress screen)

### 1.3 Get Your API Keys
Once the project is ready:
1. Go to **Settings** (gear icon) → **API**
2. You'll see:
   - **Project URL** - Copy this (looks like: `https://xxxxxxxxxxxx.supabase.co`)
   - **anon public** key - Copy this (long string starting with `eyJ...`)
   - **service_role** key - Copy this too (keep it secret!)

**📝 Save these keys - you'll need them in Step 4!**

---

## Step 2: Initialize Database Schema (10 minutes)

### 2.1 Open SQL Editor
1. In your Supabase project dashboard, click **"SQL Editor"** in the left sidebar
2. Click **"New query"** button

### 2.2 Run the Schema
1. Open the file `supabase_schema.sql` from your project folder
2. **Copy the ENTIRE content** of the file (Ctrl+A, Ctrl+C)
3. **Paste it** into the SQL Editor in Supabase
4. Click **"Run"** button (or press Ctrl+Enter)
5. Wait for execution to complete (should take 10-20 seconds)

### 2.3 Verify Tables Created
1. Click **"Table Editor"** in the left sidebar
2. You should see these tables:
   - ✅ `users`
   - ✅ `societies`
   - ✅ `activities`
   - ✅ `activity_history`
   - ✅ `comments`
   - ✅ `activity_photos`
   - ✅ `important_contacts`
   - ✅ `notifications`
   - ✅ `performance_metrics`

**If all tables are there, you're good! ✅**

---

## Step 3: Setup Storage Bucket for Photos (5 minutes)

### 3.1 Create Storage Bucket
1. Click **"Storage"** in the left sidebar
2. Click **"New bucket"** button
3. Fill in:
   - **Name:** `activity-photos` (exactly this name - it's case-sensitive!)
   - **Public bucket:** Toggle this to **ON** ✅ (very important!)
   - **File size limit:** 10 MB (or leave default)
   - **Allowed MIME types:** Leave empty (allows all image types)
4. Click **"Create bucket"**

### 3.2 Configure Storage Policies
1. Click on the `activity-photos` bucket you just created
2. Go to **"Policies"** tab
3. Click **"New Policy"** → **"Create policy from scratch"**

**Policy 1: Allow Uploads (Authenticated Users)**
- **Policy name:** `Users can upload photos`
- **Allowed operation:** `INSERT`
- **Target roles:** `authenticated`
- **Policy definition:** Copy and paste this:
```sql
(bucket_id = 'activity-photos' AND auth.role() = 'authenticated')
```
- Click **"Review"** → **"Save policy"**

**Policy 2: Allow Public Read Access**
- Click **"New Policy"** again → **"Create policy from scratch"**
- **Policy name:** `Public can read photos`
- **Allowed operation:** `SELECT`
- **Target roles:** `public`
- **Policy definition:** Copy and paste this:
```sql
(bucket_id = 'activity-photos')
```
- Click **"Review"** → **"Save policy"**

**✅ Storage is now configured!**

---

## Step 4: Configure Authentication (5 minutes)

### 4.1 Enable Email/Password Provider
1. Click **"Authentication"** in the left sidebar
2. Click **"Providers"** tab
3. Find **"Email"** provider
4. Toggle it to **Enabled** ✅
5. **Email confirmations:** You can disable this for testing, or keep it enabled for production
6. Click **"Save"**

### 4.2 Configure URLs
1. Still in **Authentication**, click **"URL Configuration"** tab
2. Set **Site URL:** `http://localhost:5173` (for local development)
3. In **Redirect URLs**, add:
   - `http://localhost:5173/**`
   - `http://localhost:5173`
   - (We'll add production URL later after deployment)

4. Click **"Save"**

**✅ Authentication is configured!**

---

## Step 5: Create Environment File (2 minutes)

### 5.1 Create .env.local File
1. In your **project root folder** (same folder where `package.json` and `vite.config.ts` are located), create a new file named `.env.local`
   
   **Location:** `lakegrove_tracker/.env.local` (root directory, NOT inside `src/` folder)
   
   **Visual Guide:**
   ```
   lakegrove_tracker/          ← Create .env.local HERE (root)
   ├── .env.local             ← This file (you'll create it)
   ├── package.json
   ├── vite.config.ts
   ├── index.html
   ├── src/                   ← NOT here
   │   └── ...
   └── ...
   ```

2. Add the following content (replace with YOUR actual values):

```env
# Supabase Configuration
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.your-actual-key-here

# App Configuration
VITE_APP_NAME=LakeGrove Maintenance Tracker
VITE_APP_URL=http://localhost:5173
```

### 5.2 Replace with Your Values
- Replace `https://your-project-id.supabase.co` with your **Project URL** from Step 1.3
- Replace `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.your-actual-key-here` with your **anon public** key from Step 1.3

**⚠️ Important:** Never commit `.env.local` to Git! It's already in `.gitignore`

---

## Step 6: Create Initial Society Record (Optional but Recommended)

Since the app requires a `society_id`, you should create an initial society record:

1. Go to **SQL Editor** in Supabase
2. Run this query:

```sql
-- Create LakeGrove Kundli Society
INSERT INTO public.societies (id, name, address, city, state, postal_code)
VALUES (
  '00000000-0000-0000-0000-000000000001',
  'LakeGrove Kundli Society',
  'Your Society Address',
  'Kundli',
  'Haryana',
  '131028'
);
```

3. **Note the ID:** `00000000-0000-0000-0000-000000000001` - This is your default `society_id`

**Or use this UUID generator to create a unique one:** https://www.uuidgenerator.net/

---

## Step 7: Verify Setup (5 minutes)

### 7.1 Test Database Connection
1. Open terminal in your project folder
2. Run:
```bash
npm run dev
```
3. If the app starts without errors, database connection is working! ✅

### 7.2 Test Authentication
1. Open `http://localhost:5173` in your browser
2. Try to register a new user
3. Check your email (if email confirmation is enabled)
4. Try to login

**If registration/login works, authentication is configured correctly! ✅**

---

## ✅ Setup Complete Checklist

- [ ] Supabase project created
- [ ] API keys saved (URL + anon key)
- [ ] Database schema executed successfully
- [ ] All 9 tables visible in Table Editor
- [ ] Storage bucket `activity-photos` created (PUBLIC)
- [ ] Storage policies configured (upload + read)
- [ ] Email/Password authentication enabled
- [ ] URLs configured (`http://localhost:5173`)
- [ ] `.env.local` file created with correct credentials
- [ ] Initial society record created (optional)
- [ ] App runs without errors (`npm run dev`)
- [ ] User registration works
- [ ] User login works

---

## 🐛 Troubleshooting

### Issue: "Missing Supabase credentials" error
**Solution:** Check that `.env.local` exists and has correct values. Restart dev server.

### Issue: "Table doesn't exist" error
**Solution:** Make sure you ran the entire `supabase_schema.sql` file in SQL Editor.

### Issue: Photos not uploading
**Solution:** 
- Verify bucket name is exactly `activity-photos` (case-sensitive)
- Check bucket is set to PUBLIC
- Verify storage policies are created

### Issue: Authentication not working
**Solution:**
- Check Email provider is enabled
- Verify Site URL and Redirect URLs are set correctly
- Check `.env.local` has correct API keys

### Issue: CORS errors
**Solution:** 
- In Supabase → Settings → API
- Add your localhost URL to allowed origins (if needed)

---

## 📚 Next Steps

After completing this setup:

1. **Test locally:** `npm run dev`
2. **Create test data:** Register users, create activities
3. **Deploy to Vercel:** Follow `DEPLOYMENT.md` Part 4
4. **Update Supabase URLs:** Add production URL after deployment

---

## 🆘 Need Help?

- **Supabase Docs:** https://supabase.com/docs
- **Supabase Discord:** https://discord.supabase.com
- **Check:** `DEPLOYMENT.md` for more details

---

**You're all set! 🎉**

