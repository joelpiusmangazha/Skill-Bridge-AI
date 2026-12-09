const TREND_STYLES = {
  positive: 'text-[var(--status-success-text)]',
  warning: 'text-[var(--status-warning-text)]',
  danger: 'text-[var(--status-error-text)]',
  neutral: 'text-[var(--color-muted)]',
};

/**
 * Corporate KPI statistic card with neutral white surface and subtle 1px border.
 */
export function StatCard({
  label,
  value,
  subtitle,
  icon: Icon,
  trend = 'neutral',
  className = '',
}) {
  const trendClass = TREND_STYLES[trend] || TREND_STYLES.neutral;

  return (
    <div
      className={`rounded-[6px] border border-[var(--color-border)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] transition-colors duration-150 hover:border-[var(--color-border-strong)] ${className}`}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-semibold tracking-wide text-[var(--color-muted)] uppercase">
          {label}
        </p>
        {Icon && (
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[5px] bg-[var(--bg-subtle)] text-[var(--color-primary)]">
            <Icon className="h-4 w-4" aria-hidden="true" />
          </div>
        )}
      </div>

      <div className="mt-3 flex items-baseline justify-between gap-2">
        <p className="text-2xl font-semibold tracking-tight text-[var(--color-text)] sm:text-3xl">
          {value}
        </p>
        {subtitle && (
          <span className={`text-xs font-medium ${trendClass}`}>{subtitle}</span>
        )}
      </div>
    </div>
  );
}

