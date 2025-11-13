import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { ActivityDetail } from '@/components/ActivityDetail';
import { LoadingSpinner } from '@/components/LoadingSpinner';

export const ActivityDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activity, setActivity] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchActivity = async () => {
    if (!id) return;
    
    try {
      setLoading(true);
      const { data, error } = await supabase.from('activities').select('*').eq('id', id).single();

      if (error) throw error;
      setActivity(data);
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to load activity',
        variant: 'destructive',
      });
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchActivity();
  }, [id, navigate, toast]);

  const handleActivityUpdated = () => {
    fetchActivity();
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!activity) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p>Activity not found</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <button
        onClick={() => navigate('/dashboard')}
        className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Dashboard
      </button>

      <ActivityDetail 
        open={true} 
        onOpenChange={() => navigate('/dashboard')} 
        activity={activity}
        onActivityUpdated={handleActivityUpdated}
      />
    </div>
  );
};

