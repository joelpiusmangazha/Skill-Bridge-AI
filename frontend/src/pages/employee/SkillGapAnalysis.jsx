import { Target } from 'lucide-react';
import { PagePlaceholder } from '../../components/common/PagePlaceholder';

export function SkillGapAnalysis() {
  return (
    <PagePlaceholder
      title="Skill Gap Analysis"
      description="Compare your current skill proficiency against target role and upcoming project requirements."
      icon={Target}
      moduleCategory="Employee Module"
      dashboardPath="/employee/dashboard"
      plannedFeatures={[
        'Overall role skill match score and gap breakdown',
        'Your Level vs. Required Level comparison bar chart',
        'Direct links to targeted upskilling courses',
      ]}
    />
  );
}
