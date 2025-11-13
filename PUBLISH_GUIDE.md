# 🚀 Publishing Guide - LakeGrove Maintenance Tracker

## Quick Start - Deploy in 15 Minutes

Follow these steps to publish your application to Vercel.

---

## ✅ Step 1: Commit Your Changes (2 minutes)

Your code has uncommitted changes. Let's commit them:

```bash
# Add all changes
git add .

# Commit with a descriptive message
git commit -m "Fix duplicate dashboard issue and add resident activity type feature"

# Push to GitHub
git push origin main
```

---

## ✅ Step 2: Verify Supabase Setup (5 minutes)

### 2.1 Check if Supabase is Ready

1. Go to https://app.supabase.com
2. Select your project (or create one if you haven't)
3. Verify:
   - ✅ Database schema is applied (`supabase_schema.sql`)
   - ✅ Storage bucket `activity-photos` exists and is PUBLIC
   - ✅ Authentication is enabled (Email provider)
   - ✅ You have your API keys ready

### 2.2 Get Your API Keys

1. In Supabase dashboard: **Settings** → **API**
2. Copy:
   - **Project URL** (e.g., `https://xxxxx.supabase.co`)
   - **anon public** key (starts with `eyJ...`)

**Save these - you'll need them in Step 4!**

---

## ✅ Step 3: Test Production Build Locally (3 minutes)

Before deploying, test that your build works:

```bash
# Install dependencies (if not done)
npm install

# Build for production
npm run build

# Preview the production build
npm run preview
```

Visit `http://localhost:4173` and verify:
- ✅ App loads correctly
- ✅ No console errors
- ✅ Dashboard shows only once (no duplicates)

---

## ✅ Step 4: Deploy to Vercel (5 minutes)

### Option A: Deploy via Vercel Dashboard (Recommended)

1. **Create Vercel Account**
   - Go to https://vercel.com
   - Click **"Sign Up"**
   - Choose **"Continue with GitHub"**
   - Authorize Vercel to access your GitHub

2. **Import Project**
   - Click **"Add New..."** → **"Project"**
   - Find `lakegrove_tracker` repository
   - Click **"Import"**

3. **Configure Project**
   - Framework: **Vite** (auto-detected)
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

4. **Add Environment Variables**
   Click **"Environment Variables"** and add:

   | Name | Value |
   |------|-------|
   | `VITE_SUPABASE_URL` | Your Supabase Project URL |
   | `VITE_SUPABASE_ANON_KEY` | Your Supabase anon key |
   | `VITE_APP_NAME` | `LakeGrove Maintenance Tracker` |

5. **Deploy**
   - Click **"Deploy"**
   - Wait 2-3 minutes
   - You'll get a URL like: `https://lakegrove-tracker-xxxx.vercel.app`

### Option B: Deploy via Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Login to Vercel
vercel login

# Deploy (follow prompts)
vercel

# Add environment variables
vercel env add VITE_SUPABASE_URL
vercel env add VITE_SUPABASE_ANON_KEY
vercel env add VITE_APP_NAME

# Deploy to production
vercel --prod
```

---

## ✅ Step 5: Update Supabase URLs (2 minutes)

After deployment, update Supabase to allow your production URL:

1. Go to Supabase dashboard
2. **Authentication** → **URL Configuration**
3. Update:
   - **Site URL:** `https://your-app.vercel.app`
   - **Redirect URLs:** Add `https://your-app.vercel.app/**`
4. Click **"Save"**

---

## ✅ Step 6: Test Production (3 minutes)

Visit your Vercel URL and test:

- [ ] **Homepage:** App loads correctly
- [ ] **Registration:** Can create a new account
- [ ] **Login:** Can log in with your account
- [ ] **Dashboard:** Shows activities (no duplicates!)
- [ ] **Create Activity:** Can create new activities (if admin)
- [ ] **Real-time:** Updates appear in real-time
- [ ] **Mobile:** Test on your phone

---

## 🎉 Success!

Your app is now live! Share your Vercel URL with your team.

**Your live URL:** `https://your-app.vercel.app`

---

## 🔧 Troubleshooting

### Build Fails on Vercel

**Check:**
- Build logs in Vercel dashboard
- All environment variables are set correctly
- `npm run build` works locally

**Common fixes:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Test build locally
npm run build
```

### Authentication Not Working

**Check:**
- Supabase Site URL matches your Vercel URL exactly
- Redirect URLs include your domain with `/**` wildcard
- Browser console for errors

**Fix:**
1. Supabase → Authentication → URL Configuration
2. Update Site URL and Redirect URLs
3. Save and wait 1-2 minutes for changes to propagate

### Database Errors (RLS Policy)

**If you see permission errors:**

1. Run the migration scripts in Supabase SQL Editor:
   - `add_resident_activity_type.sql`
   - `update_rls_policy_for_residents.sql`

2. Verify RLS policies are enabled:
   - Supabase → Table Editor → Select table → Check "RLS enabled"

### Photos Not Uploading

**Check:**
- Storage bucket `activity-photos` exists
- Bucket is set to **PUBLIC**
- Storage policies allow uploads

**Fix:**
1. Supabase → Storage → `activity-photos`
2. Settings → Toggle "Public bucket" to ON
3. Policies → Verify upload policy exists

### Duplicate Dashboard Issue

**If you still see duplicates:**
- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh (Ctrl+F5)
- Check that `src/App.tsx` doesn't have duplicate `<Outlet />`

---

## 📝 Post-Deployment Checklist

- [ ] Test all user roles (resident, admin, builder, vendor)
- [ ] Test activity creation and editing
- [ ] Test photo uploads
- [ ] Test real-time updates
- [ ] Test on mobile devices
- [ ] Set up custom domain (optional)
- [ ] Configure email notifications (optional)
- [ ] Set up monitoring/analytics (optional)

---

## 🔐 Security Reminders

- ✅ Never commit `.env.local` files
- ✅ Use environment variables in Vercel
- ✅ RLS policies are enabled in Supabase
- ✅ API keys are public (anon key) - this is safe
- ✅ Service role key should NEVER be exposed

---

## 📞 Need Help?

- **Vercel Docs:** https://vercel.com/docs
- **Supabase Docs:** https://supabase.com/docs
- **Project Issues:** Check GitHub issues or create a new one

---

## 🚀 Next Steps (Optional)

1. **Custom Domain:** Add your own domain in Vercel settings
2. **Analytics:** Add Google Analytics or Vercel Analytics
3. **Monitoring:** Set up Sentry for error tracking
4. **CI/CD:** Every push to `main` will auto-deploy
5. **Backup:** Supabase handles backups automatically

---

**Estimated Total Time: ~15 minutes**

**Good luck! 🎉**

