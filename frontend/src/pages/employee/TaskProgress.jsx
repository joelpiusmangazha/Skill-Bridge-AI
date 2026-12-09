import { TrendingUp } from 'lucide-react';
import { PagePlaceholder } from '../../components/common/PagePlaceholder';

export function TaskProgress() {
  return (
    <PagePlaceholder
      title="Task Progress"
      description="Track completion milestones and monthly progress trends across your assigned tasks."
      icon={TrendingUp}
      moduleCategory="Employee Module"
      dashboardPath="/employee/dashboard"
      plannedFeatures={[
        'Overall completion rate donut and breakdown',
        'Monthly progress trend line visualization',
        'Milestone updates and overdue alerts',
      ]}
    />
  );
}
