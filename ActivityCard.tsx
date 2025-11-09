import { Calendar, MapPin, Users, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import { formatDate, getTimeRemaining, getPriorityColor, getStatusColor } from '@/lib/utils';

interface ActivityCardProps {
  activity: {
    id: string;
    title: string;
    description: string | null;
    status: string;
    activity_type: string;
    expected_completion_date: string | null;
    area: string | null;
    priority: string;
    budget: number | null;
    actual_cost: number | null;
    assigned_to: string | null;
  };
  onSelect: () => void;
}

export const ActivityCard = ({ activity, onSelect }: ActivityCardProps) => {
  const getStatusIcon = () => {
    switch (activity.status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'in_progress':
        return <Clock className="w-5 h-5 text-blue-500" />;
      case 'delayed':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  const getActivityTypeBadge = () => {
    const badges: Record<string, { bg: string; text: string }> = {
      rwa: { bg: 'bg-purple-100', text: 'text-purple-800' },
      builder: { bg: 'bg-blue-100', text: 'text-blue-800' },
      vendor: { bg: 'bg-orange-100', text: 'text-orange-800' },
    };

    const badge = badges[activity.activity_type] || badges.rwa;
    return (
      <span className={`inline-block px-2 py-1 rounded text-xs font-semibold ${badge.bg} ${badge.text}`}>
        {activity.activity_type.toUpperCase()}
      </span>
    );
  };

  const timeRemaining = activity.expected_completion_date ? getTimeRemaining(activity.expected_completion_date) : null;
  const isOverdue =
    activity.expected_completion_date &&
    activity.status !== 'completed' &&
    new Date(activity.expected_completion_date) < new Date();

  return (
    <div
      onClick={onSelect}
      className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition cursor-pointer group"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex-1">
          <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition line-clamp-2">
            {activity.title}
          </h3>
          <div className="flex items-center gap-2 mt-2">
            {getActivityTypeBadge()}
            <span
              className={`inline-block px-2 py-1 rounded text-xs font-semibold ${getPriorityColor(activity.priority)}`}
            >
              {activity.priority.charAt(0).toUpperCase() + activity.priority.slice(1)}
            </span>
          </div>
        </div>
        <div className="flex-shrink-0">{getStatusIcon()}</div>
      </div>

      {/* Description */}
      {activity.description && (
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{activity.description}</p>
      )}

      {/* Meta Information */}
      <div className="space-y-2 mb-4 text-sm">
        {activity.area && (
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <span>{activity.area}</span>
          </div>
        )}

        {activity.expected_completion_date && (
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span className={isOverdue ? 'text-red-600 font-semibold' : 'text-muted-foreground'}>
              {formatDate(activity.expected_completion_date)}
              {timeRemaining && <span className="text-xs ml-1">({timeRemaining})</span>}
            </span>
          </div>
        )}

        {/* Budget info */}
        {activity.budget && (
          <div className="flex items-center gap-2 text-muted-foreground text-xs">
            <span>Budget: ₹{activity.budget.toLocaleString()}</span>
            {activity.actual_cost && <span>• Spent: ₹{activity.actual_cost.toLocaleString()}</span>}
          </div>
        )}
      </div>

      {/* Status Bar */}
      <div className="pt-4 border-t border-border">
        <div className="flex items-center justify-between">
          <span className={`text-xs font-semibold ${getStatusColor(activity.status)}`}>
            {activity.status.replace('_', ' ').toUpperCase()}
          </span>
          <span className="text-xs text-muted-foreground cursor-pointer hover:text-primary">View Details →</span>
        </div>
      </div>
    </div>
  );
};
