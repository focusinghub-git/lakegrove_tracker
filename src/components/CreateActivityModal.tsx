import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '../App';
import { useToast } from '@/hooks/use-toast';

interface CreateActivityModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onActivityCreated: () => void;
  activity?: any; // Optional: if provided, modal will be in edit mode
}

interface ActivityTemplate {
  title: string;
  description: string;
  activity_type: 'rwa' | 'builder' | 'vendor' | 'resident';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  area?: string;
  budget?: string;
}

const ACTIVITY_TEMPLATES: ActivityTemplate[] = [
  // RWA Activities
  {
    title: 'Elevator Maintenance',
    description: 'Regular maintenance and inspection of elevator systems',
    activity_type: 'rwa',
    priority: 'high',
    area: 'Elevator Shaft',
    budget: '15000',
  },
  {
    title: 'Water Supply Issue',
    description: 'Low water pressure or water supply disruption',
    activity_type: 'rwa',
    priority: 'urgent',
    area: 'Water Supply System',
    budget: '8000',
  },
  {
    title: 'Power Backup System Check',
    description: 'Inspection and maintenance of generator/UPS systems',
    activity_type: 'rwa',
    priority: 'high',
    area: 'Generator Room',
    budget: '12000',
  },
  {
    title: 'Garden Landscaping',
    description: 'Maintenance and beautification of common garden areas',
    activity_type: 'rwa',
    priority: 'low',
    area: 'Common Garden',
    budget: '20000',
  },
  {
    title: 'Security System Upgrade',
    description: 'Installation or upgrade of CCTV and security systems',
    activity_type: 'rwa',
    priority: 'high',
    area: 'Entrance & Common Areas',
    budget: '50000',
  },
  {
    title: 'Parking Area Repairs',
    description: 'Repair of potholes, marking, or lighting in parking area',
    activity_type: 'rwa',
    priority: 'medium',
    area: 'Parking Area',
    budget: '25000',
  },
  {
    title: 'Swimming Pool Maintenance',
    description: 'Cleaning, chemical treatment, and equipment maintenance',
    activity_type: 'rwa',
    priority: 'medium',
    area: 'Swimming Pool',
    budget: '15000',
  },
  {
    title: 'Garbage Disposal System',
    description: 'Improvement or repair of waste management system',
    activity_type: 'rwa',
    priority: 'high',
    area: 'Garbage Collection Area',
    budget: '10000',
  },
  // Builder Activities
  {
    title: 'Fix Elevator Malfunction',
    description: 'Elevator is not working properly or stuck between floors',
    activity_type: 'builder',
    priority: 'urgent',
    area: 'Elevator',
    budget: '30000',
  },
  {
    title: 'Water Leak Repair',
    description: 'Water leakage from pipes, walls, or ceiling',
    activity_type: 'builder',
    priority: 'urgent',
    area: 'Building Structure',
    budget: '15000',
  },
  {
    title: 'Electrical Wiring Issue',
    description: 'Electrical problems, short circuits, or wiring repairs',
    activity_type: 'builder',
    priority: 'urgent',
    area: 'Electrical System',
    budget: '20000',
  },
  {
    title: 'Plumbing Repairs',
    description: 'Blocked drains, broken pipes, or plumbing fixtures',
    activity_type: 'builder',
    priority: 'high',
    area: 'Plumbing System',
    budget: '12000',
  },
  {
    title: 'Building Paint Work',
    description: 'Exterior or interior painting of common areas',
    activity_type: 'builder',
    priority: 'medium',
    area: 'Common Areas',
    budget: '80000',
  },
  {
    title: 'Structural Repairs',
    description: 'Cracks in walls, foundation issues, or structural damage',
    activity_type: 'builder',
    priority: 'high',
    area: 'Building Structure',
    budget: '100000',
  },
  {
    title: 'Door/Window Repairs',
    description: 'Repair or replacement of doors, windows, or frames',
    activity_type: 'builder',
    priority: 'medium',
    area: 'Common Areas',
    budget: '18000',
  },
  {
    title: 'Roof Waterproofing',
    description: 'Waterproofing treatment for terrace or roof areas',
    activity_type: 'builder',
    priority: 'high',
    area: 'Terrace/Roof',
    budget: '60000',
  },
  // Vendor Activities
  {
    title: 'AC Servicing',
    description: 'Regular servicing and maintenance of AC units',
    activity_type: 'vendor',
    priority: 'medium',
    area: 'Common Areas',
    budget: '5000',
  },
  {
    title: 'Deep Cleaning Service',
    description: 'Deep cleaning of common areas, corridors, and lobbies',
    activity_type: 'vendor',
    priority: 'low',
    area: 'Common Areas',
    budget: '15000',
  },
  {
    title: 'Pest Control',
    description: 'Pest control treatment for common areas',
    activity_type: 'vendor',
    priority: 'medium',
    area: 'Entire Building',
    budget: '8000',
  },
  {
    title: 'Fire Safety Equipment Check',
    description: 'Inspection and maintenance of fire extinguishers and safety equipment',
    activity_type: 'vendor',
    priority: 'high',
    area: 'All Floors',
    budget: '12000',
  },
  {
    title: 'Carpet Cleaning',
    description: 'Professional cleaning of carpets in common areas',
    activity_type: 'vendor',
    priority: 'low',
    area: 'Lobby & Common Areas',
    budget: '10000',
  },
  // Resident Issues
  {
    title: 'Apartment Water Leak',
    description: 'Water leakage in my apartment from ceiling/walls/pipes',
    activity_type: 'resident',
    priority: 'urgent',
    area: 'Apartment',
    budget: '0',
  },
  {
    title: 'Electrical Issue in Apartment',
    description: 'Electrical problems, power cuts, or wiring issues in my apartment',
    activity_type: 'resident',
    priority: 'urgent',
    area: 'Apartment',
    budget: '0',
  },
  {
    title: 'Plumbing Problem',
    description: 'Blocked drains, broken pipes, or plumbing issues in my apartment',
    activity_type: 'resident',
    priority: 'high',
    area: 'Apartment',
    budget: '0',
  },
  {
    title: 'Door/Window Repair Needed',
    description: 'Door or window not closing properly, lock issues, or frame damage',
    activity_type: 'resident',
    priority: 'medium',
    area: 'Apartment',
    budget: '0',
  },
  {
    title: 'AC Not Working',
    description: 'Air conditioning unit not cooling properly or not functioning',
    activity_type: 'resident',
    priority: 'high',
    area: 'Apartment',
    budget: '0',
  },
  {
    title: 'Parking Space Issue',
    description: 'Issues with assigned parking space or parking area',
    activity_type: 'resident',
    priority: 'medium',
    area: 'Parking Area',
    budget: '0',
  },
  {
    title: 'Noise Complaint',
    description: 'Excessive noise from neighbors or common areas',
    activity_type: 'resident',
    priority: 'medium',
    area: 'Building',
    budget: '0',
  },
  {
    title: 'Security Concern',
    description: 'Security-related issues or safety concerns',
    activity_type: 'resident',
    priority: 'high',
    area: 'Building/Common Areas',
    budget: '0',
  },
  // Add your new templates here - Example:
  // {
  //   title: 'Your New Activity Title',
  //   description: 'Description of the activity',
  //   activity_type: 'rwa', // or 'builder' or 'vendor'
  //   priority: 'medium', // or 'low', 'high', 'urgent'
  //   area: 'Location/Area',
  //   budget: '15000', // Budget amount as string
  // },
];

