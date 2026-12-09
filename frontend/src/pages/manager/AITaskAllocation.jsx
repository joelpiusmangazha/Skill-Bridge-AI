import { Sparkles } from 'lucide-react';
import { PagePlaceholder } from '../../components/common/PagePlaceholder';

export function AITaskAllocation() {
  return (
    <PagePlaceholder
      title="AI Task Allocation"
      description="Let the SkillBridge AI engine rank and recommend the best-fit employees for open tasks."
      icon={Sparkles}
      moduleCategory="Manager Module"
      dashboardPath="/manager/dashboard"
      plannedFeatures={[
        'Task requirement summary and skill matching criteria',
        'Ranked employee recommendations with AI match scores',
        'Explainability breakdown (skills, experience, availability, workload fit)',
      ]}
    />
  );
}
