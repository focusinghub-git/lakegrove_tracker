# ⚡ Quick Fix: Add Supabase Credentials to .env.local

## 🎯 The Problem
Your `.env.local` file is empty. You need to add your Supabase API keys.

---

## ✅ Quick Fix (2 Minutes)

### Step 1: Get Your Supabase Keys

1. **Go to:** https://app.supabase.com
2. **Select your project:** `lakegrove-maintenance-tracker`
3. **Click:** Settings (⚙️) → **API**
4. **Copy these two values:**

   **Project URL:**
   ```
   https://xxxxxxxxxxxx.supabase.co
   ```

   **anon public key:**
   ```
   eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.xxxxxxxxxxxx...
   ```

### Step 2: Update .env.local

1. **Open `.env.local`** file in your project root
2. **Add your credentials** (replace the empty values):

```env
VITE_SUPABASE_URL=https://your-actual-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.your-actual-key-here
VITE_APP_NAME=LakeGrove Maintenance Tracker
VITE_APP_URL=http://localhost:5173
```

**Example:**
```env
VITE_SUPABASE_URL=https://copxhosnkizxbddobtzp.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNvcHhob3Nua2l6eGJkZG9idHpwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzExMjM0NTAsImV4cCI6MjA0NjY5OTQ1MH0.xxxxxxxxxxxx
VITE_APP_NAME=LakeGrove Maintenance Tracker
VITE_APP_URL=http://localhost:5173
```

3. **Save the file** (Ctrl+S)

### Step 3: Restart Dev Server ⚠️ IMPORTANT!

**You MUST restart the server for changes to take effect:**

1. **Stop server:** Press `Ctrl+C` in terminal
2. **Start again:**
   ```bash
   npm run dev
   ```

---

## ✅ Verify It Works

After restarting:
1. Open `http://localhost:5173`
2. Check browser console (F12) - should be no errors
3. App should load (Login/Register page visible)

---

## 🆘 Common Mistakes

### ❌ Wrong:
```env
VITE_SUPABASE_URL = "https://xxxxx.supabase.co"  # Has spaces and quotes
```

### ✅ Correct:
```env
VITE_SUPABASE_URL=https://xxxxx.supabase.co  # No spaces, no quotes
```

### ❌ Wrong Location:
```
src/.env.local  # Wrong - inside src folder
```

### ✅ Correct Location:
```
lakegrove_tracker/.env.local  # Root folder, same as package.json
```

---

## 📋 Checklist

- [ ] Got Supabase URL from Settings → API
- [ ] Got Supabase anon key from Settings → API  
- [ ] Added both to `.env.local` file
- [ ] No quotes around values
- [ ] No spaces around `=`
- [ ] File saved
- [ ] Dev server restarted (`npm run dev`)
- [ ] Browser refreshed

---

**After adding credentials and restarting, the error will be gone! ✅**



