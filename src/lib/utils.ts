// Date utilities
export const formatDate = (date: string | Date): string => {
  const d = new Date(date);
  return d.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const formatDateTime = (date: string | Date): string => {
  const d = new Date(date);
  return d.toLocaleString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const getTimeRemaining = (dueDate: string): string => {
  const now = new Date();
  const due = new Date(dueDate);
  const diff = due.getTime() - now.getTime();

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  if (days > 0) return `${days}d left`;
  if (hours > 0) return `${hours}h left`;
  if (minutes > 0) return `${minutes}m left`;
  return 'Overdue';
};

// Color utilities
export const getPriorityColor = (priority: string): string => {
  const colors: Record<string, string> = {
    low: 'bg-green-100 text-green-800',
    medium: 'bg-yellow-100 text-yellow-800',
    high: 'bg-orange-100 text-orange-800',
    urgent: 'bg-red-100 text-red-800',
  };
  return colors[priority] || colors.medium;
};

export const getStatusColor = (status: string): string => {
  const colors: Record<string, string> = {
    completed: 'text-green-600 font-semibold',
    in_progress: 'text-blue-600 font-semibold',
    delayed: 'text-red-600 font-semibold',
    planned: 'text-gray-600 font-semibold',
    cancelled: 'text-gray-400 line-through font-semibold',
  };
  return colors[status] || 'text-gray-600';
};

export const getActivityTypeColor = (type: string): string => {
  const colors: Record<string, string> = {
    rwa: 'bg-purple-100 text-purple-800',
    builder: 'bg-blue-100 text-blue-800',
    vendor: 'bg-orange-100 text-orange-800',
  };
  return colors[type] || 'bg-gray-100 text-gray-800';
};

// Validation utilities
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhoneNumber = (phone: string): boolean => {
  const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/;
  return phoneRegex.test(phone);
};

// Calculation utilities
export const calculateCompletionPercentage = (completed: number, total: number): number => {
  if (total === 0) return 0;
  return Math.round((completed / total) * 100);
};

export const calculateOnTimePercentage = (onTime: number, total: number): number => {
  if (total === 0) return 0;
  return Math.round((onTime / total) * 100);
};

// Error handling
export const getErrorMessage = (error: any): string => {
  if (typeof error === 'string') return error;
  if (error?.message) return error.message;
  if (error?.error_description) return error.error_description;
  return 'An unexpected error occurred';
};

// Storage utilities
export const getFileSizeInMB = (bytes: number): string => {
  return (bytes / (1024 * 1024)).toFixed(2);
};

export const isValidFileSize = (bytes: number, maxMB: number = 5): boolean => {
  return bytes <= maxMB * 1024 * 1024;
};

export const getFileExtension = (filename: string): string => {
  return filename.split('.').pop() || '';
};

// Status badge utilities
export const getStatusBadgeClass = (status: string): string => {
  const classes: Record<string, string> = {
    completed: 'bg-green-100 text-green-800 border-green-200',
    in_progress: 'bg-blue-100 text-blue-800 border-blue-200',
    delayed: 'bg-red-100 text-red-800 border-red-200',
    planned: 'bg-gray-100 text-gray-800 border-gray-200',
    cancelled: 'bg-gray-200 text-gray-600 border-gray-300',
  };
  return classes[status] || classes.planned;
};

// Notification utilities
export const getNotificationTypeLabel = (type: string): string => {
  const labels: Record<string, string> = {
    status_update: 'Status Update',
    new_comment: 'New Comment',
    mention: 'Mention',
    deadline_alert: 'Deadline Alert',
    system: 'System',
  };
  return labels[type] || type;
};

// Activity type display
export const getActivityTypeLabel = (type: string): string => {
  const labels: Record<string, string> = {
    rwa: 'RWA',
    builder: 'Builder',
    vendor: 'Vendor',
  };
  return labels[type] || type;
};

// Duplicate detection
export const hasDuplicates = (arr: any[], key: string): boolean => {
  return new Set(arr.map((item) => item[key])).size !== arr.length;
};

// Array utilities
export const groupBy = <T,>(arr: T[], key: keyof T): Record<string, T[]> => {
  return arr.reduce(
    (result, item) => {
      const group = String(item[key]);
      if (!result[group]) {
        result[group] = [];
      }
      result[group].push(item);
      return result;
    },
    {} as Record<string, T[]>
  );
};

// Sorting utilities
export const sortByDate = (items: any[], dateField: string, ascending = false): any[] => {
  return [...items].sort((a, b) => {
    const dateA = new Date(a[dateField]).getTime();
    const dateB = new Date(b[dateField]).getTime();
    return ascending ? dateA - dateB : dateB - dateA;
  });
};

// CSV export utility
export const exportToCSV = (data: any[], filename: string): void => {
  if (data.length === 0) return;

  const headers = Object.keys(data[0]);
  const csv = [
    headers.join(','),
    ...data.map((row) => headers.map((header) => JSON.stringify(row[header])).join(',')),
  ].join('\n');

  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename}-${Date.now()}.csv`;
  link.click();
  URL.revokeObjectURL(url);
};
