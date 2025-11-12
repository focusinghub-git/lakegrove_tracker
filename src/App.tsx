import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

// Layouts
import { MainLayout } from '@/layouts/MainLayout';
import { AuthLayout } from '@/layouts/AuthLayout';

// Pages
import { LoginPage } from '@/pages/auth/LoginPage';
import { RegisterPage } from '@/pages/auth/RegisterPage';
import { DashboardPage } from '@/pages/dashboard/DashboardPage';
import { ActivityDetailPage } from '@/pages/activities/ActivityDetailPage';
import { ContactsPage } from '@/pages/contacts/ContactsPage';
import { ProfilePage } from '@/pages/profile/ProfilePage';
import { AdminDashboard } from '@/pages/admin/AdminDashboard';
import { NotFoundPage } from '@/pages/NotFoundPage';

// Components
import { LoadingSpinner } from '@/components/LoadingSpinner';

// Types
interface User {
  id: string;
  email: string;
  full_name: string;
  phone_number?: string | null;
  role: 'resident' | 'rwa_admin' | 'builder' | 'vendor' | 'super_admin';
  society_id: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  logout: () => Promise<void>;
}

export const AuthContext = React.createContext<AuthContextType | undefined>(undefined);

const ProtectedRoute = ({ children, requiredRoles }: { children: React.ReactNode; requiredRoles?: string[] }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRoles && !requiredRoles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const fetchingRef = React.useRef(false);
  const lastUserIdRef = React.useRef<string | null>(null);

  useEffect(() => {
    // Check current session
    const checkSession = async () => {
      // Prevent concurrent requests
      if (fetchingRef.current) {
        return;
      }

      try {
        fetchingRef.current = true;
        const {
          data: { session },
          error,
        } = await supabase.auth.getSession();

        if (error) {
          console.error('Session error:', error);
          setLoading(false);
          return;
        }

        if (!session?.user) {
          setUser(null);
          setLoading(false);
          return;
        }

        // If we already have this user, skip fetching
        if (lastUserIdRef.current === session.user.id) {
          setLoading(false);
          return;
        }

        lastUserIdRef.current = session.user.id;

        const { data: userData, error: userError } = await supabase
          .from('users')
          .select('*')
          .eq('id', session.user.id)
          .single();

        if (userError) {
          // If user doesn't exist (PGRST116), try to create it
          if (userError.code === 'PGRST116') {
            console.log('User record not found, creating...');
            const { data: newUser, error: createError } = await supabase
              .from('users')
              .insert({
                id: session.user.id,
                email: session.user.email || '',
                full_name: session.user.user_metadata?.full_name || session.user.email?.split('@')[0] || 'User',
                phone_number: session.user.user_metadata?.phone_number || null,
                role: 'resident',
                society_id: '00000000-0000-0000-0000-000000000001',
                is_verified: !!session.user.email_confirmed_at,
              })
              .select()
              .single();

            if (createError) {
              // If 409 (conflict), record might already exist - try to fetch it
              if (createError.code === '23505' || createError.status === 409) {
                console.log('User record already exists, fetching...');
                const { data: existingUser, error: fetchError } = await supabase
                  .from('users')
                  .select('*')
                  .eq('id', session.user.id)
                  .single();
                
                if (fetchError) {
                  console.error('Error fetching existing user:', fetchError);
                  // Don't throw - just set user to null and stop
                  setUser(null);
                } else {
                  setUser(existingUser);
                }
              } else {
                console.error('Error creating user record:', createError);
                // Don't throw - just set user to null and stop
                setUser(null);
              }
            } else {
              setUser(newUser);
            }
          } else {
            // For other errors, log but don't throw to prevent loops
            console.error('Error fetching user:', userError);
            setUser(null);
          }
        } else {
          setUser(userData);
        }
      } catch (error: any) {
        // Check for network resource errors - don't retry these
        if (error?.message?.includes('ERR_INSUFFICIENT_RESOURCES') || 
            error?.code === 'ERR_INSUFFICIENT_RESOURCES') {
          console.error('Network resources exhausted. Please refresh the page.');
          setUser(null);
        } else {
          console.error('Session check error:', error);
        }
      } finally {
        setLoading(false);
        fetchingRef.current = false;
      }
    };

    checkSession();

    // Subscribe to auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      // Prevent concurrent requests
      if (fetchingRef.current) {
        return;
      }

      // Only process SIGNED_IN and TOKEN_REFRESHED events to avoid loops
      if (event !== 'SIGNED_IN' && event !== 'TOKEN_REFRESHED' && event !== 'SIGNED_OUT') {
        return;
      }

      if (session?.user) {
        // If we already have this user, skip fetching
        if (lastUserIdRef.current === session.user.id) {
          return;
        }

        setLoading(true);
        try {
          fetchingRef.current = true;
          lastUserIdRef.current = session.user.id;

          const { data: userData, error: userError } = await supabase
            .from('users')
            .select('*')
            .eq('id', session.user.id)
            .single();

          if (userError) {
            // If user doesn't exist (PGRST116), try to create it
            if (userError.code === 'PGRST116') {
              console.log('User record not found in auth state change, creating...');
              const { data: newUser, error: createError } = await supabase
                .from('users')
                .insert({
                  id: session.user.id,
                  email: session.user.email || '',
                  full_name: session.user.user_metadata?.full_name || session.user.email?.split('@')[0] || 'User',
                  phone_number: session.user.user_metadata?.phone_number || null,
                  role: 'resident',
                  society_id: '00000000-0000-0000-0000-000000000001',
                  is_verified: !!session.user.email_confirmed_at,
                })
                .select()
                .single();

              if (createError) {
                // If 409 (conflict), record might already exist - try to fetch it
                if (createError.code === '23505' || createError.status === 409) {
                  console.log('User record already exists, fetching...');
                  const { data: existingUser, error: fetchError } = await supabase
                    .from('users')
                    .select('*')
                    .eq('id', session.user.id)
                    .single();
                  
                  if (fetchError) {
                    console.error('Error fetching existing user:', fetchError);
                    setUser(null);
                  } else {
                    setUser(existingUser);
                  }
                } else {
                  console.error('Error creating user record:', createError);
                  setUser(null);
                }
              } else {
                setUser(newUser);
              }
            } else {
              console.error('Error fetching user data:', userError);
              setUser(null);
            }
          } else {
            setUser(userData);
          }
        } catch (error: any) {
          // Check for network resource errors - don't retry these
          if (error?.message?.includes('ERR_INSUFFICIENT_RESOURCES') || 
              error?.code === 'ERR_INSUFFICIENT_RESOURCES') {
            console.error('Network resources exhausted. Please refresh the page.');
            setUser(null);
          } else {
            console.error('Error in auth state change:', error);
            setUser(null);
          }
        } finally {
          setLoading(false);
          fetchingRef.current = false;
        }
      } else {
        setUser(null);
        lastUserIdRef.current = null;
        setLoading(false);
      }
    });

    return () => subscription?.unsubscribe();
  }, [toast]);

  const logout = async () => {
    try {
      await supabase.auth.signOut();
      setUser(null);
      toast({
        title: 'Success',
        description: 'Logged out successfully',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to logout',
        variant: 'destructive',
      });
    }
  };

  const authValue = {
    user,
    loading,
    logout,
  };

  return (
    <AuthContext.Provider value={authValue}>
      <Router
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true,
        }}
      >
        <Routes>
          {/* Auth Routes */}
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
          </Route>

          {/* Protected Routes */}
          <Route
            element={
              <ProtectedRoute>
                <MainLayout />
                <Outlet />
              </ProtectedRoute>
            }
          >
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/activities/:id" element={<ActivityDetailPage />} />
            <Route path="/contacts" element={<ContactsPage />} />
            <Route path="/profile" element={<ProfilePage />} />

            {/* Admin Routes */}
            <Route
              path="/admin/*"
              element={
                <ProtectedRoute requiredRoles={['rwa_admin', 'super_admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
          </Route>

          {/* 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Router>
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = React.useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthContext');
  }
  return context;
};

export default App;
