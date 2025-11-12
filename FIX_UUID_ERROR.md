# 🔧 Fix: Invalid UUID Error

## Problem
Error: `invalid input syntax for type uuid: "lakegrove-kundli"`

The registration code was using a string `"lakegrove-kundli"` instead of a valid UUID format.

---

## ✅ Solution: Two Steps Required

### Step 1: Create Society Record in Supabase (REQUIRED)

You need to create a society record in your Supabase database first.

1. **Go to Supabase:** https://app.supabase.com
2. **Select your project:** `lakegrove-maintenance-tracker`
3. **Open SQL Editor**
4. **Run this SQL:**

```sql
-- Create LakeGrove Kundli Society
INSERT INTO public.societies (id, name, address, city, state, postal_code, total_members)
VALUES (
  '00000000-0000-0000-0000-000000000001',
  'LakeGrove Kundli Society',
  'Sector XX, Kundli',
  'Kundli',
  'Haryana',
  '131028',
  0
)
ON CONFLICT (id) DO NOTHING;
```

5. **Verify it was created:**
   - Go to **Table Editor** → **societies**
   - You should see the record with ID: `00000000-0000-0000-0000-000000000001`

**✅ Society record created!**

---

### Step 2: Code Already Fixed ✅

I've already updated `RegisterPage.tsx` to use the correct UUID format:
- Changed from: `'lakegrove-kundli'` ❌
- Changed to: `'00000000-0000-0000-0000-000000000001'` ✅

---

## 🧪 Test Now

1. **Restart dev server** (if running):
   ```bash
   # Stop: Ctrl+C
   # Start: npm run dev
   ```

2. **Try registration again:**
   - Go to `http://localhost:5173`
   - Click "Sign up" or go to `/register`
   - Fill in the form
   - Submit

3. **Should work now!** ✅

---

## 🎯 Alternative: Use Your Own UUID

If you want to use a different UUID:

1. **Generate a UUID:**
   - Go to: https://www.uuidgenerator.net/
   - Copy a UUID (format: `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`)

2. **Create society with your UUID:**
   ```sql
   INSERT INTO public.societies (id, name, address, city, state, postal_code, total_members)
   VALUES (
     'your-uuid-here',  -- Replace with your UUID
     'LakeGrove Kundli Society',
     'Sector XX, Kundli',
     'Kundli',
     'Haryana',
     '131028',
     0
   );
   ```

3. **Update RegisterPage.tsx:**
   - Change line 16 to use your UUID:
   ```typescript
   society_id: 'your-uuid-here', // Your society UUID
   ```

---

## ✅ Verification Checklist

- [ ] Society record created in Supabase (Table Editor → societies)
- [ ] Society has UUID: `00000000-0000-0000-0000-000000000001`
- [ ] Code updated (already done ✅)
- [ ] Dev server restarted
- [ ] Try registration again

---

## 🆘 Still Getting Error?

### Check 1: Society Record Exists
- Go to Supabase → Table Editor → societies
- Verify record exists with the UUID

### Check 2: UUID Format
- Must be format: `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`
- No spaces, no quotes in SQL

### Check 3: Restart Server
- Must restart `npm run dev` after code changes

---

**After creating the society record, registration should work! ✅**



