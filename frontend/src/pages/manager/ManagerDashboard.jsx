import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Sparkles,
  UserPlus,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { ChartCard } from '../../components/dashboard/ChartCard';
import { StatCard } from '../../components/dashboard/StatCard';
import { WelcomeBanner } from '../../components/dashboard/WelcomeBanner';
import { MANAGER_DASHBOARD_DATA } from '../../data/mockData';
import { useAuth } from '../../hooks/useAuth';

const STAT_ICONS = {
  'total-employees': Users,
  'active-tasks': ClipboardCheck,
  'pending-allocations': Clock,
  'completed-tasks': CheckCircle2,
};

const CORPORATE_WORKLOAD_COLORS = {
  'Low Load': '#15803D',
  'Normal Load': '#0B3D91',
  'High Load': '#B91C1C',
};

const ACTIVITY_STYLES = {
  info: {
    icon: UserPlus,
    badge: 'bg-[var(--status-info-bg)] text-[var(--status-info-text)]',
  },
  ai: {
    icon: Sparkles,
    badge: 'bg-[var(--bg-subtle)] text-[var(--color-primary)]',
  },
  success: {
    icon: CheckCircle2,
    badge: 'bg-[var(--status-success-bg)] text-[var(--status-success-text)]',
  },
};

/**
 * Corporate Manager Overview dashboard with 12-column grid, single primary CTA,
 * restrained workload chart, and activity log.
 */
export function ManagerDashboard() {
  const { user } = useAuth();
  const { stats, workloadOverview, recentActivities } = MANAGER_DASHBOARD_DATA;

  const chartSegments = workloadOverview.segments.map((seg) => ({
    ...seg,
    fillColor: CORPORATE_WORKLOAD_COLORS[seg.name] || '#6B7280',
  }));

  return (
    <div className="space-y-6">
      <WelcomeBanner
        title={`Welcome back, ${user?.firstName || 'John'}`}
        subtitle="Team operations summary, pending AI allocations, and current capacity distribution."
        badgeText="Manager Overview"
        primaryAction={
          <Link
            to="/manager/ai-allocation"
            className="inline-flex h-10 items-center gap-2 rounded-[5px] bg-[var(--color-primary)] px-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-primary-hover)] focus-visible:outline-2 focus-visible:outline-[var(--color-primary)] focus-visible:outline-offset-2"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Open AI Task Allocation</span>
          </Link>
        }
      />

      {/* 12-column KPI Row */}
      <section aria-label="Team summary statistics">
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

      {/* 12-column Analytics & Activity Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <ChartCard
          title="Employee Workload Overview"
          subtitle="Current allocation capacity across active team members"
          className="lg:col-span-7"
          action={
            <Link
              to="/manager/workload"
              className="inline-flex items-center gap-1 rounded-[4px] px-2 py-1 text-xs font-semibold text-[var(--color-primary)] hover:bg-[var(--color-accent-soft)]"
            >
              <span>View Workload</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          }
        >
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-around">
            <div className="relative h-56 w-56 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartSegments}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={64}
                    outerRadius={88}
                    paddingAngle={2}
                    strokeWidth={0}
                  >
                    {chartSegments.map((entry) => (
                      <Cell key={entry.name} fill={entry.fillColor} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(val) => [`${val}%`, 'Team Share']}
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderRadius: '6px',
                      border: '1px solid #DCE2EA',
                      fontSize: '12px',
                      color: '#111827',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-semibold text-[var(--color-text)]">
                  {workloadOverview.averageUtilization}%
                </span>
                <span className="text-xs font-medium text-[var(--color-muted)]">
                  Avg. Load
                </span>
              </div>
            </div>

            <div className="w-full max-w-xs space-y-2.5">
              {chartSegments.map((segment) => (
                <div
                  key={segment.name}
                  className="flex items-center justify-between rounded-[5px] border border-[var(--color-border)] bg-[var(--bg-canvas)] px-3.5 py-2.5"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: segment.fillColor }}
                      aria-hidden="true"
                    />
                    <span className="text-sm font-medium text-[var(--color-text)]">
                      {segment.name}
                    </span>
                  </div>
                  <span className="text-sm font-semibold text-[var(--color-text)]">
                    {segment.value}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </ChartCard>

        <ChartCard
          title="Recent Activities"
          subtitle="Latest task updates and allocation events"
          className="lg:col-span-5"
          action={
            <Link
              to="/manager/reports"
              className="inline-flex items-center gap-1 rounded-[4px] px-2 py-1 text-xs font-semibold text-[var(--color-primary)] hover:bg-[var(--color-accent-soft)]"
            >
              <span>View All</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          }
        >
          <ul className="divide-y divide-[var(--color-border)]">
            {recentActivities.map((activity) => {
              const style = ACTIVITY_STYLES[activity.status] || ACTIVITY_STYLES.info;
              const Icon = style.icon;
              return (
                <li
                  key={activity.id}
                  className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <div
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[5px] ${style.badge}`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-[var(--color-text)]">
                      {activity.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--color-muted)]">
                      {activity.actor} &middot; {activity.time}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </ChartCard>
      </div>
    </div>
  );
}
