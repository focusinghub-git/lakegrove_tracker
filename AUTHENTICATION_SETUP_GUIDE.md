# 🔐 Authentication Setup Guide

## Step-by-Step: Enable Email/Password Authentication

---

## Step 1: Navigate to Authentication

1. In Supabase dashboard, click **"Authentication"** in the left sidebar
2. You'll see several tabs: **Users**, **Policies**, **Providers**, **URL Configuration**, etc.

---

## Step 2: Enable Email Provider

1. Click the **"Providers"** tab
2. You'll see a list of authentication providers (Email, Google, GitHub, etc.)
3. Find **"Email"** in the list
4. **Toggle the switch** to **Enabled** ✅
5. **Email confirmations:** 
   - For **testing**: You can disable this (toggle OFF) - users can login immediately
   - For **production**: Keep it enabled - users must verify email before login
6. Click **"Save"** button at the bottom

**✅ Email provider is now enabled!**

---

## Step 3: Configure URLs

1. Still in **Authentication**, click the **"URL Configuration"** tab
2. You'll see two main sections:

### Site URL
- **Set to:** `http://localhost:5173`
- This is your local development URL

### Redirect URLs
- Click **"Add URL"** or the **"+"** button
- Add these URLs (one at a time):
  1. `http://localhost:5173`
  2. `http://localhost:5173/**`
  3. `http://localhost:5173/auth/callback` (optional but recommended)

3. Click **"Save"** after adding URLs

**Note:** After deploying to Vercel, you'll add your production URL here too.

---

## Step 4: (Optional) Configure Email Templates

1. In **Authentication**, click **"Email Templates"**
2. You can customize:
   - **Confirm signup** email
   - **Magic Link** email
   - **Change Email Address** email
   - **Reset Password** email

3. For now, you can use the default templates

---

## ✅ Verification Checklist

After setup, verify:

- [ ] Email provider is **Enabled** ✅
- [ ] Site URL is set to `http://localhost:5173`
- [ ] Redirect URLs include `http://localhost:5173/**`
- [ ] Settings are saved

---

## 🧪 Test Authentication

After setup, test it:

1. Start your app: `npm run dev`
2. Go to `http://localhost:5173`
3. Try to register a new user
4. Check your email (if email confirmation is enabled)
5. Try to login

**If registration/login works, authentication is configured correctly! ✅**

---

## 📝 What Happens Next

After authentication is set up:

1. Users can register with email/password
2. Users can login
3. Users are automatically added to `auth.users` table
4. Your app can access user info via `supabase.auth.getUser()`

---

## 🆘 Troubleshooting

### Issue: "Email provider not found"
**Solution:** Make sure you're on the "Providers" tab, not "Users" tab

### Issue: "Redirect URL mismatch"
**Solution:** Add your exact URL to Redirect URLs list

### Issue: "Email not sending"
**Solution:** 
- Check Supabase project settings
- For testing, you can disable email confirmation temporarily
- Check spam folder

### Issue: "User can't login after registration"
**Solution:** Check if email confirmation is required and user has verified email

---

## 🎯 Next Steps After Authentication

1. ✅ Storage policies added
2. ✅ Authentication configured
3. ⬜ Update `.env.local` with Supabase credentials
4. ⬜ Test locally: `npm run dev`
5. ⬜ Deploy to Vercel

---

**Authentication setup complete! ✅**



