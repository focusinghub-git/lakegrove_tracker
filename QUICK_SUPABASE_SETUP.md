# ⚡ Quick Supabase Setup (5-Minute Version)

## 🎯 Fast Track Setup

### 1. Create Project (2 min)
- Go to https://app.supabase.com
- New Project → Name: `lakegrove-maintenance-tracker`
- Region: South Asia (Mumbai)
- Wait for initialization

### 2. Get API Keys (1 min)
- Settings → API
- Copy: **Project URL** and **anon public** key

### 3. Run SQL Schema (1 min)
- SQL Editor → New Query
- Copy entire `supabase_schema.sql` → Paste → Run

### 4. Create Storage Bucket (1 min)
- Storage → New Bucket
- Name: `activity-photos`
- **Toggle PUBLIC** ✅
- Create

### 5. Add Storage Policies
- Click bucket → Policies → New Policy
- Run the SQL from `supabase_storage_policies.sql`

### 6. Enable Auth (30 sec)
- Authentication → Providers → Enable Email ✅
- URL Configuration → Site URL: `http://localhost:5173`
- Add Redirect: `http://localhost:5173/**`

### 7. Create .env.local (30 sec)
```env
VITE_SUPABASE_URL=your-url-here
VITE_SUPABASE_ANON_KEY=your-key-here
VITE_APP_NAME=LakeGrove Maintenance Tracker
VITE_APP_URL=http://localhost:5173
```

### 8. Test (30 sec)
```bash
npm run dev
```

**Done! ✅**

For detailed instructions, see `SUPABASE_SETUP_GUIDE.md`

