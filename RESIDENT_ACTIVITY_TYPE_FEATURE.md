# Resident Activity Type Feature

## ✅ Feature Complete!

Residents can now create maintenance issue reports using the new **'Resident Issue'** activity type.

---

## 🎯 What Was Added

### 1. **New Activity Type: 'Resident'**
- Added `'resident'` as a valid activity type option
- Residents can now create activities of type "Resident Issue"
- Other roles (RWA Admin, Builder, Vendor) can also create resident-type activities if needed

### 2. **Resident Permissions**
- ✅ **Residents can CREATE** activities (but only "Resident Issue" type)
- ✅ **Residents can EDIT** their own resident-type activities
- ✅ **Residents can VIEW** all activities
- ❌ **Residents CANNOT** create RWA/Builder/Vendor type activities

### 3. **Resident-Specific Templates**
Added 8 pre-defined templates for common resident issues:
- Apartment Water Leak
- Electrical Issue in Apartment
- Plumbing Problem
- Door/Window Repair Needed
- AC Not Working
- Parking Space Issue
- Noise Complaint
- Security Concern

---

## 📍 Files Modified

1. **`supabase_schema.sql`**
   - Updated CHECK constraint to include `'resident'` in activity_type

2. **`add_resident_activity_type.sql`** (NEW)
   - Database migration script to update existing databases

3. **`src/components/CreateActivityModal.tsx`**
   - Added `'resident'` to TypeScript types
   - Added "Resident Issue" option to type dropdown
   - Added resident-specific templates
   - Default activity type set to 'resident' for resident users
   - Type dropdown disabled for residents (can only create resident-type)

4. **`src/components/ActivityFilters.tsx`**
   - Added "Resident Issue" filter option

5. **`src/components/ActivityDetail.tsx`**
   - Updated edit permissions: residents can edit their own resident-type activities

6. **`src/pages/dashboard/DashboardPage.tsx`**
   - Changed "New Activity" button to "Report Issue" for residents
   - Removed restriction preventing residents from creating activities
   - Updated UI messages

7. **`src/integrations/supabase/client.ts`**
   - Updated TypeScript types to include `'resident'`

---

## 🚀 How to Use

### For Residents:

1. **Report a Maintenance Issue**
   - Click the **"Report Issue"** button on the dashboard
   - The create activity modal will open

2. **Fill Out the Form**
   - **Type** is automatically set to "Resident Issue" (cannot be changed)
   - Select a template from "Resident Issues" section (optional)
   - Or fill out manually:
     - Title (required)
     - Description
     - Priority (Low/Medium/High/Urgent)
     - Area/Location
     - Expected Completion Date
     - Budget (usually 0 for resident issues)

3. **Submit**
   - Click **"Create Activity"**
   - Your issue will be visible to RWA Admins, Builders, and Vendors
   - You can edit your own issues later

### For Other Roles:

- Can create activities of any type including "Resident Issue"
- Can view and manage all resident-reported issues
- Can edit any activity (including resident issues)

---

## 🔧 Database Migration

### If you have an existing database:

Run the migration script to update the schema:

```sql
-- Run this in your Supabase SQL Editor
ALTER TABLE public.activities 
DROP CONSTRAINT IF EXISTS activities_activity_type_check;

ALTER TABLE public.activities 
ADD CONSTRAINT activities_activity_type_check 
CHECK (activity_type IN ('rwa', 'builder', 'vendor', 'resident'));
```

Or use the provided migration file: `add_resident_activity_type.sql`

---

## 🎨 UI Changes

### Dashboard Header
- **Before**: Residents saw "Resident accounts can view activities only"
- **After**: Residents see "Report Issue" button

### Create Activity Modal
- **Type Dropdown**: 
  - Shows "Resident Issue" option
  - Disabled for residents (locked to "Resident Issue")
  - Shows helper text: "Residents can only create Resident Issue type activities"

### Activity Filters
- Added "Resident Issue" option to Type filter dropdown

### Activity Templates
- New "Resident Issues" section in template dropdown
- 8 pre-defined templates for common issues

---

## 🔒 Permissions & Security

### Create Permissions:
- ✅ **Residents**: Can create "Resident Issue" type only
- ✅ **RWA Admin**: Can create all types
- ✅ **Builder**: Can create all types
- ✅ **Vendor**: Can create all types
- ✅ **Super Admin**: Can create all types

### Edit Permissions:
- ✅ **Residents**: Can edit their own resident-type activities
- ✅ **RWA Admin**: Can edit all activities
- ✅ **Builder**: Can edit all activities
- ✅ **Vendor**: Can edit all activities
- ✅ **Super Admin**: Can edit all activities

### View Permissions:
- ✅ **All roles**: Can view all activities

---

## 📋 Resident Activity Templates

1. **Apartment Water Leak** (Urgent)
   - Water leakage in apartment from ceiling/walls/pipes

2. **Electrical Issue in Apartment** (Urgent)
   - Electrical problems, power cuts, or wiring issues

3. **Plumbing Problem** (High)
   - Blocked drains, broken pipes, or plumbing issues

4. **Door/Window Repair Needed** (Medium)
   - Door or window not closing properly, lock issues

5. **AC Not Working** (High)
   - Air conditioning unit not cooling properly

6. **Parking Space Issue** (Medium)
   - Issues with assigned parking space

7. **Noise Complaint** (Medium)
   - Excessive noise from neighbors or common areas

8. **Security Concern** (High)
   - Security-related issues or safety concerns

---

## 💡 Use Cases

### Scenario 1: Resident Reports Water Leak
1. Resident logs in
2. Clicks "Report Issue"
3. Selects "Apartment Water Leak" template
4. Adds apartment number and details
5. Sets priority to "Urgent"
6. Submits issue
7. RWA Admin/Builder sees the issue and can assign it

### Scenario 2: Resident Edits Their Issue
1. Resident opens their reported issue
2. Clicks "Edit" button (only visible on their own issues)
3. Updates description or adds more details
4. Saves changes

### Scenario 3: RWA Admin Views Resident Issues
1. RWA Admin filters by "Resident Issue" type
2. Sees all resident-reported issues
3. Can assign, update status, or add comments
4. Can change type if needed (e.g., escalate to Builder)

---

## 🐛 Troubleshooting

**Residents can't see "Report Issue" button?**
- Check user role in database - should be `'resident'`
- Refresh the page
- Check browser console for errors

**Type dropdown not disabled for residents?**
- Verify `user?.role === 'resident'` is working
- Check that activity type defaults to 'resident'

**Can't create resident-type activity?**
- Run the database migration script
- Verify CHECK constraint includes 'resident'
- Check RLS policies allow inserts

**Residents can't edit their issues?**
- Verify `created_by` field matches `user.id`
- Check that `activity_type === 'resident'`
- Ensure activity belongs to the logged-in resident

---

## 📝 Notes

- **Budget**: Resident issues typically have budget = 0 (residents don't pay for maintenance)
- **Status**: Resident issues start as "planned" and can be updated by admins
- **Assignment**: RWA Admins can assign resident issues to builders/vendors
- **Type Change**: Admins can change resident issues to other types if needed

---

## 🎉 Success!

Residents can now:
- ✅ Report maintenance issues
- ✅ Use pre-defined templates
- ✅ Edit their own issues
- ✅ Track issue status
- ✅ View all activities

The system now supports a complete workflow from resident issue reporting to resolution! 🚀

