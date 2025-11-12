# ✅ Supabase Setup Checklist

Print this or keep it open while setting up Supabase.

---

## 📋 Step-by-Step Checklist

### Phase 1: Project Creation
- [ ] Signed up/Logged into Supabase (https://app.supabase.com)
- [ ] Created new project: `lakegrove-maintenance-tracker`
- [ ] Selected region: **South Asia (Mumbai)**
- [ ] Saved database password securely
- [ ] Waited for project initialization (2-3 min)
- [ ] **Got API keys:**
  - [ ] Project URL copied: `https://xxxxx.supabase.co`
  - [ ] Anon public key copied: `eyJ...`
  - [ ] Service role key copied (keep secret!)

### Phase 2: Database Setup
- [ ] Opened SQL Editor in Supabase
- [ ] Opened `supabase_schema.sql` file
- [ ] Copied entire file content
- [ ] Pasted into SQL Editor
- [ ] Clicked "Run"
- [ ] Verified execution successful (no errors)
- [ ] Checked Table Editor - saw 9 tables:
  - [ ] users
  - [ ] societies
  - [ ] activities
  - [ ] activity_history
  - [ ] comments
  - [ ] activity_photos
  - [ ] important_contacts
  - [ ] notifications
  - [ ] performance_metrics

### Phase 3: Storage Setup
- [ ] Went to Storage section
- [ ] Created new bucket: `activity-photos`
- [ ] Set bucket to **PUBLIC** ✅
- [ ] Set file size limit: 10MB
- [ ] Created upload policy (authenticated users)
- [ ] Created read policy (public access)
- [ ] Verified policies are active

### Phase 4: Authentication Setup
- [ ] Went to Authentication → Providers
- [ ] Enabled Email provider ✅
- [ ] Configured email settings (optional)
- [ ] Went to URL Configuration
- [ ] Set Site URL: `http://localhost:5173`
- [ ] Added Redirect URL: `http://localhost:5173/**`
- [ ] Saved changes

### Phase 5: Environment Configuration
- [ ] Created `.env.local` file in project root
- [ ] Added `VITE_SUPABASE_URL` with my project URL
- [ ] Added `VITE_SUPABASE_ANON_KEY` with my anon key
- [ ] Added `VITE_APP_NAME=LakeGrove Maintenance Tracker`
- [ ] Added `VITE_APP_URL=http://localhost:5173`
- [ ] Saved the file
- [ ] Verified file is NOT committed to git (check .gitignore)

### Phase 6: Initial Data (Optional)
- [ ] Created initial society record
- [ ] Used UUID: `00000000-0000-0000-0000-000000000001` (or generated new one)
- [ ] Updated society details (name, address, etc.)

### Phase 7: Testing
- [ ] Ran `npm run dev` in terminal
- [ ] App started without errors ✅
- [ ] Opened `http://localhost:5173` in browser
- [ ] Tested user registration
- [ ] Received/checked email (if email confirmation enabled)
- [ ] Tested user login
- [ ] Logged in successfully ✅

---

## 🎯 Quick Reference

### Files You'll Need:
1. `supabase_schema.sql` - Main database schema
2. `supabase_storage_policies.sql` - Storage policies
3. `supabase_initial_data.sql` - Initial data (optional)

### Important Values to Save:
- **Project URL:** `https://xxxxx.supabase.co`
- **Anon Key:** `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`
- **Database Password:** (saved securely)
- **Society UUID:** (if created)

### Key Settings:
- Storage bucket name: `activity-photos` (exact, case-sensitive)
- Storage bucket: **PUBLIC** ✅
- Site URL: `http://localhost:5173`
- Redirect URLs: `http://localhost:5173/**`

---

## ✅ Completion Status

**All checked?** You're ready to test and deploy! 🎉

**Next Steps:**
1. Test all features locally
2. Deploy to Vercel (see `DEPLOYMENT.md`)
3. Update Supabase URLs for production

---

## 🆘 Troubleshooting Quick Links

- **Can't find API keys?** → Settings → API
- **Tables not showing?** → Check SQL Editor for errors
- **Photos not uploading?** → Verify bucket is PUBLIC
- **Auth not working?** → Check URL Configuration
- **App won't start?** → Check `.env.local` file

---

**Setup Time:** ~30-40 minutes
**Status:** ⬜ Not Started | 🟡 In Progress | 🟢 Complete

