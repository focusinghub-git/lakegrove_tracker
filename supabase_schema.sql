-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgjwt";

-- Users table with role-based access control
CREATE TABLE public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  phone_number TEXT,
  role TEXT NOT NULL CHECK (role IN ('resident', 'rwa_admin', 'builder', 'vendor', 'super_admin')),
  society_id UUID NOT NULL,
  is_verified BOOLEAN DEFAULT FALSE,
  profile_image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Society/Community information
CREATE TABLE public.societies (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL UNIQUE,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  postal_code TEXT,
  total_members INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Important contacts table
CREATE TABLE public.important_contacts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  society_id UUID NOT NULL REFERENCES public.societies(id) ON DELETE CASCADE,
  contact_type TEXT NOT NULL CHECK (contact_type IN ('emergency', 'rwa_admin', 'builder_contact', 'vendor_contact', 'utility')),
  name TEXT NOT NULL,
  phone_number TEXT NOT NULL,
  email TEXT,
  description TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_by UUID NOT NULL REFERENCES public.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Activities/Maintenance tickets
CREATE TABLE public.activities (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  society_id UUID NOT NULL REFERENCES public.societies(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'planned' CHECK (status IN ('planned', 'in_progress', 'completed', 'delayed', 'cancelled')),
  activity_type TEXT NOT NULL CHECK (activity_type IN ('rwa', 'builder', 'vendor', 'resident')),
  assigned_to UUID REFERENCES public.users(id),
  expected_completion_date TIMESTAMP WITH TIME ZONE,
  actual_completion_date TIMESTAMP WITH TIME ZONE,
  area TEXT,
  priority TEXT DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  budget NUMERIC(12, 2),
  actual_cost NUMERIC(12, 2),
  created_by UUID NOT NULL REFERENCES public.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Activity history/audit log
CREATE TABLE public.activity_history (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  activity_id UUID NOT NULL REFERENCES public.activities(id) ON DELETE CASCADE,
  field_changed TEXT,
  old_value TEXT,
  new_value TEXT,
  changed_by UUID NOT NULL REFERENCES public.users(id),
  change_reason TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Comments/Discussion
CREATE TABLE public.comments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  activity_id UUID NOT NULL REFERENCES public.activities(id) ON DELETE CASCADE,
  author_id UUID NOT NULL REFERENCES public.users(id),
  content TEXT NOT NULL,
  is_flagged BOOLEAN DEFAULT FALSE,
  flag_reason TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Photo uploads for activities
CREATE TABLE public.activity_photos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  activity_id UUID NOT NULL REFERENCES public.activities(id) ON DELETE CASCADE,
  uploaded_by UUID NOT NULL REFERENCES public.users(id),
  photo_url TEXT NOT NULL,
  photo_type TEXT CHECK (photo_type IN ('before', 'during', 'after', 'general')),
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Performance metrics
CREATE TABLE public.performance_metrics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  society_id UUID NOT NULL REFERENCES public.societies(id) ON DELETE CASCADE,
  metric_date DATE NOT NULL,
  total_activities INTEGER DEFAULT 0,
  completed_on_time INTEGER DEFAULT 0,
  delayed_activities INTEGER DEFAULT 0,
  vendor_id UUID REFERENCES public.users(id),
  rating NUMERIC(3, 2),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Notifications
CREATE TABLE public.notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  activity_id UUID REFERENCES public.activities(id),
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  notification_type TEXT NOT NULL CHECK (notification_type IN ('status_update', 'new_comment', 'mention', 'deadline_alert', 'system')),
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create indexes for better query performance
CREATE INDEX idx_users_society ON public.users(society_id);
CREATE INDEX idx_users_role ON public.users(role);
CREATE INDEX idx_activities_society ON public.activities(society_id);
CREATE INDEX idx_activities_status ON public.activities(status);
CREATE INDEX idx_activities_type ON public.activities(activity_type);
CREATE INDEX idx_activities_assigned ON public.activities(assigned_to);
CREATE INDEX idx_activities_created ON public.activities(created_at DESC);
CREATE INDEX idx_comments_activity ON public.comments(activity_id);
CREATE INDEX idx_comments_author ON public.comments(author_id);
CREATE INDEX idx_photos_activity ON public.activity_photos(activity_id);
CREATE INDEX idx_contacts_society ON public.important_contacts(society_id);
CREATE INDEX idx_notifications_user ON public.notifications(user_id);
CREATE INDEX idx_notifications_unread ON public.notifications(user_id, is_read);

-- Row Level Security (RLS) Policies

-- Enable RLS on all tables
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.societies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.important_contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.performance_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- Users RLS: Users can see their own profile and society members
CREATE POLICY "Users can view their own profile"
  ON public.users FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can view society members"
  ON public.users FOR SELECT
  USING (society_id = (SELECT society_id FROM public.users WHERE id = auth.uid()));

-- Activities RLS: Society members can see activities from their society
CREATE POLICY "Users can view activities from their society"
  ON public.activities FOR SELECT
  USING (society_id = (SELECT society_id FROM public.users WHERE id = auth.uid()));

CREATE POLICY "Users can create activities"
  ON public.activities FOR INSERT
  TO authenticated
  WITH CHECK (
    -- Check that the user exists
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid()
    )
    -- Ensure created_by matches the authenticated user
    AND created_by = auth.uid()
    -- Ensure society_id matches the user's society
    AND society_id = (SELECT society_id FROM public.users WHERE id = auth.uid())
    -- Allow non-resident roles to create any activity type, or residents to create only 'resident' type activities
    AND (
      EXISTS (
        SELECT 1 FROM public.users 
        WHERE id = auth.uid() 
        AND role IN ('rwa_admin', 'builder', 'vendor', 'super_admin')
      )
      OR (
        EXISTS (
          SELECT 1 FROM public.users 
          WHERE id = auth.uid() 
          AND role = 'resident'
        )
        AND activity_type = 'resident'
      )
    )
  );

CREATE POLICY "Activity creators can update their activities"
  ON public.activities FOR UPDATE
  USING (created_by = auth.uid() OR (SELECT role FROM public.users WHERE id = auth.uid()) = 'super_admin');

-- Comments RLS: Society members can view and create comments
CREATE POLICY "Users can view comments from their society activities"
  ON public.comments FOR SELECT
  USING (
    activity_id IN (
      SELECT id FROM public.activities 
      WHERE society_id = (SELECT society_id FROM public.users WHERE id = auth.uid())
    )
  );

CREATE POLICY "Users can create comments"
  ON public.comments FOR INSERT
  WITH CHECK (author_id = auth.uid());

-- Photos RLS: Society members can view and upload photos
CREATE POLICY "Users can view photos from their society activities"
  ON public.activity_photos FOR SELECT
  USING (
    activity_id IN (
      SELECT id FROM public.activities 
      WHERE society_id = (SELECT society_id FROM public.users WHERE id = auth.uid())
    )
  );

CREATE POLICY "Users can upload photos"
  ON public.activity_photos FOR INSERT
  WITH CHECK (uploaded_by = auth.uid());

-- Notifications RLS: Users can only see their own notifications
CREATE POLICY "Users can view their own notifications"
  ON public.notifications FOR SELECT
  USING (user_id = auth.uid());
