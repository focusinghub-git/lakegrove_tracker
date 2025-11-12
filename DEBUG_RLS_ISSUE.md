# 🐛 Debug: RLS Policy Still Not Working

## Current Issue
Even after creating policies, still getting: `new row violates row-level security policy for table "users"`

---

## 🔍 Diagnostic Steps

### Step 1: Verify Policies Exist

Run this in Supabase SQL Editor:

```sql
SELECT 
  policyname,
  cmd,
  roles,
  with_check
FROM pg_policies 
WHERE tablename = 'users';
```

**What to check:**
- ✅ Do you see "Users can insert their own profile" with cmd = "INSERT"?
- ✅ Does it have `with_check` = `(auth.uid() = id)`?
- ✅ Is `roles` = `{authenticated}`?

**If NO policies show up:**
- The policies weren't created
- Run `FIX_RLS_NOW.sql` script

---

### Step 2: Check Registration Flow

The issue might be timing - the user needs to be authenticated BEFORE inserting into users table.

**Current flow in RegisterPage.tsx:**
1. `supabase.auth.signUp()` - Creates auth user ✅
2. `supabase.from('users').insert()` - Creates user record ❌ (fails here)

**The problem:** The INSERT happens immediately after signUp, but the session might not be fully established.

---

### Step 3: Fix Registration Code

Update `src/pages/auth/RegisterPage.tsx` to wait for session:

```typescript
// After signUp, wait for session
const { data: authData, error: authError } = await supabase.auth.signUp({
  email: formData.email,
  password: formData.password,
});

if (authError) throw authError;

if (authData.user) {
  // Wait a moment for session to be established
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Get current session
  const { data: { session } } = await supabase.auth.getSession();
  
  if (!session) {
    throw new Error('Session not established. Please try again.');
  }
  
  // Now insert user record
  const { error: userError } = await supabase.from('users').insert([{
    id: authData.user.id,
    email: formData.email,
    full_name: formData.full_name,
    phone_number: formData.phone_number || null,
    society_id: formData.society_id,
    role: 'resident',
    is_verified: false,
  }]);
  
  if (userError) throw userError;
}
```

---

### Step 4: Alternative - Use Database Trigger

If RLS policies still don't work, we can use a database trigger instead.

**Create trigger in Supabase SQL Editor:**

```sql
-- Function to automatically create user record on auth signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, email, full_name, role, society_id, is_verified)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    'resident',
    '00000000-0000-0000-0000-000000000001', -- Default society
    false
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger on auth.users insert
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
```

**Then simplify RegisterPage.tsx** - remove the manual insert:

```typescript
// Just sign up - trigger will create user record
const { error: authError } = await supabase.auth.signUp({
  email: formData.email,
  password: formData.password,
  options: {
    data: {
      full_name: formData.full_name,
      phone_number: formData.phone_number,
    }
  }
});
```

---

## ✅ Recommended Solution

**Try this order:**

1. **First:** Run `FIX_RLS_NOW.sql` to create policies
2. **Verify:** Check policies exist with the query
3. **If still fails:** Update RegisterPage.tsx to wait for session (Step 3)
4. **If still fails:** Use database trigger approach (Step 4)

---

## 🧪 Test After Each Step

After each fix:
1. Restart dev server
2. Try registration
3. Check browser console for errors
4. Check Supabase logs (Dashboard → Logs)

---

**Let's start with Step 1 - verify policies exist first!**



