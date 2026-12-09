import { Clock } from 'lucide-react';
import { PagePlaceholder } from '../../components/common/PagePlaceholder';

export function MyWorkload() {
  return (
    <PagePlaceholder
      title="My Workload"
      description="Monitor your weekly assigned hours, completed work, and remaining available capacity."
      icon={Clock}
      moduleCategory="Employee Module"
      dashboardPath="/employee/dashboard"
      plannedFeatures={[
        'Workload utilization gauge and weekly breakdown',
        'Assigned vs. completed vs. remaining capacity hours',
        'Availability status indicator for AI allocation',
      ]}
    />
  );
}
