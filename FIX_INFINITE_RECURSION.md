# 🔧 Fix: Infinite Recursion in RLS Policies

## Problem

**Error:** `infinite recursion detected in policy for relation "users"`

**Cause:** The RLS policy "Users can view society members" queries the `users` table to check `society_id`, which triggers the same policy check again, causing infinite recursion.

## ✅ Immediate Fix

### Step 1: Run the Fix SQL

1. Go to **Supabase Dashboard** → **SQL Editor**
2. Open the file `fix_infinite_recursion_rls.sql` in this project
3. Copy and paste the entire SQL into the SQL Editor
4. Click **"Run"**

This will:
- Remove the problematic "Users can view society members" policy
- Recreate all policies without recursion
- Keep only the essential policies

### Step 2: Refresh Your Browser

After running the SQL:
1. **Refresh your browser** (Ctrl+R or F5)
2. **Try logging in again**

The app should now work! ✅

---

## What Changed

### Before (Causing Recursion):
```sql
-- This policy queries users table, causing recursion
CREATE POLICY "Users can view society members"
  ON public.users FOR SELECT
  TO authenticated
  USING (society_id = (SELECT society_id FROM public.users WHERE id = auth.uid()));
```

### After (Fixed):
```sql
-- Simple policy, no recursion
CREATE POLICY "Users can view their own profile"
  ON public.users FOR SELECT
  TO authenticated
  USING (auth.uid() = id);
```

---

## If You Need Society Member Viewing Later

If you need users to view other members of their society, we'll need to use a **security definer function** instead of a direct policy. This avoids recursion by running with elevated privileges.

Let me know if you need this feature, and I'll create the function for you.

---

## Current Policies (After Fix)

After running the fix, you'll have these policies:

1. ✅ **Users can view their own profile** (SELECT)
   - Users can only see their own record

2. ✅ **Users can insert their own profile** (INSERT)
   - Allows registration/trigger to create user records

3. ✅ **Users can update their own profile** (UPDATE)
   - Users can update their own information

---

## Test After Fix

1. **Refresh browser**
2. **Try logging in**
3. **Should work now!** ✅

If you still see errors, check the browser console and let me know what you see.



