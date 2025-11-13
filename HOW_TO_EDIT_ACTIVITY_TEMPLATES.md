# How to Add/Edit Activity Templates in the Dropdown Menu

This guide explains how to add or edit activity templates that appear in the dropdown menu when creating a new activity.

## 📍 Location

The activity templates are defined in:
**`src/components/CreateActivityModal.tsx`**

The templates array starts at **line 22** and is called `ACTIVITY_TEMPLATES`.

---

## ➕ How to Add a New Template

### Step 1: Open the File
Open `src/components/CreateActivityModal.tsx` in your code editor.

### Step 2: Find the Templates Array
Locate the `ACTIVITY_TEMPLATES` array (around line 22).

### Step 3: Add Your New Template
Add a new object to the array. Here's the format:

```typescript
{
  title: 'Your Activity Title',           // Required: Name of the activity
  description: 'Activity description',    // Required: Detailed description
  activity_type: 'rwa',                   // Required: 'rwa', 'builder', or 'vendor'
  priority: 'medium',                      // Required: 'low', 'medium', 'high', or 'urgent'
  area: 'Location Name',                   // Optional: Where the activity takes place
  budget: '15000',                         // Optional: Budget amount as a string
}
```

### Step 4: Choose the Right Category
Add your template in the appropriate section:
- **RWA Activities** - For RWA-managed activities (lines 23-87)
- **Builder Activities** - For builder responsibilities (lines 88-152)
- **Vendor Activities** - For vendor services (lines 153-194)

### Example: Adding a New RWA Template

```typescript
// RWA Activities
{
  title: 'Elevator Maintenance',
  description: 'Regular maintenance and inspection of elevator systems',
  activity_type: 'rwa',
  priority: 'high',
  area: 'Elevator Shaft',
  budget: '15000',
},
// Add your new template here:
{
  title: 'Intercom System Repair',
  description: 'Repair and maintenance of building intercom system',
  activity_type: 'rwa',
  priority: 'medium',
  area: 'All Floors',
  budget: '12000',
},
```

---

## ✏️ How to Edit an Existing Template

### Step 1: Open the File
Open `src/components/CreateActivityModal.tsx`

### Step 2: Find the Template
Locate the template you want to edit in the `ACTIVITY_TEMPLATES` array.

### Step 3: Modify the Fields
Update any of the following fields:
- `title` - Change the activity name
- `description` - Update the description
- `activity_type` - Change category (rwa/builder/vendor)
- `priority` - Change priority level
- `area` - Update location
- `budget` - Change budget amount

### Example: Editing a Template

**Before:**
```typescript
{
  title: 'Garden Landscaping',
  description: 'Maintenance and beautification of common garden areas',
  activity_type: 'rwa',
  priority: 'low',
  area: 'Common Garden',
  budget: '20000',
}
```

**After:**
```typescript
{
  title: 'Garden Landscaping & Maintenance',
  description: 'Comprehensive maintenance, beautification, and seasonal planting in common garden areas',
  activity_type: 'rwa',
  priority: 'medium',  // Changed from 'low' to 'medium'
  area: 'Common Garden & Terrace',
  budget: '25000',     // Increased budget
}
```

---

## 📋 Template Field Reference

| Field | Type | Required | Options/Format |
|-------|------|----------|----------------|
| `title` | string | ✅ Yes | Any descriptive title |
| `description` | string | ✅ Yes | Detailed description |
| `activity_type` | string | ✅ Yes | `'rwa'`, `'builder'`, or `'vendor'` |
| `priority` | string | ✅ Yes | `'low'`, `'medium'`, `'high'`, or `'urgent'` |
| `area` | string | ❌ No | Location/area name |
| `budget` | string | ❌ No | Budget amount as string (e.g., `'15000'`) |

---

## 🎯 How It Works

1. When a user clicks **"New Activity"** on the dashboard, the `CreateActivityModal` opens.
2. At the top of the form, there's a dropdown labeled **"Quick Select: Choose a Common Activity Template"**.
3. When a template is selected, it **auto-fills** all the form fields.
4. Users can still **modify** any field after selecting a template.
5. Templates are grouped by type (RWA, Builder, Vendor) in the dropdown.

---

## 💡 Tips

1. **Keep titles concise** - They appear in the dropdown menu
2. **Write clear descriptions** - Help users understand what the activity involves
3. **Use appropriate priorities** - Match the urgency level
4. **Group by type** - Add templates in the correct section (RWA/Builder/Vendor)
5. **Budget format** - Always use strings for budget (e.g., `'15000'` not `15000`)

---

## 🔄 After Making Changes

1. **Save the file** (`src/components/CreateActivityModal.tsx`)
2. **The changes will appear immediately** in the dropdown when you:
   - Refresh your browser (if running in development)
   - Or restart your development server

---

## ❓ Need to Edit Actual Activities (Not Templates)?

Currently, the app only supports:
- ✅ **Creating** new activities
- ✅ **Viewing** existing activities
- ❌ **Editing** existing activities (not yet implemented)

If you need to edit an existing activity (not a template), you would need to:
1. Delete the old activity
2. Create a new one with updated information

**OR** we can add an "Edit Activity" feature. Let me know if you'd like me to implement that!

---

## 📝 Example: Complete Template Addition

Here's a complete example of adding a new template for each category:

```typescript
const ACTIVITY_TEMPLATES: ActivityTemplate[] = [
  // RWA Activities
  // ... existing templates ...
  
  {
    title: 'Solar Panel Installation',
    description: 'Installation of solar panels for common area power supply',
    activity_type: 'rwa',
    priority: 'high',
    area: 'Terrace',
    budget: '200000',
  },
  
  // Builder Activities
  // ... existing templates ...
  
  {
    title: 'Balcony Railing Repair',
    description: 'Repair or replacement of damaged balcony railings',
    activity_type: 'builder',
    priority: 'high',
    area: 'All Floors',
    budget: '35000',
  },
  
  // Vendor Activities
  // ... existing templates ...
  
  {
    title: 'Lawn Mowing Service',
    description: 'Regular lawn mowing and grass trimming service',
    activity_type: 'vendor',
    priority: 'low',
    area: 'Garden & Common Areas',
    budget: '5000',
  },
];
```

---

## 🆘 Troubleshooting

**Templates not showing up?**
- Make sure you saved the file
- Check that the template object has all required fields
- Verify the `activity_type` matches one of: `'rwa'`, `'builder'`, `'vendor'`
- Ensure the `priority` is one of: `'low'`, `'medium'`, `'high'`, `'urgent'`
- Refresh your browser

**Template appears but fields don't auto-fill?**
- Check browser console for errors
- Verify the template structure matches the `ActivityTemplate` interface
- Make sure all string values are in quotes

---

## 📚 Related Files

- **Template Definition**: `src/components/CreateActivityModal.tsx` (lines 22-194)
- **Template Interface**: `src/components/CreateActivityModal.tsx` (lines 13-20)
- **Dropdown Rendering**: `src/components/CreateActivityModal.tsx` (lines 339-369)

