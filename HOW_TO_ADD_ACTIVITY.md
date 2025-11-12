# How to Add an Activity to the Tracker

This guide explains how to add maintenance activities to the LakeGrove Maintenance Tracker.

## Prerequisites

**Important:** Only users with the following roles can create activities:
- `rwa_admin` (RWA Admin)
- `builder` (Builder)
- `vendor` (Vendor)
- `super_admin` (Super Admin)

**Residents** (`resident` role) cannot create activities - they can only view them.

## Method 1: Using the Web Interface (Recommended)

### Step 1: Access the Dashboard
1. Log in to the application
2. Navigate to the **Dashboard** page (you should be there by default after login)

### Step 2: Open the Create Activity Modal
You have **two ways** to open the create activity modal:

**Option A: Using the Header Button**
- Look for the **"New Activity"** button in the top-right corner of the dashboard header
- Click the button (it has a "+" icon)

**Option B: Using the Empty State Button**
- If you have no activities, you'll see an empty state message
- Click the **"Create Activity"** button in the center of the page

### Step 3: Fill Out the Activity Form

The form has the following fields:

#### Required Fields (marked with *)
1. **Title*** - A brief title describing the activity
   - Example: "Fix Elevator in Building A"
   - Example: "Repair Water Leak in Parking Area"

2. **Type*** - Select the type of activity:
   - **RWA** - Activities managed by the Resident Welfare Association
   - **Builder** - Activities related to builder responsibilities
   - **Vendor** - Activities handled by external vendors

3. **Priority*** - Select the priority level:
   - **Low** - Can be handled in due course
   - **Medium** - Standard priority (default)
   - **High** - Needs attention soon
   - **Urgent** - Requires immediate attention

#### Optional Fields

4. **Description** - Detailed description of the activity
   - Provide more context about what needs to be done
   - Include any relevant details or background information

5. **Area** - Location or area where the activity will take place
   - Example: "Building A - Ground Floor"
   - Example: "Parking Area - Section 2"
   - Example: "Swimming Pool Area"

6. **Expected Completion Date** - When you expect the activity to be completed
   - Select a date using the date picker
   - Leave blank if completion date is not yet determined

7. **Budget (₹)** - Estimated budget for the activity
   - Enter the amount in Indian Rupees
   - Example: `5000` for ₹5,000
   - Example: `15000.50` for ₹15,000.50
   - Leave blank if budget is not yet determined

### Step 4: Submit the Activity
1. Review all the information you've entered
2. Click the **"Create Activity"** button at the bottom of the form
3. Wait for the success message - "Activity created successfully"
4. The modal will close automatically
5. Your new activity will appear in the dashboard

### Example Activity Form

Here's an example of a complete activity:

- **Title:** Fix Elevator in Building A
- **Description:** Elevator is making unusual noises and stops between floors. Needs immediate inspection and repair.
- **Type:** Builder
- **Priority:** Urgent
- **Area:** Building A - Elevator Shaft
- **Expected Completion Date:** 2024-12-31
- **Budget:** 25000

## Method 2: Using SQL (For Administrators)

If you have direct database access, you can insert activities using SQL:

```sql
INSERT INTO public.activities (
  society_id,
  title,
  description,
  activity_type,
  priority,
  area,
  expected_completion_date,
  budget,
  status,
  created_by
)
VALUES (
  '00000000-0000-0000-0000-000000000001', -- Replace with your society_id
  'Fix Elevator in Building A',
  'Elevator is making unusual noises and stops between floors.',
  'builder',
  'urgent',
  'Building A - Elevator Shaft',
  '2024-12-31 23:59:59+00',
  25000.00,
  'planned',
  'YOUR_USER_ID_HERE' -- Replace with the user ID who is creating this
);
```

### SQL Field Reference

- `society_id` - UUID of the society (required)
- `title` - TEXT, activity title (required)
- `description` - TEXT, detailed description (optional)
- `activity_type` - Must be one of: `'rwa'`, `'builder'`, `'vendor'` (required)
- `priority` - Must be one of: `'low'`, `'medium'`, `'high'`, `'urgent'` (required, default: `'medium'`)
- `area` - TEXT, location/area (optional)
- `expected_completion_date` - TIMESTAMP WITH TIME ZONE (optional)
- `budget` - NUMERIC(12, 2), amount in rupees (optional)
- `status` - Must be one of: `'planned'`, `'in_progress'`, `'completed'`, `'delayed'`, `'cancelled'` (default: `'planned'`)
- `created_by` - UUID of the user creating the activity (required)

## Troubleshooting

### "Create Activity" Button Not Visible

**Possible Causes:**
1. **You're logged in as a Resident** - Residents cannot create activities
   - **Solution:** Contact an admin to change your role, or use an admin account

2. **User role not properly set** - Your user record might not have the correct role
   - **Solution:** Check your user record in the database:
     ```sql
     SELECT id, email, role FROM public.users WHERE email = 'your-email@example.com';
     ```
   - Update your role if needed:
     ```sql
     UPDATE public.users 
     SET role = 'rwa_admin' 
     WHERE email = 'your-email@example.com';
     ```

3. **Page not fully loaded** - Wait a moment and refresh the page

### Error: "Failed to create activity"

**Possible Causes:**
1. **Missing required fields** - Make sure Title, Type, and Priority are filled
2. **Database connection issue** - Check your internet connection
3. **Permission issue** - Your user might not have the correct permissions
4. **Invalid data format** - Check that dates and budget values are in the correct format

**Solution:**
- Check the browser console for detailed error messages
- Verify your user role has permission to create activities
- Ensure all required fields are filled correctly

### Activity Created But Not Showing

**Possible Causes:**
1. **Filters applied** - Check if any filters are active that might hide your activity
2. **Different society** - The activity might be associated with a different society
3. **Page needs refresh** - The dashboard should auto-refresh, but try refreshing manually

**Solution:**
- Clear all filters (set to "All")
- Check the activity was created with the correct `society_id`
- Refresh the page (F5 or Ctrl+R)

## Activity Statuses

When you create an activity, it starts with the status **"planned"**. The status can be updated later to:
- **planned** - Initial status when created
- **in_progress** - Work has started
- **completed** - Work is finished
- **delayed** - Behind schedule
- **cancelled** - Activity was cancelled

## Next Steps After Creating an Activity

1. **View the Activity** - Click on the activity card to see full details
2. **Add Comments** - Discuss the activity with team members
3. **Upload Photos** - Add photos related to the activity
4. **Update Status** - Change the status as work progresses
5. **Assign to Someone** - Assign the activity to a team member (if you have admin rights)

## Need Help?

If you encounter any issues:
1. Check the browser console for error messages
2. Verify your user role and permissions
3. Ensure you're connected to the internet
4. Try refreshing the page
5. Contact your system administrator


