# LakeGrove Maintenance Tracker 🏢

A production-ready, real-time maintenance activity tracker for LakeGrove Kundli Society with multi-role access, photo documentation, community engagement, and comprehensive notification system.

**Live Demo:** https://lakegrove-tracker.vercel.app (coming soon)
**Repository:** https://github.com/lakegrove/maintenance-tracker

---

## ✨ Features

### Core Features
- ✅ **Real-time Activity Updates** - Live status changes via WebSockets
- ✅ **Multi-Role Dashboard** - Customized views for RWA, Builders, Vendors, and Residents
- ✅ **Activity Management** - Create, update, and track maintenance activities
- ✅ **Photo Documentation** - Before/During/After photos for work verification
- ✅ **Community Comments** - Residents can discuss activities and provide feedback
- ✅ **Important Contacts** - Quick access to emergency, RWA, builder, and vendor contact information
- ✅ **Status Tracking** - Planned → In Progress → Completed/Delayed
- ✅ **Priority System** - Low, Medium, High, Urgent prioritization
- ✅ **Budget Management** - Track budgeted vs. actual costs
- ✅ **Real-time Notifications** - Status updates, new comments, deadline alerts

### User Management
- ✅ **Role-Based Access Control** - Resident, RWA Admin, Builder, Vendor, Super Admin
- ✅ **Secure Authentication** - Email/Password with verification
- ✅ **User Profiles** - Profile management and preferences
- ✅ **Activity History** - Complete audit trail of all changes

### Community Features
- ✅ **Activity Filters** - By status, type, priority
- ✅ **Search Functionality** - Find activities quickly
- ✅ **Performance Metrics** - On-time completion rates, vendor ratings
- ✅ **Notification Center** - Centralized notification management
- ✅ **Export Reports** - Download activity data as CSV

### Admin Features
- ✅ **Moderation Tools** - Flag and manage comments
- ✅ **Performance Analytics** - Track completion rates and metrics
- ✅ **User Management** - Manage society members and roles
- ✅ **System Settings** - Configure society details

---

## 🚀 Tech Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool (Lightning fast ⚡)
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Lucide React** - Icon library
- **React Hot Toast** - Notifications

### Backend & Database
- **Supabase** - PostgreSQL + Auth + Storage + Real-time
- **PostgreSQL** - Database
- **Row Level Security** - Data protection

### Deployment
- **Vercel** - Hosting
- **GitHub** - Version control

---

## 📋 System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Frontend (React)                      │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Pages: Dashboard, Activities, Contacts, Profile,   │   │
│  │  Admin, Auth                                         │   │
│  └──────────────────────────────────────────────────────┘   │
└────────────────┬────────────────────────────────────────────┘
                 │ REST API + WebSockets
┌────────────────▼────────────────────────────────────────────┐
│                    Supabase (Backend)                        │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Auth: Email/Password, JWT Tokens                   │   │
│  │  API: PostgreSQL via Supabase Client                │   │
│  │  Real-time: Subscriptions & Notifications           │   │
│  │  Storage: Activity Photos (S3-compatible)           │   │
│  │  RLS: Row Level Security Policies                   │   │
│  └──────────────────────────────────────────────────────┘   │
└────────────────┬────────────────────────────────────────────┘
                 │
┌────────────────▼────────────────────────────────────────────┐
│                  PostgreSQL Database                         │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Users | Activities | Comments | Photos | Contacts  │   │
│  │  Notifications | Metrics | History                   │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

---

## 🏗️ Project Structure

