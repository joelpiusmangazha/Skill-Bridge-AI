/**
 * Uniform white corporate container card for analytics charts and tables.
 */
export function ChartCard({
  title,
  subtitle,
  action,
  children,
  className = '',
  bodyClassName = '',
}) {
  return (
    <section
      className={`flex flex-col rounded-[6px] border border-[var(--color-border)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] sm:p-6 ${className}`}
    >
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-[var(--color-border)] pb-3.5">
        <div className="min-w-0">
          <h2 className="text-base font-semibold text-[var(--color-text)]">{title}</h2>
          {subtitle && (
            <p className="mt-0.5 text-xs text-[var(--color-muted)]">{subtitle}</p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
      <div className={`flex-1 ${bodyClassName}`}>{children}</div>
    </section>
  );
}

