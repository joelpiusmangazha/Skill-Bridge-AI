import { UserCircle } from 'lucide-react';
import { PagePlaceholder } from '../../components/common/PagePlaceholder';

export function MyProfile() {
  return (
    <PagePlaceholder
      title="My Profile"
      description="View and manage your personal information, verified skills, experience, and bio."
      icon={UserCircle}
      moduleCategory="Employee Module"
      dashboardPath="/employee/dashboard"
      plannedFeatures={[
        'Employee ID, department, and join date details',
        'Verified technical and soft skills tag management',
        'Profile summary and career focus editing',
      ]}
    />
  );
}
