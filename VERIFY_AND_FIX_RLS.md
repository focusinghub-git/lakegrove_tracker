# 🔍 Verify and Fix RLS Policies

## Issue: Policies Not Showing / Table Empty

If you don't see the policies, let's verify and create them properly.

---

## Step 1: Check if SQL Ran Successfully

### In Supabase SQL Editor:

1. **Run this query to check existing policies:**
   ```sql
   SELECT 
     schemaname,
     tablename,
     policyname,
     permissive,
     roles,
     cmd,
     qual,
     with_check
   FROM pg_policies 
   WHERE tablename = 'users';
   ```

2. **If this returns no rows**, the policies don't exist yet.

---

## Step 2: Create Policies (Try Again)

### Option A: Using SQL Editor (Recommended)

1. Go to **SQL Editor** → **New query**
2. **Copy and paste this EXACT SQL:**

```sql
-- Drop existing policy if it exists (to avoid conflicts)
DROP POLICY IF EXISTS "Users can insert their own profile" ON public.users;
DROP POLICY IF EXISTS "Users can update their own profile" ON public.users;

-- Create INSERT policy
CREATE POLICY "Users can insert their own profile"
  ON public.users FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Create UPDATE policy  
CREATE POLICY "Users can update their own profile"
  ON public.users FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);
```

3. **Click "Run"**
4. **Check for success message** - Should say "Success" or show no errors

---

## Step 3: Verify Policies Were Created

### Method 1: Check via SQL Query

Run this in SQL Editor:

```sql
SELECT policyname, cmd 
FROM pg_policies 
WHERE tablename = 'users' 
ORDER BY policyname;
```

**You should see:**
- `Users can insert their own profile` | `INSERT`
- `Users can update their own profile` | `UPDATE`
- `Users can view their own profile` | `SELECT`
- `Users can view society members` | `SELECT`

### Method 2: Check via Table Editor

1. Go to **Table Editor** → **users** table
2. Click the **"Policies"** tab (next to "Data" and "Structure")
3. You should see all policies listed there

### Method 3: Check via Authentication → Policies

1. Go to **Authentication** → **Policies**
2. Select **"users"** from the table dropdown
3. You should see all policies

---

## Step 4: If Still Not Working - Use UI Method

### Create Policy via Supabase UI:

1. **Go to:** Table Editor → **users** table
2. **Click:** "Policies" tab
3. **Click:** "New Policy" button
4. **Select:** "Create policy from scratch"

**For INSERT Policy:**
- **Policy name:** `Users can insert their own profile`
- **Allowed operation:** `INSERT`
- **Target roles:** `authenticated`
- **USING expression:** Leave empty
- **WITH CHECK expression:** `auth.uid() = id`
- Click **"Review"** → **"Save policy"**

**For UPDATE Policy:**
- **Policy name:** `Users can update their own profile`
- **Allowed operation:** `UPDATE`
- **Target roles:** `authenticated`
- **USING expression:** `auth.uid() = id`
- **WITH CHECK expression:** `auth.uid() = id`
- Click **"Review"** → **"Save policy"**

---

## Step 5: Test Registration

After creating policies:

1. **Restart dev server:**
   ```bash
   # Stop: Ctrl+C
   npm run dev
   ```

2. **Try registration:**
   - Go to `http://localhost:5173/register`
   - Fill form and submit

---

## 🆘 Troubleshooting

### Issue: "Policy already exists"
**Solution:** The DROP POLICY statements in Option A will handle this

### Issue: "Permission denied"
**Solution:** Make sure you're logged into Supabase as project owner/admin

### Issue: "Syntax error"
**Solution:** Copy the SQL exactly as shown, no extra characters

### Issue: Still seeing "table is empty"
**Solution:** 
- Try refreshing the page
- Check you're looking at the right table (users, not auth.users)
- Try the UI method instead

---

## ✅ Quick Verification Query

Run this to see ALL policies on users table:

```sql
SELECT 
  policyname as "Policy Name",
  cmd as "Operation",
  roles as "Roles"
FROM pg_policies 
WHERE tablename = 'users';
```

**Expected output:**
```
Policy Name                          | Operation | Roles
-------------------------------------|-----------|---------------
Users can insert their own profile   | INSERT    | {authenticated}
Users can update their own profile   | UPDATE    | {authenticated}
Users can view their own profile     | SELECT    | {authenticated}
Users can view society members       | SELECT    | {authenticated}
```

---

**After creating the policies, registration should work! ✅**