export const CreateActivityModal = ({ open, onOpenChange, onActivityCreated, activity }: CreateActivityModalProps) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<string>('');
  const isEditMode = !!activity;
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    activity_type: 'rwa' as 'rwa' | 'builder' | 'vendor' | 'resident',
    priority: 'medium' as 'low' | 'medium' | 'high' | 'urgent',
    status: 'planned' as 'planned' | 'in_progress' | 'completed' | 'delayed' | 'cancelled',
    area: '',
    expected_completion_date: '',
    budget: '',
  });

  // Populate form when editing
  useEffect(() => {
    if (activity && open) {
      setFormData({
        title: activity.title || '',
        description: activity.description || '',
        activity_type: activity.activity_type || 'rwa',
        priority: activity.priority || 'medium',
        status: activity.status || 'planned',
        area: activity.area || '',
        expected_completion_date: activity.expected_completion_date 
          ? new Date(activity.expected_completion_date).toISOString().split('T')[0]
          : '',
        budget: activity.budget ? activity.budget.toString() : '',
      });
    } else if (!activity && open) {
      // Reset form for create mode - default to resident type if user is a resident
      setFormData({
        title: '',
        description: '',
        activity_type: user?.role === 'resident' ? 'resident' : 'rwa',
        priority: 'medium',
        status: 'planned',
        area: '',
        expected_completion_date: '',
        budget: '',
      });
      setSelectedTemplate('');
    }
  }, [activity, open, user?.role]);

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

  const handleTemplateSelect = (templateTitle: string) => {
    if (templateTitle === '') {
      // Clear form if "Select a template" is chosen
      setFormData({
        title: '',
        description: '',
        activity_type: 'rwa',
        priority: 'medium',
        status: 'planned',
        area: '',
        expected_completion_date: '',
        budget: '',
      });
      return;
    }

    const template = ACTIVITY_TEMPLATES.find((t) => t.title === templateTitle);
    if (template) {
      setFormData({
        title: template.title,
        description: template.description,
        activity_type: template.activity_type,
        priority: template.priority,
        status: 'planned',
        area: template.area || '',
        expected_completion_date: '',
        budget: template.budget || '',
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);
    try {
      if (isEditMode && activity) {
        // Update existing activity
        const { error } = await supabase
          .from('activities')
          .update({
            title: formData.title,
            description: formData.description || null,
            activity_type: formData.activity_type,
            priority: formData.priority,
            status: formData.status,
            area: formData.area || null,
            expected_completion_date: formData.expected_completion_date || null,
            budget: formData.budget ? parseFloat(formData.budget) : null,
          })
          .eq('id', activity.id);

        if (error) throw error;

        toast({
          title: 'Success',
          description: 'Activity updated successfully',
        });
      } else {
        // Create new activity
        const { error } = await supabase.from('activities').insert([
          {
            society_id: user.society_id,
            title: formData.title,
            description: formData.description || null,
            activity_type: formData.activity_type,
            priority: formData.priority,
            area: formData.area || null,
            expected_completion_date: formData.expected_completion_date || null,
            budget: formData.budget ? parseFloat(formData.budget) : null,
            status: 'planned',
            created_by: user.id,
          },
        ]);

        if (error) throw error;

        toast({
          title: 'Success',
          description: 'Activity created successfully',
        });

        setFormData({
          title: '',
          description: '',
          activity_type: user?.role === 'resident' ? 'resident' : 'rwa',
          priority: 'medium',
          status: 'planned',
          area: '',
          expected_completion_date: '',
          budget: '',
        });
        setSelectedTemplate('');
      }

      onOpenChange(false);
      onActivityCreated();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || (isEditMode ? 'Failed to update activity' : 'Failed to create activity'),
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4"
      onClick={(e) => {
        // Close modal when clicking on backdrop
        if (e.target === e.currentTarget) {
          onOpenChange(false);
        }
      }}
    >
      <div 
        className="bg-white dark:bg-gray-900 rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col transform transition-all duration-200 scale-100 border border-gray-200 dark:border-gray-700"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
            {isEditMode ? 'Edit Activity' : 'Create New Activity'}
          </h2>
          <button
            onClick={() => onOpenChange(false)}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors p-1 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1">
          <form onSubmit={handleSubmit} className="p-6 space-y-5 bg-white dark:bg-gray-900">
          {/* Activity Template Selector - Only show in create mode */}
          {!isEditMode && (
            <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Optional: Quick Select Template (or fill manually below)
              </label>
              <select
                value={selectedTemplate}
                onChange={(e) => {
                  setSelectedTemplate(e.target.value);
                  handleTemplateSelect(e.target.value);
                }}
                className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm"
              >
                <option value="">-- Skip template, fill manually --</option>
                <optgroup label="RWA Activities">
                  {ACTIVITY_TEMPLATES.filter((t) => t.activity_type === 'rwa').map((template) => (
                    <option key={template.title} value={template.title}>
                    {template.title}
                  </option>
                  ))}
                </optgroup>
                <optgroup label="Builder Activities">
                  {ACTIVITY_TEMPLATES.filter((t) => t.activity_type === 'builder').map((template) => (
                    <option key={template.title} value={template.title}>
                    {template.title}
                  </option>
                  ))}
                </optgroup>
                <optgroup label="Vendor Activities">
                  {ACTIVITY_TEMPLATES.filter((t) => t.activity_type === 'vendor').map((template) => (
                    <option key={template.title} value={template.title}>
                    {template.title}
                  </option>
                  ))}
                </optgroup>
                <optgroup label="Resident Issues">
                  {ACTIVITY_TEMPLATES.filter((t) => t.activity_type === 'resident').map((template) => (
                    <option key={template.title} value={template.title}>
                    {template.title}
                  </option>
                  ))}
                </optgroup>
              </select>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                💡 <strong>Tip:</strong> Leave this as "Skip template" to fill the form manually, or select a template to auto-fill common fields
              </p>
            </div>
          )}

          <div className="border-t border-gray-200 dark:border-gray-700 pt-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Title *</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => {
                  setFormData({ ...formData, title: e.target.value });
                  setSelectedTemplate(''); // Clear template selection when manually editing
                }}
                className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm"
                placeholder="Enter activity title"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => {
                setFormData({ ...formData, description: e.target.value });
                setSelectedTemplate(''); // Clear template selection when manually editing
              }}
              rows={4}
              className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm resize-none"
              placeholder="Enter activity description"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Type *</label>
              <select
                required
                value={formData.activity_type}
                onChange={(e) => {
                  setFormData({ ...formData, activity_type: e.target.value as any });
                  if (!isEditMode) setSelectedTemplate(''); // Clear template selection when manually editing
                }}
                disabled={user?.role === 'resident' && !isEditMode} // Residents can only create resident-type activities
                className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <option value="rwa">RWA</option>
                <option value="builder">Builder</option>
                <option value="vendor">Vendor</option>
                <option value="resident">Resident Issue</option>
              </select>
              {user?.role === 'resident' && !isEditMode && (
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Residents can only create Resident Issue type activities
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Priority *</label>
              <select
                required
                value={formData.priority}
                onChange={(e) => {
                  setFormData({ ...formData, priority: e.target.value as any });
                  if (!isEditMode) setSelectedTemplate(''); // Clear template selection when manually editing
                }}
                className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>
          </div>

          {/* Status field - Only show in edit mode */}
          {isEditMode && (
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Status *</label>
              <select
                required
                value={formData.status}
                onChange={(e) => {
                  setFormData({ ...formData, status: e.target.value as any });
                }}
                className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm"
              >
                <option value="planned">Planned</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="delayed">Delayed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Area</label>
            <input
              type="text"
              value={formData.area}
              onChange={(e) => {
                setFormData({ ...formData, area: e.target.value });
                setSelectedTemplate(''); // Clear template selection when manually editing
              }}
              className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm"
              placeholder="Enter area/location"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Expected Completion Date</label>
              <input
                type="date"
                value={formData.expected_completion_date}
                onChange={(e) => setFormData({ ...formData, expected_completion_date: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Budget (₹)</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={formData.budget}
                onChange={(e) => {
                  setFormData({ ...formData, budget: e.target.value });
                  setSelectedTemplate(''); // Clear template selection when manually editing
                }}
                className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm"
                placeholder="0.00"
              />
            </div>
          </div>

          {/* Footer with Actions */}
          <div className="flex justify-end gap-3 pt-6 border-t border-gray-200 dark:border-gray-700">
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="px-5 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-gray-700 dark:text-gray-300 text-sm font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium shadow-sm"
            >
              {loading ? (isEditMode ? 'Updating...' : 'Creating...') : (isEditMode ? 'Update Activity' : 'Create Activity')}
            </button>
          </div>
        </form>
        </div>
      </div>
    </div>
  );
};

