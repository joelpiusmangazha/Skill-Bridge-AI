import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Gauge,
  Sliders,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { ChartCard } from '../../components/dashboard/ChartCard';
import { StatCard } from '../../components/dashboard/StatCard';
import { WelcomeBanner } from '../../components/dashboard/WelcomeBanner';
import { ADMIN_DASHBOARD_DATA } from '../../data/mockData';
import { useAuth } from '../../hooks/useAuth';

const STAT_ICONS = {
  'total-users': Users,
  'active-tasks': ClipboardList,
  'system-capacity': Gauge,
  'ai-acceptance': CheckCircle2,
};

const WEIGHT_COLORS = ['#0B3D91', '#1D5BB8', '#4B7BC7', '#94A3B8'];

const CAPACITY_COLORS = {
  Utilized: '#0B3D91',
  Reserved: '#D97706',
  'Available Buffer': '#15803D',
  'Overload Risk': '#B91C1C',
};

/**
 * Corporate Administrator Dashboard with 12-column grid, allocation weights,
 * and enterprise capacity overview.
 */
export function AdminDashboard() {
  const { user } = useAuth();
  const { stats, allocationWeights, systemCapacityOverview } = ADMIN_DASHBOARD_DATA;

  const capacitySegments = systemCapacityOverview.breakdown.map((entry) => ({
    ...entry,
    fillColor: CAPACITY_COLORS[entry.name] || '#6B7280',
  }));

  const metricDotMap = {
    'Active Capacity': '#15803D',
    Utilized: '#0B3D91',
    Reserved: '#D97706',
    'Overload Risk': '#B91C1C',
  };

  return (
    <div className="space-y-6">
      <WelcomeBanner
        title={`Welcome back, ${user?.firstName || 'John'}`}
        subtitle="Platform governance metrics, AI matching weights, and organization-wide system capacity."
        badgeText="System Administration"
        primaryAction={
          <Link
            to="/admin/ai-configuration"
            className="inline-flex h-10 items-center gap-2 rounded-[5px] bg-[var(--color-primary)] px-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-primary-hover)] focus-visible:outline-2 focus-visible:outline-[var(--color-primary)] focus-visible:outline-offset-2"
          >
            <Sliders className="h-4 w-4" aria-hidden="true" />
            <span>Configure AI Engine</span>
          </Link>
        }
      />

      {/* 12-column KPI Row */}
      <section aria-label="Platform statistics">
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

      {/* 12-column Governance & Capacity Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <ChartCard
          title="AI Task Allocation Weights"
          subtitle="Active scoring distribution used by SkillBridge-Match-v2.3"
          className="lg:col-span-6"
          action={
            <Link
              to="/admin/ai-configuration"
              className="inline-flex items-center gap-1 rounded-[4px] px-2 py-1 text-xs font-semibold text-[var(--color-primary)] hover:bg-[var(--color-accent-soft)]"
            >
              <span>Adjust Weights</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          }
        >
          <div className="space-y-4 py-1">
            {allocationWeights.map((item, idx) => (
              <div key={item.id} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-[var(--color-text)]">
                    {item.label}
                  </span>
                  <span className="rounded-[4px] border border-[var(--color-border)] bg-[var(--bg-subtle)] px-2 py-0.5 text-xs font-semibold text-[var(--color-text)]">
                    {item.weight}%
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-[3px] bg-[var(--bg-subtle)]">
                  <div
                    className="h-full rounded-[3px] transition-all duration-200"
                    style={{
                      width: `${item.weight}%`,
                      backgroundColor: WEIGHT_COLORS[idx % WEIGHT_COLORS.length],
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </ChartCard>

        <ChartCard
          title="System Capacity Overview"
          subtitle="Organization-wide workforce bandwidth utilization"
          className="lg:col-span-6"
          action={
            <Link
              to="/admin/analytics"
              className="inline-flex items-center gap-1 rounded-[4px] px-2 py-1 text-xs font-semibold text-[var(--color-primary)] hover:bg-[var(--color-accent-soft)]"
            >
              <span>View Analytics</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          }
        >
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-around">
            <div className="relative h-52 w-52 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={capacitySegments}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={84}
                    paddingAngle={2}
                    strokeWidth={0}
                  >
                    {capacitySegments.map((entry) => (
                      <Cell key={entry.name} fill={entry.fillColor} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(val) => [`${val}%`, 'Capacity']}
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
                  {systemCapacityOverview.activeCapacity}%
                </span>
                <span className="text-xs font-medium text-[var(--color-muted)]">
                  Active
                </span>
              </div>
            </div>

            <div className="w-full max-w-xs space-y-2.5">
              {systemCapacityOverview.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="flex items-center justify-between rounded-[5px] border border-[var(--color-border)] bg-[var(--bg-canvas)] px-3.5 py-2.5"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{
                        backgroundColor:
                          metricDotMap[metric.label] || metric.dotColor,
                      }}
                      aria-hidden="true"
                    />
                    <span className="text-sm font-medium text-[var(--color-text)]">
                      {metric.label}
                    </span>
                  </div>
                  <span className="text-sm font-semibold text-[var(--color-text)]">
                    {metric.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </ChartCard>
      </div>
    </div>
  );
}
