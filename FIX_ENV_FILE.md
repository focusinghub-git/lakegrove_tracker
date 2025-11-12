# 🔧 Fix: Missing Supabase Credentials

## Problem
Your `.env.local` file exists but is empty or missing the required Supabase credentials.

---

## ✅ Solution: Add Your Supabase Credentials

### Step 1: Get Your Supabase API Keys

1. Go to your Supabase project: https://app.supabase.com
2. Select your project: `lakegrove-maintenance-tracker`
3. Go to **Settings** (gear icon) → **API**
4. Copy these two values:
   - **Project URL** (looks like: `https://xxxxxxxxxxxx.supabase.co`)
   - **anon public** key (long string starting with `eyJ...`)

### Step 2: Update .env.local File

Open `.env.local` file in your project root and add:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.your-actual-key-here
VITE_APP_NAME=LakeGrove Maintenance Tracker
VITE_APP_URL=http://localhost:5173
```

**⚠️ Important:** Replace with YOUR actual values from Supabase!

---

## 📝 Quick Steps

1. **Open `.env.local`** file (in project root folder)
2. **Paste this template:**
   ```env
   VITE_SUPABASE_URL=
   VITE_SUPABASE_ANON_KEY=
   VITE_APP_NAME=LakeGrove Maintenance Tracker
   VITE_APP_URL=http://localhost:5173
   ```
3. **Fill in your Supabase credentials:**
   - Get URL from Supabase → Settings → API → Project URL
   - Get Key from Supabase → Settings → API → anon public key
4. **Save the file**
5. **Restart dev server** (important!)

---

## 🔄 Restart Dev Server

After updating `.env.local`, you MUST restart the dev server:

1. **Stop the server:** Press `Ctrl+C` in terminal
2. **Start again:**
   ```bash
   npm run dev
   ```

**Vite only reads `.env.local` when the server starts!**

---

## ✅ Verify It Works

After restarting, check:

1. **No error in browser console** (F12 → Console)
2. **App loads** (not white screen)
3. **Can see Login/Register page**

---

## 🆘 Still Not Working?

### Check 1: File Location
Make sure `.env.local` is in the **root** folder (same level as `package.json`):
```
lakegrove_tracker/
├── .env.local          ← HERE ✅
├── package.json
├── src/
└── ...
```

### Check 2: File Name
- Must be exactly `.env.local` (not `.env.local.txt`)
- No spaces in filename
- Starts with a dot

### Check 3: Values Format
- No quotes around values
- No spaces around `=`
- Each variable on its own line

**Correct:**
```env
VITE_SUPABASE_URL=https://xxxxx.supabase.co
```

**Wrong:**
```env
VITE_SUPABASE_URL = "https://xxxxx.supabase.co"  ❌
```

### Check 4: Restart Server
- Must restart `npm run dev` after changing `.env.local`
- Vite caches environment variables at startup

---

## 📋 Checklist

- [ ] `.env.local` file exists in project root
- [ ] File contains `VITE_SUPABASE_URL=...`
- [ ] File contains `VITE_SUPABASE_ANON_KEY=...`
- [ ] Values are from your Supabase project (Settings → API)
- [ ] No quotes around values
- [ ] Dev server restarted after updating file
- [ ] Browser refreshed (Ctrl+F5)

---

**After fixing, restart the dev server and the error should be gone! ✅**



