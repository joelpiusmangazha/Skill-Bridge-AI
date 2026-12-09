import { ClipboardList } from 'lucide-react';
import { PagePlaceholder } from '../../components/common/PagePlaceholder';

export function MyTasks() {
  return (
    <PagePlaceholder
      title="My Tasks"
      description="View, filter, and manage all tasks assigned to you across active projects."
      icon={ClipboardList}
      moduleCategory="Employee Module"
      dashboardPath="/employee/dashboard"
      plannedFeatures={[
        'Status filter tabs (All, In Progress, Pending, Completed)',
        'Task search, priority tags, and deadline tracking',
        'Task detail drawer and status updates',
      ]}
    />
  );
}
