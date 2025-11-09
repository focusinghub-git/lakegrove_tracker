import { useState, useEffect, useCallback } from 'react';
import { Building2, Plus, AlertCircle, CheckCircle, Clock, XCircle } from 'lucide-react';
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

  // Fetch activities with real-time updates
  const fetchActivities = useCallback(async () => {
    try {
      setLoading(true);
      let query = supabase.from('activities').select('*').eq('society_id', user?.society_id);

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
    } catch (error) {
      console.error('Error fetching activities:', error);
      toast({
        title: 'Error',
        description: 'Failed to load activities',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  }, [user?.society_id, statusFilter, typeFilter, priorityFilter, toast]);

  // Set up real-time subscription
  useEffect(() => {
    if (!user?.society_id) return;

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
        (payload) => {
          fetchActivities();
          toast({
            title: 'Update',
            description: 'Activities updated',
          });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user?.society_id, fetchActivities, toast]);

  // Filter activities based on search
  const filteredActivities = activities.filter((activity) =>
    activity.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    activity.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Status badge component
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'in_progress':
        return <Clock className="w-4 h-4 text-blue-500" />;
      case 'delayed':
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      case 'planned':
        return <Clock className="w-4 h-4 text-gray-500" />;
      default:
        return <XCircle className="w-4 h-4 text-gray-500" />;
    }
  };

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
            description={searchTerm ? 'Try adjusting your search or filters' : 'Create your first maintenance activity'}
            icon={<Building2 className="w-12 h-12 text-muted-foreground" />}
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