```
lakegrove-tracker/
├── src/
│   ├── components/              # Reusable UI components
│   │   ├── ActivityCard.tsx
│   │   ├── ActivityDetail.tsx
│   │   ├── ActivityFilters.tsx
│   │   ├── NotificationCenter.tsx
│   │   ├── LoadingSpinner.tsx
│   │   └── EmptyState.tsx
│   ├── pages/                   # Page components
│   │   ├── auth/
│   │   │   ├── LoginPage.tsx
│   │   │   └── RegisterPage.tsx
│   │   ├── dashboard/
│   │   │   └── DashboardPage.tsx
│   │   ├── activities/
│   │   │   └── ActivityDetailPage.tsx
│   │   ├── contacts/
│   │   │   └── ContactsPage.tsx
│   │   ├── profile/
│   │   │   └── ProfilePage.tsx
│   │   ├── admin/
│   │   │   └── AdminDashboard.tsx
│   │   └── NotFoundPage.tsx
│   ├── layouts/                 # Layout components
│   │   ├── MainLayout.tsx
│   │   └── AuthLayout.tsx
│   ├── hooks/                   # Custom React hooks
│   │   ├── use-toast.ts
│   │   ├── useAuth.ts
│   │   └── useActivities.ts
│   ├── lib/
│   │   ├── utils.ts             # Utility functions
│   │   ├── constants.ts
│   │   └── types.ts
│   ├── integrations/
│   │   └── supabase/
│   │       ├── client.ts
│   │       └── middleware.ts
│   ├── styles/                  # Global CSS
│   │   ├── globals.css
│   │   └── variables.css
│   ├── App.tsx                  # Root component
│   └── main.tsx                 # Entry point
├── public/
│   ├── logo.svg
│   └── favicon.ico
├── tests/                       # Test files
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── .env.example
├── .env.local                   # Local environment (git ignored)
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
├── package.json
├── supabase_schema.sql          # Database schema
├── DEPLOYMENT.md                # Deployment guide
├── README.md                    # This file
└── .github/
    └── workflows/
        ├── build.yml
        └── deploy.yml
```

---

## 🔧 Installation & Setup

### Prerequisites
- Node.js 18+
- npm or yarn
- Supabase account
- Vercel account (for deployment)

### Local Development

1. **Clone Repository**
```bash
git clone https://github.com/lakegrove/maintenance-tracker.git
cd lakegrove-tracker
```

2. **Install Dependencies**
```bash
npm install
```

3. **Create Environment File**
```bash
cp .env.example .env.local
```

4. **Add Supabase Credentials**
Edit `.env.local`:
```env
VITE_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
VITE_APP_NAME=LakeGrove Maintenance Tracker
VITE_APP_URL=http://localhost:3000
```

5. **Setup Supabase Database**
```bash
# Create tables in Supabase
# Copy all SQL from supabase_schema.sql into Supabase SQL editor
# Or use: npx supabase db push
```

6. **Start Development Server**
```bash
npm run dev
```

Visit `http://localhost:5173`

---

## 📱 User Roles & Permissions

### Resident
- View all activities
- Add comments and photos
- View important contacts
- Receive notifications
- Rate vendors/builders

### RWA Admin
- Create and manage activities
- Assign activities to builders/vendors
- Update activity status
- Manage important contacts
- View performance metrics
- Moderate comments

### Builder
- View assigned activities
- Update activity status
- Upload photos
- Respond to comments
- View own performance

### Vendor
- View assigned activities
- Update activity status
- Upload photos
- Respond to comments
- View own performance

### Super Admin
- Full system access
- Manage users and roles
- System settings
- Access all data

---

## 🎯 Key Features Explained

### Activity Lifecycle

```
Planned → In Progress → Completed
   ↓
Delayed → In Progress → Completed
   ↓
Cancelled
```

### Photo Upload System

Files are stored in Supabase Storage with organization:
```
activity-photos/
├── {activity-id}/
│   ├── before_1.jpg
│   ├── during_1.jpg
│   └── after_1.jpg
```

### Real-time Notifications

1. **Status Updates** - When activity status changes
2. **New Comments** - When someone comments on your activity
3. **Mentions** - When you're mentioned in a comment
4. **Deadline Alerts** - 24 hours before deadline
5. **System** - Important announcements

### Performance Metrics

Tracked for vendors and builders:
- Total activities
- Completed on time
- Delayed activities
- Average rating (1-5 stars)
- Comment frequency

---

## 🔐 Security

