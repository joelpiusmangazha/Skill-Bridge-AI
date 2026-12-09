import {
  ArrowRight,
  Award,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  Clock,
  TrendingUp,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts';
import { DataTable } from '../../components/common/DataTable';
import { ChartCard } from '../../components/dashboard/ChartCard';
import { StatCard } from '../../components/dashboard/StatCard';
import { WelcomeBanner } from '../../components/dashboard/WelcomeBanner';
import { PriorityBadge } from '../../components/ui/PriorityBadge';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { EMPLOYEE_DASHBOARD_DATA } from '../../data/mockData';
import { useAuth } from '../../hooks/useAuth';

const STAT_ICONS = {
  'my-tasks': ClipboardList,
  completed: CheckCircle2,
  'in-progress': Clock,
  'due-soon': CalendarClock,
};

/**
 * Corporate Employee Dashboard featuring standardized KPIs, sortable/filterable
 * tasks table, skill alignment summary, and training recommendations.
 */
export function EmployeeDashboard() {
  const { user } = useAuth();
  const { stats, tasks, skillGapSummary, recommendedTraining } = EMPLOYEE_DASHBOARD_DATA;

  const skillDonutData = [
    { name: 'Current Match', value: skillGapSummary.matchPercentage, color: '#0B3D91' },
    { name: 'Skill Gap', value: 100 - skillGapSummary.matchPercentage, color: '#DCE2EA' },
  ];

  const taskColumns = [
    {
      key: 'name',
      header: 'Task Name',
      render: (row) => (
        <span className="font-medium text-[var(--color-text)]">{row.name}</span>
      ),
    },
    {
      key: 'priority',
      header: 'Priority',
      render: (row) => <PriorityBadge priority={row.priority} />,
    },
    {
      key: 'deadline',
      header: 'Deadline',
      render: (row) => (
        <span className="text-[var(--color-text-secondary)]">{row.deadline}</span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <StatusBadge status={row.status} />,
    },
  ];

  return (
    <div className="space-y-6">
      <WelcomeBanner
        title={`Welcome back, ${user?.firstName || 'John'}`}
        subtitle="Review your assigned deliverables, track skill alignment, and manage your workload."
        badgeText="Employee Workspace"
        primaryAction={
          <Link
            to="/employee/tasks"
            className="inline-flex h-10 items-center gap-2 rounded-[5px] bg-[var(--color-primary)] px-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-primary-hover)] focus-visible:outline-2 focus-visible:outline-[var(--color-primary)] focus-visible:outline-offset-2"
          >
            <span>View All Tasks</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />

      {/* KPI Row */}
      <section aria-label="Personal task statistics">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <StatCard
              key={stat.id}
              label={stat.label}
              value={stat.value}
              subtitle={stat.subtitle}
              trend={stat.trend}
              icon={STAT_ICONS[stat.id]}
            />
          ))}
        </div>
      </section>

      {/* Main 12-column Grid */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <ChartCard
          title="My Tasks"
          subtitle="Active and upcoming deliverables assigned to you"
          className="xl:col-span-7"
          action={
            <Link
              to="/employee/tasks"
              className="inline-flex items-center gap-1 rounded-[4px] px-2 py-1 text-xs font-semibold text-[var(--color-primary)] hover:bg-[var(--color-accent-soft)]"
            >
              <span>Open Task List</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          }
        >
          <DataTable
            columns={taskColumns}
            data={tasks}
            keyExtractor={(row) => row.id}
            searchable
            searchPlaceholder="Search assigned tasks..."
            filterKey="status"
            filterOptions={['In Progress', 'Pending', 'Completed']}
            pageSize={4}
          />
        </ChartCard>

        <ChartCard
          title="Skill Gap Analysis"
          subtitle="Alignment with your current role competency target"
          className="xl:col-span-5"
          action={
            <Link
              to="/employee/skill-gap-analysis"
              className="inline-flex items-center gap-1 rounded-[4px] px-2 py-1 text-xs font-semibold text-[var(--color-primary)] hover:bg-[var(--color-accent-soft)]"
            >
              <span>View Details</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          }
        >
          <div className="flex flex-col items-center gap-6 sm:flex-row">
            <div className="relative h-40 w-40 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={skillDonutData}
                    dataKey="value"
                    cx="50%"
                    cy="50%"
                    startAngle={90}
                    endAngle={-270}
                    innerRadius={52}
                    outerRadius={68}
                    strokeWidth={0}
                  >
                    {skillDonutData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-semibold text-[var(--color-text)]">
                  {skillGapSummary.matchPercentage}%
                </span>
                <span className="text-[11px] font-medium text-[var(--color-muted)]">
                  Skill Match
                </span>
              </div>
            </div>

            <div className="w-full flex-1 space-y-2.5">
              <p className="text-xs font-semibold tracking-wider text-[var(--color-muted)] uppercase">
                Top Skill Gaps
              </p>
              {skillGapSummary.topGaps.map((gap) => (
                <div
                  key={gap.id}
                  className="flex items-center justify-between rounded-[5px] border border-[var(--color-border)] bg-[var(--bg-canvas)] px-3 py-2"
                >
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[var(--color-primary)]" aria-hidden="true" />
                    <span className="text-sm font-medium text-[var(--color-text)]">
                      {gap.skill}
                    </span>
                  </div>
                  <span className="text-xs text-[var(--color-muted)]">{gap.level}</span>
                </div>
              ))}
            </div>
          </div>
        </ChartCard>
      </div>

      {/* Training & Workload Row */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <ChartCard
          title="Recommended Training"
          subtitle="Courses aligned to your identified skill priorities"
          className="xl:col-span-8"
          action={
            <Link
              to="/employee/training"
              className="inline-flex items-center gap-1 rounded-[4px] px-2 py-1 text-xs font-semibold text-[var(--color-primary)] hover:bg-[var(--color-accent-soft)]"
            >
              <span>View Catalog</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          }
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {recommendedTraining.map((course) => (
              <div
                key={course.id}
                className="flex flex-col justify-between rounded-[6px] border border-[var(--color-border)] bg-[var(--bg-canvas)] p-4"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[5px] border border-[var(--color-border)] bg-[var(--bg-surface)] text-[var(--color-primary)]">
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-[var(--color-text)]">
                      {course.title}
                    </h3>
                    <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                      {course.description}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[var(--color-border)] pt-3">
                  <span className="text-xs text-[var(--color-muted)]">
                    {course.duration} &middot; {course.level}
                  </span>
                  <Link
                    to="/employee/training"
                    className="rounded-[5px] border border-[var(--color-border)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--color-primary)] transition-colors duration-150 hover:bg-[var(--color-accent-soft)]"
                  >
                    Start Course
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </ChartCard>

        <section className="flex flex-col justify-between rounded-[6px] border border-[var(--color-border)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] xl:col-span-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[5px] bg-[var(--status-success-bg)] text-[var(--status-success-text)]">
              <Award className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-[var(--color-text)]">
                Milestone Progress: On Track
              </h2>
              <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                Current pace meets quarterly skill development and sprint delivery targets.
              </p>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between rounded-[5px] border border-[var(--color-border)] bg-[var(--bg-canvas)] px-3.5 py-2.5">
            <div className="flex items-center gap-2 text-xs font-medium text-[var(--color-text)]">
              <TrendingUp className="h-4 w-4 text-[var(--status-success-text)]" aria-hidden="true" />
              <span>70% Weekly Workload Utilization</span>
            </div>
            <Link
              to="/employee/workload"
              className="text-xs font-semibold text-[var(--color-primary)] hover:underline"
            >
              Details
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
