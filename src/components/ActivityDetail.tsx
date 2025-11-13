import { useState, useEffect } from 'react';
import { X, MessageSquare, Upload, Edit } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '../App';
import { CreateActivityModal } from './CreateActivityModal';

interface ActivityDetailProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  activity: any;
  onActivityUpdated?: () => void; // Callback when activity is updated
}

interface Comment {
  id: string;
  author_id: string;
  content: string;
  created_at: string;
  author?: {
    full_name: string;
    profile_image_url?: string;
  };
}

interface Photo {
  id: string;
  photo_url: string;
  photo_type: 'before' | 'during' | 'after' | 'general';
  description?: string;
  uploaded_by: string;
  created_at: string;
}

export const ActivityDetail = ({ open, onOpenChange, activity, onActivityUpdated }: ActivityDetailProps) => {
  const { user } = useAuth();
  const { toast } = useToast();

  const [comments, setComments] = useState<Comment[]>([]);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [newComment, setNewComment] = useState('');
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
  const [selectedPhotoType, setSelectedPhotoType] = useState<'before' | 'during' | 'after' | 'general'>('general');
  const [loadingComments, setLoadingComments] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [currentActivity, setCurrentActivity] = useState(activity);

  // Check if user can edit (same permissions as create, but residents can edit their own resident-type activities)
  const canEdit = user?.role && (
    ['rwa_admin', 'builder', 'vendor', 'super_admin'].includes(user.role) ||
    (user.role === 'resident' && currentActivity?.activity_type === 'resident' && currentActivity?.created_by === user.id)
  );

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [open]);

  // Update currentActivity when activity prop changes
  useEffect(() => {
    setCurrentActivity(activity);
  }, [activity]);

  // Fetch comments
  useEffect(() => {
    if (!activity?.id || !open) return;

    const fetchComments = async () => {
      try {
        setLoadingComments(true);
        const { data, error } = await supabase
          .from('comments')
          .select('*, author:users(full_name, profile_image_url)')
          .eq('activity_id', activity.id)
          .order('created_at', { ascending: true });

        if (error) throw error;
        setComments(data || []);
      } catch (error) {
        console.error('Error fetching comments:', error);
        toast({
          title: 'Error',
          description: 'Failed to load comments',
          variant: 'destructive',
        });
      } finally {
        setLoadingComments(false);
      }
    };

    const fetchPhotos = async () => {
      try {
        const { data, error } = await supabase
          .from('activity_photos')
          .select('*')
          .eq('activity_id', activity.id)
          .order('created_at', { ascending: false });

        if (error) throw error;
        setPhotos(data || []);
      } catch (error) {
        console.error('Error fetching photos:', error);
      }
    };

    fetchComments();
    fetchPhotos();
    
    // Refresh activity data when modal opens
    const refreshActivity = async () => {
      try {
        const { data, error } = await supabase
          .from('activities')
          .select('*')
          .eq('id', activity.id)
          .single();
        
        if (!error && data) {
          setCurrentActivity(data);
        }
      } catch (error) {
        console.error('Error refreshing activity:', error);
      }
    };
    
    refreshActivity();
  }, [activity?.id, open, toast]);

  // Handle activity update callback
  const handleActivityUpdated = async () => {
    if (onActivityUpdated) {
      onActivityUpdated();
    }
    // Refresh activity data
    try {
      const { data, error } = await supabase
        .from('activities')
        .select('*')
        .eq('id', activity.id)
        .single();
      
      if (!error && data) {
        setCurrentActivity(data);
      }
    } catch (error) {
      console.error('Error refreshing activity:', error);
    }
    setIsEditModalOpen(false);
  };

  // Handle comment submission
  const handleAddComment = async () => {
    if (!newComment.trim()) {
      toast({
        title: 'Error',
        description: 'Comment cannot be empty',
        variant: 'destructive',
      });
      return;
    }

    try {
      setIsSubmittingComment(true);
      const { error } = await supabase.from('comments').insert({
        activity_id: currentActivity.id,
        author_id: user?.id,
        content: newComment,
      });

      if (error) throw error;

      // Refetch comments
      const { data } = await supabase
        .from('comments')
        .select('*, author:users(full_name, profile_image_url)')
        .eq('activity_id', currentActivity.id)
        .order('created_at', { ascending: true });

      setComments(data || []);
      setNewComment('');

      toast({
        title: 'Success',
        description: 'Comment added successfully',
      });
    } catch (error) {
      console.error('Error adding comment:', error);
      toast({
        title: 'Error',
        description: 'Failed to add comment',
        variant: 'destructive',
      });
    } finally {
      setIsSubmittingComment(false);
    }
  };

  // Handle photo upload
  const handlePhotoUpload = async (file: File) => {
    if (!file) return;

    try {
      setIsUploadingPhoto(true);

      // Upload file to Supabase Storage
      const fileName = `${currentActivity.id}/${Date.now()}_${file.name}`;
      const { error: uploadError } = await supabase.storage
        .from('activity-photos')
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      // Get public URL
      const {
        data: { publicUrl },
      } = supabase.storage.from('activity-photos').getPublicUrl(fileName);

      // Save photo record
      const { error: recordError } = await supabase.from('activity_photos').insert({
        activity_id: currentActivity.id,
        uploaded_by: user?.id,
        photo_url: publicUrl,
        photo_type: selectedPhotoType,
      });

      if (recordError) throw recordError;

      // Refetch photos
      const { data: photosData } = await supabase
        .from('activity_photos')
        .select('*')
        .eq('activity_id', currentActivity.id)
        .order('created_at', { ascending: false });

      setPhotos(photosData || []);

      toast({
        title: 'Success',
        description: 'Photo uploaded successfully',
      });
    } catch (error) {
      console.error('Error uploading photo:', error);
      toast({
        title: 'Error',
        description: 'Failed to upload photo',
        variant: 'destructive',
      });
    } finally {
      setIsUploadingPhoto(false);
    }
  };

  if (!open || !currentActivity) return null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'in_progress':
        return 'bg-blue-100 text-blue-800';
      case 'delayed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const groupedPhotos = {
    before: photos.filter((p) => p.photo_type === 'before'),
    during: photos.filter((p) => p.photo_type === 'during'),
    after: photos.filter((p) => p.photo_type === 'after'),
    general: photos.filter((p) => p.photo_type === 'general'),
  };

  if (!open) return null;

  return (
    <>
      <div 
        className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={(e) => {
          // Close modal when clicking on backdrop
          if (e.target === e.currentTarget) {
            onOpenChange(false);
          }
        }}
      >
        <div 
          className="bg-background rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-border/50 transform transition-all duration-200 scale-100"
          onClick={(e) => e.stopPropagation()}
        >
            {/* Header */}
            <div className="flex items-start justify-between p-6 border-b border-border sticky top-0 bg-background">
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-foreground">{currentActivity.title}</h2>
                <div className="flex items-center gap-2 mt-2">
                  <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(currentActivity.status)}`}>
                    {currentActivity.status.replace('_', ' ').toUpperCase()}
                  </span>
                  {currentActivity.priority && (
                    <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold">
                      {currentActivity.priority.toUpperCase()}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                {canEdit && (
                  <button
                    onClick={() => setIsEditModalOpen(true)}
                    className="inline-flex items-center gap-2 px-3 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition text-sm font-medium"
                    title="Edit Activity"
                  >
                    <Edit className="w-4 h-4" />
                    Edit
                  </button>
                )}
                <button
                  onClick={() => onOpenChange(false)}
                  className="text-muted-foreground hover:text-foreground transition"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

          {/* Body */}
          <div className="p-6 space-y-6">
            {/* Description */}
            <div>
              <h3 className="font-semibold text-foreground mb-2">Description</h3>
              <p className="text-muted-foreground">{currentActivity.description || 'No description provided'}</p>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-2 gap-4">
              {currentActivity.area && (
                <div>
                  <label className="text-sm font-semibold text-muted-foreground">Location</label>
                  <p className="text-foreground mt-1">{currentActivity.area}</p>
                </div>
              )}
              {currentActivity.activity_type && (
                <div>
                  <label className="text-sm font-semibold text-muted-foreground">Type</label>
                  <p className="text-foreground mt-1 capitalize">{currentActivity.activity_type}</p>
                </div>
              )}
              {currentActivity.expected_completion_date && (
                <div>
                  <label className="text-sm font-semibold text-muted-foreground">Expected Completion</label>
                  <p className="text-foreground mt-1">{new Date(currentActivity.expected_completion_date).toLocaleDateString()}</p>
                </div>
              )}
              {currentActivity.budget && (
                <div>
                  <label className="text-sm font-semibold text-muted-foreground">Budget</label>
                  <p className="text-foreground mt-1">₹{currentActivity.budget.toLocaleString()}</p>
                </div>
              )}
            </div>

            {/* Photos */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">Photos</h3>

              {/* Photo Upload */}
              <div className="mb-4 p-4 border border-border rounded-lg bg-muted/50">
                <div className="flex items-center gap-2 mb-2">
                  <label className="text-sm font-semibold text-muted-foreground">Upload Photo:</label>
                  <select
                    value={selectedPhotoType}
                    onChange={(e) => setSelectedPhotoType(e.target.value as any)}
                    className="text-sm border border-border rounded px-2 py-1"
                  >
                    <option value="general">General</option>
                    <option value="before">Before</option>
                    <option value="during">During</option>
                    <option value="after">After</option>
                  </select>
                </div>
                <label className="cursor-pointer">
                  <div className="flex items-center justify-center gap-2 p-3 border-2 border-dashed border-border rounded hover:bg-muted transition">
                    <Upload className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Click to upload</span>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => e.target.files?.[0] && handlePhotoUpload(e.target.files[0])}
                    disabled={isUploadingPhoto}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Photos Grid */}
              {photos.length === 0 ? (
                <p className="text-muted-foreground text-sm">No photos uploaded yet</p>
              ) : (
                <div className="space-y-4">
                  {Object.entries(groupedPhotos).map(
                    ([type, typePhotos]) =>
                      typePhotos.length > 0 && (
                        <div key={type}>
                          <h4 className="text-sm font-semibold text-muted-foreground capitalize mb-2">{type} Photos</h4>
                          <div className="grid grid-cols-2 gap-2">
                            {typePhotos.map((photo) => (
                              <div key={photo.id} className="relative bg-muted rounded-lg overflow-hidden">
                                <img
                                  src={photo.photo_url}
                                  alt={photo.description}
                                  className="w-full h-32 object-cover hover:opacity-75 transition"
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      )
                  )}
                </div>
              )}
            </div>

            {/* Comments */}
            <div>
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <MessageSquare className="w-5 h-5" />
                Comments ({comments.length})
              </h3>

              {/* Comment List */}
              <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                {loadingComments ? (
                  <p className="text-muted-foreground text-sm">Loading comments...</p>
                ) : comments.length === 0 ? (
                  <p className="text-muted-foreground text-sm">No comments yet. Be the first to comment!</p>
                ) : (
                  comments.map((comment) => (
                    <div key={comment.id} className="bg-muted/50 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-sm text-foreground">
                          {comment.author?.full_name || 'Anonymous'}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {new Date(comment.created_at).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-sm text-foreground">{comment.content}</p>
                    </div>
                  ))
                )}
              </div>

              {/* Comment Input */}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Add a comment..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddComment()}
                  disabled={isSubmittingComment}
                  className="flex-1 px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                />
                <button
                  onClick={handleAddComment}
                  disabled={isSubmittingComment || !newComment.trim()}
                  className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 transition text-sm font-semibold"
                >
                  Post
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Edit Activity Modal */}
      {canEdit && (
        <CreateActivityModal
          open={isEditModalOpen}
          onOpenChange={setIsEditModalOpen}
          onActivityCreated={handleActivityUpdated}
          activity={currentActivity}
        />
      )}
    </>
  );
};
