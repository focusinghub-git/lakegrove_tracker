# 🔧 Troubleshooting: Localhost Refused to Connect

## Common Causes & Solutions

### Issue: "localhost refused to connect" or "ERR_CONNECTION_REFUSED"

This means the development server isn't running or isn't accessible.

---

## ✅ Solution 1: Start the Development Server

The most common cause is that the server isn't running.

### Steps:

1. **Open Terminal/PowerShell** in your project folder
2. **Run this command:**
   ```bash
   npm run dev
   ```

3. **Wait for output** - You should see something like:
   ```
   VITE v5.x.x  ready in xxx ms
   
   ➜  Local:   http://localhost:5173/
   ➜  Network: use --host to expose
   ```

4. **Open your browser** and go to: `http://localhost:5173`

**If you see the Vite server message, the server is running! ✅**

---

## ✅ Solution 2: Check if Port 5173 is Already in Use

Sometimes another app is using port 5173.

### Check:
```bash
# In PowerShell
netstat -ano | findstr :5173
```

### If port is in use:
1. **Kill the process** using that port, OR
2. **Use a different port:**
   ```bash
   npm run dev -- --port 3000
   ```
   Then access: `http://localhost:3000`

---

## ✅ Solution 3: Verify .env.local File

Make sure your `.env.local` file exists and has correct values.

### Check file exists:
```bash
# In PowerShell
Test-Path .env.local
```

### Check file contents:
```bash
# In PowerShell (be careful - don't share keys publicly!)
Get-Content .env.local
```

### Required content:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
VITE_APP_NAME=LakeGrove Maintenance Tracker
VITE_APP_URL=http://localhost:5173
```

**⚠️ Important:** Replace with YOUR actual Supabase credentials!

---

## ✅ Solution 4: Check for Errors in Terminal

When you run `npm run dev`, check for errors:

### Common Errors:

**Error: "Missing Supabase credentials"**
- **Solution:** Check `.env.local` file exists and has correct values
- Restart the dev server after fixing

**Error: "Cannot find module"**
- **Solution:** Run `npm install` again

**Error: "Port already in use"**
- **Solution:** Use different port: `npm run dev -- --port 3000`

**Error: TypeScript errors**
- **Solution:** Check for syntax errors in your code

---

## ✅ Solution 5: Clear Cache and Restart

Sometimes cached files cause issues.

### Steps:
```bash
# Stop the server (Ctrl+C)
# Clear node_modules cache
rm -rf node_modules/.vite

# Or on Windows PowerShell:
Remove-Item -Recurse -Force node_modules\.vite -ErrorAction SilentlyContinue

# Restart server
npm run dev
```

---

## ✅ Solution 6: Verify Project Structure

Make sure all files are in the right place:

```
lakegrove_tracker/
├── .env.local          ← Must exist here
├── package.json
├── vite.config.ts
├── index.html
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   └── ...
└── node_modules/       ← Should exist after npm install
```

---

## 🧪 Step-by-Step Diagnostic

Run these commands one by one:

### 1. Check if you're in the right directory:
```bash
pwd
# Should show: .../lakegrove_tracker
```

### 2. Check if node_modules exists:
```bash
Test-Path node_modules
# Should return: True
```

### 3. Check if .env.local exists:
```bash
Test-Path .env.local
# Should return: True
```

### 4. Try starting the server:
```bash
npm run dev
```

### 5. Check what port it's using:
Look for output like: `Local: http://localhost:5173/`

---

## 🎯 Quick Fix Checklist

- [ ] Run `npm run dev` in terminal
- [ ] Wait for "ready" message
- [ ] Check terminal shows: `Local: http://localhost:5173/`
- [ ] Open browser to exact URL shown in terminal
- [ ] Check `.env.local` file exists
- [ ] Check `.env.local` has correct Supabase credentials
- [ ] Check no firewall blocking port 5173
- [ ] Try different browser
- [ ] Try incognito/private mode

---

## 🆘 Still Not Working?

### Try These:

1. **Use explicit host:**
   ```bash
   npm run dev -- --host
   ```

2. **Check Windows Firewall:**
   - Allow Node.js through firewall

3. **Try different port:**
   ```bash
   npm run dev -- --port 3000
   ```
   Then access: `http://localhost:3000`

4. **Check browser console:**
   - Press F12 in browser
   - Look for errors in Console tab

5. **Check terminal output:**
   - Look for any error messages
   - Share error message for help

---

## ✅ Expected Behavior

When everything works:

1. **Terminal shows:**
   ```
   VITE v5.x.x  ready in xxx ms
   
   ➜  Local:   http://localhost:5173/
   ➜  Network: use --host to expose
   ```

2. **Browser shows:**
   - Your app loads
   - No connection errors
   - Login/Register page visible

---

## 📝 Next Steps After Fixing

Once localhost works:

1. ✅ Test user registration
2. ✅ Test user login
3. ✅ Test creating activities
4. ✅ Test uploading photos
5. ✅ Deploy to Vercel

---

**Need more help? Share the exact error message from terminal!**



