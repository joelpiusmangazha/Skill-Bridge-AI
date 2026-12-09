import { Inbox } from 'lucide-react';

/**
 * Neutral enterprise empty-state panel.
 */
export function EmptyState({
  icon: Icon = Inbox,
  title = 'No records available',
  description = 'Items will appear here once created or assigned.',
  action,
  className = '',
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-[6px] border border-dashed border-[var(--color-border-strong)] bg-[var(--bg-canvas)] px-6 py-10 text-center ${className}`}
    >
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-[5px] border border-[var(--color-border)] bg-[var(--bg-surface)] text-[var(--color-primary)]">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="text-sm font-semibold text-[var(--color-text)]">{title}</h3>
      <p className="mt-1 max-w-sm text-xs text-[var(--color-muted)]">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
