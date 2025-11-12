# 🚀 Quick Deployment Guide - LakeGrove Tracker

## Step-by-Step Deployment Instructions

Follow these steps in order to publish your application.

---

## ✅ Step 1: Prepare Your Code (5 minutes)

### 1.1 Commit All Changes
```bash
# Add all files
git add .

# Commit with a message
git commit -m "Ready for deployment - LakeGrove Maintenance Tracker"

# Check if you have a remote repository
git remote -v
```

**If you don't have a GitHub repository yet:**
1. Go to https://github.com/new
2. Create a new repository (e.g., `lakegrove-tracker`)
3. Don't initialize with README
4. Copy the repository URL
5. Run: `git remote add origin <your-repo-url>`
6. Run: `git push -u origin main`

**If you already have a repository:**
```bash
git push origin main
```

---

## ✅ Step 2: Setup Supabase (30 minutes)

### 2.1 Create Supabase Project
1. Go to https://app.supabase.com
2. Click **"New Project"**
3. Fill in:
   - **Name:** `lakegrove-maintenance-tracker`
   - **Database Password:** (choose a strong password - save it!)
   - **Region:** Choose **South Asia (Mumbai)** for best performance in India
4. Click **"Create new project"**
5. Wait 2-3 minutes for initialization

### 2.2 Setup Database Schema
1. In Supabase dashboard, click **"SQL Editor"** (left sidebar)
2. Click **"New query"**
3. Open `supabase_schema.sql` from your project
4. Copy **ALL** the content
5. Paste into the SQL Editor
6. Click **"Run"** (or press Ctrl+Enter)
7. Wait for success message
8. Verify tables were created:
   - Go to **"Table Editor"** (left sidebar)
   - You should see: `users`, `activities`, `comments`, `activity_photos`, `important_contacts`, `notifications`, `performance_metrics`, `activity_history`

### 2.3 Create Storage Bucket
1. Click **"Storage"** (left sidebar)
2. Click **"New bucket"**
3. Name: `activity-photos`
4. **IMPORTANT:** Toggle **"Public bucket"** to **ON**
5. Click **"Create bucket"**
6. Go to **"Policies"** tab
7. Click **"New Policy"** → **"Create policy from scratch"**
8. Add these policies:

**Policy 1: Allow Uploads**
- Policy name: `Users can upload photos`
- Allowed operation: `INSERT`
- Target roles: `authenticated`
- Policy definition:
```sql
bucket_id = 'activity-photos' AND auth.role() = 'authenticated'
```

**Policy 2: Allow Public Read**
- Policy name: `Public can read photos`
- Allowed operation: `SELECT`
- Target roles: `public`
- Policy definition:
```sql
bucket_id = 'activity-photos'
```

### 2.4 Configure Authentication
1. Click **"Authentication"** → **"Providers"** (left sidebar)
2. Find **"Email"** provider
3. Toggle **"Enable Email provider"** to **ON**
4. Click **"URL Configuration"** (under Authentication)
5. Set:
   - **Site URL:** `http://localhost:5173` (for now, we'll update after deployment)
   - **Redirect URLs:** Add `http://localhost:5173/**`

### 2.5 Get Your API Keys
1. Click **"Settings"** → **"API"** (left sidebar)
2. Copy these values (you'll need them):
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon public** key (long string starting with `eyJ...`)

---

## ✅ Step 3: Test Locally (15 minutes)

### 3.1 Create Environment File
Create a file named `.env.local` in your project root:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
VITE_APP_NAME=LakeGrove Maintenance Tracker
VITE_APP_URL=http://localhost:5173
```

**Replace:**
- `your-project-id` with your actual Supabase project ID
- `your-anon-key-here` with your actual anon key

### 3.2 Install Dependencies & Test
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

**Test Checklist:**
- [ ] App loads at http://localhost:5173
- [ ] Can register a new user
- [ ] Can login
- [ ] Dashboard loads
- [ ] Can create an activity (if you're admin)
- [ ] No console errors

### 3.3 Test Production Build
```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

Visit http://localhost:4173 and verify everything works.

---

## ✅ Step 4: Deploy to Vercel (10 minutes)

### 4.1 Create Vercel Account
1. Go to https://vercel.com
2. Click **"Sign Up"**
3. Choose **"Continue with GitHub"** (recommended)
4. Authorize Vercel to access your GitHub

### 4.2 Import Your Project
1. In Vercel dashboard, click **"Add New..."** → **"Project"**
2. Find your `lakegrove-tracker` repository
3. Click **"Import"**

### 4.3 Configure Project Settings
Vercel should auto-detect Vite, but verify:
- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install`

### 4.4 Add Environment Variables
Click **"Environment Variables"** and add:

| Name | Value |
|------|-------|
| `VITE_SUPABASE_URL` | Your Supabase Project URL |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anon key |
| `VITE_APP_NAME` | `LakeGrove Maintenance Tracker` |
| `VITE_APP_URL` | Leave empty (will be auto-filled) |

### 4.5 Deploy
1. Click **"Deploy"**
2. Wait 2-3 minutes for build to complete
3. You'll get a URL like: `https://lakegrove-tracker.vercel.app`

---

## ✅ Step 5: Update Supabase URLs (5 minutes)

### 5.1 Update Site URL
1. Go back to Supabase dashboard
2. Click **"Authentication"** → **"URL Configuration"**
3. Update **Site URL** to your Vercel URL: `https://your-app.vercel.app`
4. Add **Redirect URL:** `https://your-app.vercel.app/**`
5. Click **"Save"**

### 5.2 Update Environment Variable (Optional)
1. Go back to Vercel
2. Project Settings → Environment Variables
3. Update `VITE_APP_URL` to your Vercel URL

---

## ✅ Step 6: Test Production (10 minutes)

Visit your Vercel URL and test:

- [ ] **Registration:** Create a new account
- [ ] **Login:** Log in with your account
- [ ] **Dashboard:** View activities
- [ ] **Create Activity:** Create a new activity (if admin)
- [ ] **Real-time:** Open in two tabs, update in one, see changes in other
- [ ] **Mobile:** Test on your phone

---

## 🎉 Success!

Your app is now live! Share your Vercel URL with your team.

---

## 🔧 Troubleshooting

### Build Fails
- Check Vercel build logs for errors
- Ensure all environment variables are set
- Verify `npm run build` works locally

### Authentication Not Working
- Check Supabase Site URL matches your Vercel URL
- Verify Redirect URLs include your domain
- Check browser console for errors

### Database Errors
- Verify RLS policies are enabled
- Check Supabase logs for errors
- Ensure all tables were created

### Photos Not Uploading
- Verify storage bucket is PUBLIC
- Check storage policies are correct
- Verify bucket name is `activity-photos`

---

## 📞 Need Help?

- **Vercel Docs:** https://vercel.com/docs
- **Supabase Docs:** https://supabase.com/docs
- **Project Docs:** Check `DEPLOYMENT.md` for detailed guide

---

**Estimated Total Time: ~75 minutes**

**Good luck! 🚀**