### Authentication
- Email verification required
- JWT tokens for session management
- Secure password hashing with bcrypt
- Automatic session timeout

### Database Security
- Row Level Security (RLS) policies
- Column-level permissions
- API key management
- Encrypted sensitive data

### File Security
- File size limits (10MB per photo)
- Whitelist of allowed file types
- Malware scanning on uploads
- CDN for fast, secure delivery

---

## 📊 Database Schema

### Core Tables

**users**
```
id, email, full_name, phone_number, role, society_id, 
is_verified, profile_image_url, created_at, updated_at
```

**activities**
```
id, society_id, title, description, status, activity_type,
assigned_to, expected_completion_date, actual_completion_date,
area, priority, budget, actual_cost, created_by, created_at, updated_at
```

**comments**
```
id, activity_id, author_id, content, is_flagged,
flag_reason, created_at, updated_at
```

**activity_photos**
```
id, activity_id, uploaded_by, photo_url, photo_type,
description, created_at
```

**important_contacts**
```
id, society_id, contact_type, name, phone_number,
email, description, is_active, created_by, created_at, updated_at
```

**notifications**
```
id, user_id, activity_id, title, message,
notification_type, is_read, created_at
```

**performance_metrics**
```
id, society_id, metric_date, total_activities,
completed_on_time, delayed_activities, vendor_id, rating, notes, created_at
```

---

## 🚀 Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

### Quick Deploy to Vercel

```bash
# 1. Push to GitHub
git add .
git commit -m "deployment"
git push

# 2. Connect to Vercel (or auto-deploy from GitHub)
# 3. Add environment variables
# 4. Deploy!
```

---

## 📈 Performance Optimization

- **Code Splitting**: Automatic route-based splitting
- **Image Optimization**: Lazy loading and compression
- **Caching**: Browser caching + CDN caching
- **Database Indexing**: Optimized query indexes
- **Real-time Efficiency**: Subscription filtering

---

## 🧪 Testing

### Run Tests
```bash
npm run test                # Unit tests
npm run test:ui            # Test UI
npm run test:coverage      # Coverage report
npm run test:e2e           # End-to-end tests
```

### Test Coverage Target
- ✅ Components: 80%+
- ✅ Utilities: 90%+
- ✅ Pages: 70%+
- ✅ Overall: 80%+

---

## 🐛 Troubleshooting

### Issue: "Cannot find module '@supabase/supabase-js'"
```bash
npm install
```

### Issue: "CORS error"
Check Supabase API settings and allowed origins

### Issue: "Photos not uploading"
1. Check Storage bucket is PUBLIC
2. Verify file size < 10MB
3. Check file type is image

### Issue: "Real-time updates not working"
1. Verify Supabase Real-time is enabled
2. Check browser WebSocket connections
3. Review Supabase logs

---

## 📞 Support & Contact

- **Issue Tracker**: GitHub Issues
- **Email**: support@lakegrove.kundli.in
- **WhatsApp**: +91-XXXXX-XXXXX
- **Website**: https://lakegrove.kundli.in

---

## 📄 License

MIT License - See LICENSE.md

---

## 🙏 Acknowledgments

Built with ❤️ for the LakeGrove Kundli Society community.

**Special Thanks to:**
- Supabase team for excellent backend
- React community
- All contributors

---

## 📝 Changelog

### Version 1.0.0 (November 2025)
- ✨ Initial release
- ✅ Core features implemented
- ✅ Real-time updates working
- ✅ Mobile responsive design
- ✅ Production deployment ready

---

## 🎉 Getting Started in 5 Minutes

```bash
# 1. Clone
git clone https://github.com/lakegrove/maintenance-tracker.git

# 2. Install
cd lakegrove-tracker && npm install

# 3. Setup Supabase credentials in .env.local

# 4. Run
npm run dev

# 5. Visit http://localhost:5173
```

**That's it! Start tracking maintenance activities! 🚀**

---

Last Updated: November 2025
Maintainer: LakeGrove Dev Team
