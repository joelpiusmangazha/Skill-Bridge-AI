import { History } from 'lucide-react';
import { PagePlaceholder } from '../../components/common/PagePlaceholder';

export function AssignmentHistory() {
  return (
    <PagePlaceholder
      title="Assignment History"
      description="Review past task assignments, completion dates, and delivery outcomes."
      icon={History}
      moduleCategory="Employee Module"
      dashboardPath="/employee/dashboard"
      plannedFeatures={[
        'Chronological assignment log with timeframe filters',
        'Assigned and completed date tracking',
        'Outcome status and historical feedback records',
      ]}
    />
  );
}
