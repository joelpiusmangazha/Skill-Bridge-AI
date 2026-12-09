import { Activity } from 'lucide-react';
import { PagePlaceholder } from '../../components/common/PagePlaceholder';

export function WorkloadMonitoring() {
  return (
    <PagePlaceholder
      title="Workload Monitoring"
      description="Monitor real-time team capacity, detect overload alerts, and balance task distribution."
      icon={Activity}
      moduleCategory="Manager Module"
      dashboardPath="/manager/dashboard"
      plannedFeatures={[
        'Per-employee workload utilization bar charts',
        'Overload risk alerts and available capacity highlights',
        'Redistribution insights to prevent team burnout',
      ]}
    />
  );
}
