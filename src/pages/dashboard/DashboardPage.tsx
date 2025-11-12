import { useState, useEffect, useCallback, useRef } from 'react';
import { Building2, Plus } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/App';

// Components
import { ActivityCard } from '@/components/ActivityCard';
import { ActivityFilters } from '@/components/ActivityFilters';
import { ActivityDetail } from '@/components/ActivityDetail';
import { CreateActivityModal } from '@/components/CreateActivityModal';
import { NotificationCenter } from '@/components/NotificationCenter';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { EmptyState } from '@/components/EmptyState';

interface Activity {
  id: string;
  title: string;
  description: string | null;
  status: 'planned' | 'in_progress' | 'completed' | 'delayed' | 'cancelled';
  activity_type: 'rwa' | 'builder' | 'vendor';
  expected_completion_date: string | null;
  actual_completion_date: string | null;
  area: string | null;
  priority: string;
  budget: number | null;
  actual_cost: number | null;
  assigned_to: string | null;
  created_by: string;
  created_at: string;
  updated_at: string;
}

interface Stats {
  total: number;
  completed: number;
  inProgress: number;
  delayed: number;
  planned: number;
}

export const DashboardPage = () => {
  const { user } = useAuth();
  const { toast } = useToast();

  // State
  const [activities, setActivities] = useState<Activity[]>([]);
  const [stats, setStats] = useState<Stats>({
    total: 0,
    completed: 0,
    inProgress: 0,
    delayed: 0,
    planned: 0,
  });
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // Refs to prevent infinite loops
  const fetchingRef = useRef(false);
  const lastFetchParamsRef = useRef<string>('');
  const fetchActivitiesRef = useRef<() => Promise<void>>();

  // Fetch activities with real-time updates
  const fetchActivities = useCallback(async () => {
    // Prevent concurrent requests
    if (fetchingRef.current) {
      return;
    }

    // Skip if user or society_id is not available
    if (!user?.society_id) {
      setLoading(false);
      return;
    }

    // Create a unique key for this fetch based on parameters
    const fetchKey = `${user.society_id}-${statusFilter}-${typeFilter}-${priorityFilter}`;
    
    // Skip if we're fetching the same data (only skip if we have a previous fetch with same params)
    if (lastFetchParamsRef.current === fetchKey) {
      return;
    }

    try {
      fetchingRef.current = true;
      setLoading(true);
      
      let query = supabase.from('activities').select('*').eq('society_id', user.society_id);

      // Apply filters
      if (statusFilter !== 'all') {
        query = query.eq('status', statusFilter);
      }
      if (typeFilter !== 'all') {
        query = query.eq('activity_type', typeFilter);
      }
      if (priorityFilter !== 'all') {
        query = query.eq('priority', priorityFilter);
      }

      const { data, error } = await query.order('created_at', { ascending: false });

      if (error) throw error;

      setActivities(data || []);
      lastFetchParamsRef.current = fetchKey;

      // Calculate stats
      if (data) {
        setStats({
          total: data.length,
          completed: data.filter((a) => a.status === 'completed').length,
          inProgress: data.filter((a) => a.status === 'in_progress').length,
          delayed: data.filter((a) => a.status === 'delayed').length,
          planned: data.filter((a) => a.status === 'planned').length,
        });
      }
    } catch (error: any) {
      // Check for network resource errors - don't retry these
      if (error?.message?.includes('ERR_INSUFFICIENT_RESOURCES') || 
          error?.code === 'ERR_INSUFFICIENT_RESOURCES' ||
          error?.message?.includes('Failed to fetch')) {
        console.error('Network resources exhausted. Please refresh the page.');
        // Don't show toast for resource errors to avoid spam
      } else {
        console.error('Error fetching activities:', error);
        toast({
          title: 'Error',
          description: 'Failed to load activities',
          variant: 'destructive',
        });
      }
    } finally {
      setLoading(false);
      fetchingRef.current = false;
    }
  }, [user?.society_id, statusFilter, typeFilter, priorityFilter, toast]);

  // Keep ref updated with latest fetchActivities
  useEffect(() => {
    fetchActivitiesRef.current = fetchActivities;
  }, [fetchActivities]);

  // Set up real-time subscription (only when society_id changes)
  useEffect(() => {
    if (!user?.society_id) {
      setLoading(false);
      return;
    }

    // Initial fetch
    fetchActivities();

    // Subscribe to real-time changes
    const channel = supabase
      .channel(`activities:${user.society_id}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'activities',
          filter: `society_id=eq.${user.society_id}`,
        },
        (_payload) => {
          // Only fetch if not already fetching
          if (!fetchingRef.current && fetchActivitiesRef.current) {
            // Reset fetch params to allow refresh on real-time updates
            lastFetchParamsRef.current = '';
            fetchActivitiesRef.current();
            toast({
              title: 'Update',
              description: 'Activities updated',
            });
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.society_id]); // Only re-run when society_id changes

  // Separate effect for filter changes
  useEffect(() => {
    if (!user?.society_id) return;
    // Reset fetch params when filters change to allow new fetch
    lastFetchParamsRef.current = '';
    fetchActivities();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter, typeFilter, priorityFilter, user?.society_id]); // fetchActivities is stable due to useCallback

  // Filter activities based on search
  const filteredActivities = activities.filter((activity) =>
    activity.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    activity.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );


  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Building2 className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">LakeGrove Maintenance Tracker</h1>
                <p className="text-muted-foreground">Kundli Society - Stay updated on all maintenance activities</p>
                {/* Debug: Show current user role */}
                {user && (
                  <p className="text-xs text-muted-foreground mt-1">
                    Current Role: <span className="font-semibold">{user.role}</span>
                    {user.role === 'resident' && (
                      <span className="ml-2 text-orange-600">(Residents cannot create activities)</span>
                    )}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <NotificationCenter />
              {user?.role !== 'resident' && (
                <button
                  onClick={() => setIsCreateOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition"
                >
                  <Plus className="w-4 h-4" />
                  New Activity
                </button>
              )}
              {user?.role === 'resident' && (
                <div className="text-sm text-muted-foreground px-3 py-2 bg-muted rounded-lg">
                  Resident accounts can view activities only
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Stats */}
      <section className="border-b border-border bg-card shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="bg-background rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-primary">{stats.total}</div>
              <div className="text-sm text-muted-foreground">Total Activities</div>
            </div>
            <div className="bg-green-50 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-green-600">{stats.completed}</div>
              <div className="text-sm text-muted-foreground">Completed</div>
            </div>
            <div className="bg-blue-50 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">{stats.inProgress}</div>
              <div className="text-sm text-muted-foreground">In Progress</div>
            </div>
            <div className="bg-red-50 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-red-600">{stats.delayed}</div>
              <div className="text-sm text-muted-foreground">Delayed</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-gray-600">{stats.planned}</div>
              <div className="text-sm text-muted-foreground">Planned</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Filters and Search */}
        <div className="mb-8 space-y-4">
          <div>
            <input
              type="text"
              placeholder="Search activities..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <ActivityFilters
            statusFilter={statusFilter}
            typeFilter={typeFilter}
            priorityFilter={priorityFilter}
            onStatusChange={setStatusFilter}
            onTypeChange={setTypeFilter}
            onPriorityChange={setPriorityFilter}
          />
        </div>

        {/* Activities Grid */}
        {loading ? (
          <LoadingSpinner />
        ) : filteredActivities.length === 0 ? (
          <EmptyState
            title="No activities found"
            description={searchTerm ? 'Try adjusting your search or filters' : user?.role !== 'resident' ? 'Create your first maintenance activity' : 'No activities available yet'}
            icon={<Building2 className="w-12 h-12 text-muted-foreground" />}
            action={
              user?.role !== 'resident' && !searchTerm ? (
                <button
                  onClick={() => setIsCreateOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-medium"
                >
                  <Plus className="w-5 h-5" />
                  Create Activity
                </button>
              ) : null
            }
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredActivities.map((activity) => (
              <ActivityCard
                key={activity.id}
                activity={activity}
                onSelect={() => {
                  setSelectedActivity(activity);
                  setIsDetailOpen(true);
                }}
              />
            ))}
          </div>
        )}
      </main>

      {/* Modals */}
      <ActivityDetail open={isDetailOpen} onOpenChange={setIsDetailOpen} activity={selectedActivity} />

      {user?.role !== 'resident' && (
        <CreateActivityModal open={isCreateOpen} onOpenChange={setIsCreateOpen} onActivityCreated={fetchActivities} />
      )}
    </div>
  );
};
