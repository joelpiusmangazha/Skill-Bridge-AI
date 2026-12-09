import { ClipboardList } from 'lucide-react';
import { PagePlaceholder } from '../../components/common/PagePlaceholder';

export function TaskManagement() {
  return (
    <PagePlaceholder
      title="Task Management"
      description="Create, prioritize, and track project tasks along with required technical skills and deadlines."
      icon={ClipboardList}
      moduleCategory="Manager Module"
      dashboardPath="/manager/dashboard"
      plannedFeatures={[
        'Project task inventory with priority and status filters',
        'Task creation panel with required skill tags',
        'Estimated effort hours and deadline tracking',
      ]}
    />
  );
}
