const configs = {
  // Work order statuses
  'Open': 'bg-gray-100 text-gray-700',
  'Assigned': 'bg-purple-100 text-purple-700',
  'In Progress': 'bg-blue-100 text-blue-700',
  'Pending Approval': 'bg-yellow-100 text-yellow-700',
  'Completed': 'bg-green-100 text-green-700',
  'Overdue': 'bg-red-100 text-red-700',
  // Tower statuses
  'Active': 'bg-green-100 text-green-700',
  'Maintenance': 'bg-yellow-100 text-yellow-700',
  'Offline': 'bg-red-100 text-red-700',
  // PM statuses
  'Scheduled': 'bg-blue-100 text-blue-700',
  'Upcoming': 'bg-indigo-100 text-indigo-700',
  'Due Today': 'bg-orange-100 text-orange-700',
  // Priority
  'Critical': 'bg-red-100 text-red-700',
  'High': 'bg-orange-100 text-orange-700',
  'Medium': 'bg-yellow-100 text-yellow-700',
  'Low': 'bg-gray-100 text-gray-600',
  // User
  'Online': 'bg-green-100 text-green-700',
  'On Site': 'bg-blue-100 text-blue-700',
  // Roles
  'Super Admin': 'bg-purple-100 text-purple-700',
  'Maintenance Manager': 'bg-blue-100 text-blue-700',
  'Regional Supervisor': 'bg-indigo-100 text-indigo-700',
  'Technician': 'bg-teal-100 text-teal-700',
};

export default function StatusBadge({ status, className = '' }) {
  const cls = configs[status] || 'bg-gray-100 text-gray-600';
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${cls} ${className}`}>
      {status}
    </span>
  );
}
