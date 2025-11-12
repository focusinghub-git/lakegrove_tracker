# 🔧 Fix: Row-Level Security Policy Error

## Problem
Error: `new row violates row-level security policy for table "users"`

**Cause:** The `users` table has RLS enabled but is missing an INSERT policy to allow user registration.

---

## ✅ Solution: Add Missing RLS Policy

### Step 1: Go to Supabase SQL Editor

1. Go to **https://app.supabase.com**
2. Select your project: `lakegrove-maintenance-tracker`
3. Click **"SQL Editor"** in the left sidebar
4. Click **"New query"**

### Step 2: Run This SQL

Copy and paste this SQL:

```sql
-- Allow users to insert their own record during registration
CREATE POLICY "Users can insert their own profile"
  ON public.users FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Also allow users to update their own profile
CREATE POLICY "Users can update their own profile"
  ON public.users FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);
```

### Step 3: Click "Run"

After running, you should see: "Success. No rows returned"

---

## ✅ Verify Policies

1. Go to **Authentication** → **Policies** (or **Table Editor** → **users** → **Policies** tab)
2. You should see these policies for `users` table:
   - ✅ "Users can view their own profile" (SELECT)
   - ✅ "Users can view society members" (SELECT)
   - ✅ "Users can insert their own profile" (INSERT) ← **NEW**
   - ✅ "Users can update their own profile" (UPDATE) ← **NEW**

---

## 🧪 Test Registration Now

1. **Restart dev server** (if running):
   ```bash
   # Stop: Ctrl+C
   # Start: npm run dev
   ```

2. **Try registration:**
   - Go to `http://localhost:5173/register`
   - Fill in the form
   - Submit

3. **Should work now!** ✅

---

## 📋 What This Policy Does

The INSERT policy allows:
- ✅ Authenticated users to create their own user record
- ✅ Only if the `id` matches their `auth.uid()` (from Supabase Auth)
- ✅ This ensures users can only create records for themselves

The UPDATE policy allows:
- ✅ Users to update their own profile
- ✅ Only their own record (matching `auth.uid()`)

---

## 🆘 Still Getting Error?

### Check 1: Policy Created
- Go to Table Editor → users → Policies tab
- Verify "Users can insert their own profile" policy exists

### Check 2: User is Authenticated
- Make sure `supabase.auth.signUp()` succeeds before inserting into users table
- Check browser console for auth errors

### Check 3: ID Matches
- The `id` in users table must match `auth.uid()`
- Registration code should use: `id: authData.user.id`

### Check 4: Society Record Exists
- Make sure you created the society record (from previous fix)
- Society UUID must exist in `societies` table

---

## ✅ Complete Checklist

- [ ] Society record created in Supabase
- [ ] INSERT policy added for users table
- [ ] UPDATE policy added for users table
- [ ] Policies verified in Supabase
- [ ] Dev server restarted
- [ ] Try registration again

---

**After adding the INSERT policy, registration should work! ✅**



