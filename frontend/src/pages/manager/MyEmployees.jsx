import { Users } from 'lucide-react';
import { PagePlaceholder } from '../../components/common/PagePlaceholder';

export function MyEmployees() {
  return (
    <PagePlaceholder
      title="My Employees"
      description="Manage your team members, inspect verified skills, and review current availability."
      icon={Users}
      moduleCategory="Manager Module"
      dashboardPath="/manager/dashboard"
      plannedFeatures={[
        'Team member directory with search & department filters',
        'Skill tags, experience level, and workload percentage',
        'Slide-over employee profile preview drawer',
      ]}
    />
  );
}
