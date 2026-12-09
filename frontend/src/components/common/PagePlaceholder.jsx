import { ArrowLeft, Clock, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader } from './PageHeader';

/**
 * Clean corporate placeholder page for modules scheduled in upcoming development phases.
 */
export function PagePlaceholder({
  title,
  description,
  icon: Icon = Layers,
  plannedFeatures = [],
  dashboardPath = '/',
  moduleCategory,
}) {
  return (
    <div className="space-y-6">
      <PageHeader
        title={title}
        subtitle={description}
        badge={
          <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-[var(--status-info-border)] bg-[var(--status-info-bg)] px-2 py-0.5 text-xs font-medium text-[var(--status-info-text)]">
            <Clock className="h-3 w-3" aria-hidden="true" />
            Foundation Phase
          </span>
        }
        actions={
          <Link
            to={dashboardPath}
            className="inline-flex h-9 items-center gap-2 rounded-[5px] border border-[var(--color-border)] bg-[var(--bg-surface)] px-3.5 text-xs font-semibold text-[var(--color-text)] transition-colors duration-150 hover:bg-[var(--bg-subtle)]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[var(--color-muted)]" aria-hidden="true" />
            <span>Back to Dashboard</span>
          </Link>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="rounded-[6px] border border-[var(--color-border)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] lg:col-span-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[5px] border border-[var(--color-border)] bg-[var(--color-accent-soft)] text-[var(--color-primary)]">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              {moduleCategory && (
                <p className="text-xs font-semibold tracking-wider text-[var(--color-primary)] uppercase">
                  {moduleCategory}
                </p>
              )}
              <h2 className="text-base font-semibold text-[var(--color-text)]">
                {title} Module
              </h2>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-secondary)]">
            This module is connected to SkillBridge AI role-based navigation and route
            access control. Interactive workflows, API integrations, and domain business
            rules will be implemented in subsequent development phases.
          </p>
        </section>

        <section className="rounded-[6px] border border-[var(--color-border)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] lg:col-span-7">
          <h3 className="text-xs font-semibold tracking-wider text-[var(--color-muted)] uppercase">
            Planned Functional Scope
          </h3>
          {plannedFeatures.length > 0 ? (
            <ul className="mt-4 divide-y divide-[var(--color-border)]">
              {plannedFeatures.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-start gap-3 py-3 text-sm text-[var(--color-text)] first:pt-0 last:pb-0"
                >
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] bg-[var(--bg-subtle)] text-xs font-semibold text-[var(--color-primary)]">
                    {idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-[var(--color-muted)]">
              Module capabilities will be added in upcoming phases.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
