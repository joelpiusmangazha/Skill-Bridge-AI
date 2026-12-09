import { BarChart3 } from 'lucide-react';
import { PagePlaceholder } from '../../components/common/PagePlaceholder';

export function ReportsAnalytics() {
  return (
    <PagePlaceholder
      title="Reports & Analytics"
      description="Track delivery completion rates, skill distribution, and historical allocation performance."
      icon={BarChart3}
      moduleCategory="Manager Module"
      dashboardPath="/manager/dashboard"
      plannedFeatures={[
        'Task completion trend and velocity reporting',
        'Department performance and skill coverage charts',
        'Allocation history export and timeframe filtering',
      ]}
    />
  );
}
