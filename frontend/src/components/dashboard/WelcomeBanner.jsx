/**
 * Clean corporate executive overview banner with title, subtitle, and optional single primary action.
 */
export function WelcomeBanner({ title, subtitle, badgeText, primaryAction }) {
  return (
    <section className="rounded-[6px] border border-[var(--color-border)] bg-[var(--bg-surface)] px-6 py-5 shadow-[var(--shadow-card)]">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="min-w-0">
          {badgeText && (
            <p className="mb-1 text-xs font-semibold tracking-wider text-[var(--color-primary)] uppercase">
              {badgeText}
            </p>
          )}
          <h1 className="text-xl font-semibold tracking-tight text-[var(--color-text)] sm:text-2xl">
            {title}
          </h1>
          <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
            {subtitle}
          </p>
        </div>

        {primaryAction && <div className="shrink-0">{primaryAction}</div>}
      </div>
    </section>
  );
}

