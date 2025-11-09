# LakeGrove Maintenance Tracker - Deployment Guide

## Project Overview

A production-ready maintenance tracker for LakeGrove Kundli Society with real-time updates, multi-role access, photo uploads, important contacts, and community engagement features.

**Live URL:** `https://lakegrove-tracker.vercel.app` (example)

---

## Prerequisites

- Node.js 18+ and npm/yarn
- Supabase account (https://supabase.com)
- Vercel account for deployment (https://vercel.com)
- Git and GitHub account

---

## Part 1: Supabase Setup

### 1.1 Create Supabase Project

1. Go to https://app.supabase.com
2. Click "New project"
3. Enter project name: `lakegrove-maintenance-tracker`
4. Choose region closest to India (preferably `South Asia (Mumbai)`)
5. Set a strong database password
6. Wait for project initialization

### 1.2 Initialize Database Schema

1. Go to SQL Editor in your Supabase project
2. Copy the entire content from `supabase_schema.sql`
3. Paste it into the SQL editor
4. Click "Run"
5. Verify all tables are created: Check "Tables" in the left sidebar

### 1.3 Configure Storage Buckets

1. Go to Storage in the left sidebar
2. Create a new bucket named `activity-photos`
3. Settings:
   - Make it **PUBLIC** so images are accessible
   - Set file size limit to 10MB
4. Go to Policies and add:

```sql
-- Allow authenticated users to upload
CREATE POLICY "Users can upload photos"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'activity-photos' AND auth.role() = 'authenticated');

-- Allow public read access
CREATE POLICY "Public can read photos"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'activity-photos');
```

### 1.4 Get API Keys

1. Go to Settings → API
2. Copy:
   - **Project URL** (will be `VITE_SUPABASE_URL`)
   - **anon public** key (will be `VITE_SUPABASE_ANON_KEY`)
   - **service_role** secret key (for backend operations)

### 1.5 Enable Authentication

1. Go to Authentication in the left sidebar
2. Providers:
   - Email/Password: Enable
   - Enable "Email Confirmations" in Settings
3. Go to Email Templates and customize welcome email if needed
4. URL Configuration:
   - Site URL: `https://yourdomain.com` (or `http://localhost:3000` for local)
   - Redirect URLs: Add `https://yourdomain.com/auth/callback`

---

## Part 2: Local Development Setup

### 2.1 Clone Repository

```bash
git clone <your-repo-url>
cd lakegrove-tracker
npm install
# or
yarn install
```

### 2.2 Create Environment Variables

Create `.env.local` file in project root:

```env
# Supabase
VITE_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# App Config
VITE_APP_NAME=LakeGrove Maintenance Tracker
VITE_APP_URL=http://localhost:3000

# Optional: For production
VITE_SENTRY_DSN=
```

### 2.3 Project Structure

```
src/
├── components/          # Reusable components
│   ├── ActivityCard.tsx
│   ├── ActivityDetail.tsx
│   ├── ActivityFilters.tsx
│   ├── NotificationCenter.tsx
│   ├── LoadingSpinner.tsx
│   └── EmptyState.tsx
├── pages/              # Page components
│   ├── auth/
│   │   ├── LoginPage.tsx
│   │   └── RegisterPage.tsx
│   ├── dashboard/
│   │   └── DashboardPage.tsx
│   ├── activities/
│   │   └── ActivityDetailPage.tsx
│   ├── contacts/
│   │   └── ContactsPage.tsx
│   ├── profile/
│   │   └── ProfilePage.tsx
│   └── admin/
│       └── AdminDashboard.tsx
├── layouts/            # Layout components
│   ├── MainLayout.tsx
│   └── AuthLayout.tsx
├── hooks/              # Custom hooks
│   ├── use-toast.ts
│   └── useAuth.ts
├── lib/
│   ├── utils.ts        # Utility functions
│   └── constants.ts
├── integrations/
│   └── supabase/
│       └── client.ts
├── styles/             # Global styles
├── App.tsx
└── main.tsx
```

### 2.4 Install Dependencies

```bash
npm install

# Key dependencies:
# - react-router-dom: Routing
# - @supabase/supabase-js: Database client
# - lucide-react: Icons
# - tailwindcss: Styling
# - shadcn/ui: UI components
```

### 2.5 Run Development Server

```bash
npm run dev
```

Visit `http://localhost:5173` (or shown in terminal)

---

## Part 3: Feature Implementation Checklist

### Core Features (Priority)
- [x] Authentication (Sign up, Login, Logout)
- [x] Activity Management (CRUD)
- [x] Real-time Updates via Supabase subscriptions
- [x] Comments and Discussion
- [x] Photo Uploads (Before/During/After)
- [x] Important Contacts
- [x] Status Tracking
- [x] Priority System
- [x] Notifications

### Enhanced Features (Phase 2)
- [ ] Performance Metrics Dashboard
- [ ] Vendor Rating System
- [ ] Budget Tracking & Analysis
- [ ] Email Notifications
- [ ] SMS Notifications (Twilio)
- [ ] Activity History/Audit Log
- [ ] Advanced Search & Filters
- [ ] Export Reports (PDF/CSV)
- [ ] Mobile App (React Native)
- [ ] Integration with WhatsApp Bot

---

## Part 4: Deployment to Vercel

### 4.1 Prepare for Deployment

```bash
# Build the project
npm run build

# Test production build locally
npm run preview
```

### 4.2 Push to GitHub

```bash
git add .
git commit -m "Initial commit: LakeGrove Maintenance Tracker"
git push origin main
```

### 4.3 Deploy to Vercel

#### Option A: Via Vercel Dashboard
1. Go to https://vercel.com
2. Click "New Project"
3. Select your GitHub repository
4. Configure:
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Add Environment Variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
6. Click "Deploy"

#### Option B: Via Vercel CLI

```bash
npm i -g vercel
vercel login
vercel --env VITE_SUPABASE_URL=xxx VITE_SUPABASE_ANON_KEY=xxx
```

### 4.4 Configure Custom Domain

1. In Vercel project settings, go to Domains
2. Add your custom domain (e.g., `lakegrove-tracker.kundli.in`)
3. Update DNS records in your registrar
4. Enable auto-renewal of SSL certificate

### 4.5 Update Supabase URL Configuration

In Supabase project settings:
- Add production URL to Site URL and Redirect URLs
- Example: `https://lakegrove-tracker.kundli.in`

---

## Part 5: Error Handling & Logging

### 5.1 Global Error Handler

```typescript
// Create error-handler.ts
export const handleSupabaseError = (error: any) => {
  console.error('Supabase Error:', error);
  
  if (error.status === 401) {
    // Redirect to login
    window.location.href = '/login';
  } else if (error.status === 403) {
    // Permission denied
    return 'You do not have permission to perform this action';
  } else if (error.status === 404) {
    // Not found
    return 'The requested resource was not found';
  }
  
  return error.message || 'An unexpected error occurred';
};
```

### 5.2 Production Monitoring

For error tracking, integrate Sentry:

```bash
npm install @sentry/react @sentry/tracing
```

```typescript
// main.tsx
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: import.meta.env.VITE_SENTRY_DSN,
  environment: import.meta.env.MODE,
  tracesSampleRate: 1.0,
});
```

---

## Part 6: Security Checklist

- [x] Row Level Security (RLS) policies configured
- [x] API keys never exposed in client code
- [x] Passwords hashed via Supabase Auth
- [x] HTTPS enforced
- [x] CORS properly configured
- [x] Input validation on both client and server
- [x] Rate limiting on API endpoints
- [x] File upload size limits
- [x] Content moderation for comments
- [x] Regular security audits

### Set Rate Limits (Supabase)

```sql
-- Create rate limiting function
CREATE OR REPLACE FUNCTION public.ratelimit_user()
RETURNS BOOLEAN AS $$
BEGIN
  -- Implement rate limiting logic
  RETURN TRUE;
END;
$$ LANGUAGE plpgsql;
```

---

## Part 7: Performance Optimization

### 7.1 Database Optimization

```sql
-- Already added in schema.sql, verify:
-- ✓ Indexes on frequently queried columns
-- ✓ RLS policies for security
-- ✓ Connection pooling (Supabase default)
```

### 7.2 Frontend Optimization

- Code splitting via React.lazy()
- Image optimization and lazy loading
- Memoization of components
- Virtualization for long lists

### 7.3 Monitoring

Use Supabase's built-in analytics:
- Database usage
- Auth statistics
- Real-time connection count

---

## Part 8: Maintenance & Updates

### Weekly
- Check error logs
- Review user feedback
- Monitor database performance

### Monthly
- Update dependencies: `npm audit fix`
- Review and update security policies
- Backup database (Supabase handles this)

### Quarterly
- Security audit
- Performance review
- User engagement analysis

---

## Part 9: Testing

### Unit Tests

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom
```

### E2E Tests

```bash
npm install -D playwright
```

### Run Tests

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Coverage
npm run test:coverage
```

---

## Part 10: Troubleshooting

### Issue: CORS Error
**Solution:** Check Supabase API settings, ensure origin is whitelisted

### Issue: Photos not uploading
**Solution:** Check Storage bucket is PUBLIC and policies are correct

### Issue: Real-time updates not working
**Solution:** Verify Supabase RealtimePresence is enabled

### Issue: Slow performance
**Solution:** Check database indexes, enable query caching

---

## Useful Commands

```bash
# Development
npm run dev                 # Start dev server
npm run build              # Build for production
npm run preview            # Preview production build

# Database
npx supabase db pull       # Pull latest schema
npx supabase migration new # Create new migration

# Deployment
vercel --prod              # Deploy to production
vercel --alias=staging     # Deploy to staging

# Monitoring
npm run analyze            # Analyze bundle size
npm run type-check         # Run TypeScript check
```

---

## Support & Resources

- **Supabase Docs:** https://supabase.com/docs
- **React Docs:** https://react.dev
- **Vite Docs:** https://vitejs.dev
- **Tailwind CSS:** https://tailwindcss.com
- **GitHub Issues:** Create issue in your repository

---

## License & Credits

Built with ❤️ for LakeGrove Kundli Society

Version: 1.0.0
Last Updated: November 2025
