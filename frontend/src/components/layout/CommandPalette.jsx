import { useEffect, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ROLE_DEFAULT_ROUTES, ROLES } from '../../data/navigation';

const ROLE_SWITCH_OPTIONS = [
  { id: ROLES.MANAGER, label: 'Switch to Manager Workspace' },
  { id: ROLES.EMPLOYEE, label: 'Switch to Employee Workspace' },
  { id: ROLES.ADMIN, label: 'Switch to Administrator Workspace' },
];

/**
 * Corporate quick-navigation modal triggered via search bar or Ctrl/Cmd+K.
 */
export function CommandPalette({ open, onClose, items = [], role, onSwitchRole }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const filteredItems = items.filter(
    (item) =>
      item.label.toLowerCase().includes(q) || item.path.toLowerCase().includes(q)
  );
  const filteredRoles = ROLE_SWITCH_OPTIONS.filter(
    (r) => r.id !== role && r.label.toLowerCase().includes(q)
  );

  const handleGo = (path) => {
    setQuery('');
    onClose?.();
    navigate(path);
  };

  const handleRole = (nextRole) => {
    setQuery('');
    onSwitchRole?.(nextRole);
    onClose?.();
    navigate(ROLE_DEFAULT_ROUTES[nextRole]);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/35 px-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Quick module search"
      onClick={onClose}
    >
      <div
        className="animate-fade-subtle w-full max-w-lg overflow-hidden rounded-[6px] border border-[var(--color-border)] bg-[var(--bg-surface)] shadow-[var(--shadow-popover)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--color-border)] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[var(--color-muted)]" aria-hidden="true" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search modules or switch workspace..."
            aria-label="Search modules"
            className="w-full bg-transparent text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search modal"
            className="rounded-[4px] p-1 text-[var(--color-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--color-text)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 space-y-4 overflow-y-auto p-3 scrollbar-thin">
          <div>
            <p className="px-2 pb-1.5 text-[11px] font-semibold tracking-wider text-[var(--color-muted)] uppercase">
              Workspace Modules
            </p>
            {filteredItems.length === 0 ? (
              <p className="px-2 py-3 text-xs text-[var(--color-muted)]">
                No matching modules found.
              </p>
            ) : (
              <ul className="space-y-0.5">
                {filteredItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.path}>
                      <button
                        type="button"
                        onClick={() => handleGo(item.path)}
                        className="group flex w-full items-center justify-between rounded-[5px] px-3 py-2 text-left text-sm font-medium text-[var(--color-text)] transition-colors duration-150 hover:bg-[var(--bg-subtle)]"
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon className="h-4 w-4 text-[var(--color-muted)] group-hover:text-[var(--color-primary)]" aria-hidden="true" />
                          <span>{item.label}</span>
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 text-[var(--color-muted)] opacity-0 transition-opacity duration-150 group-hover:opacity-100" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {filteredRoles.length > 0 && (
            <div className="border-t border-[var(--color-border)] pt-3">
              <p className="px-2 pb-1.5 text-[11px] font-semibold tracking-wider text-[var(--color-muted)] uppercase">
                Switch Role (Development)
              </p>
              <ul className="space-y-0.5">
                {filteredRoles.map((r) => (
                  <li key={r.id}>
                    <button
                      type="button"
                      onClick={() => handleRole(r.id)}
                      className="flex w-full items-center justify-between rounded-[5px] px-3 py-2 text-left text-xs font-semibold text-[var(--color-primary)] transition-colors duration-150 hover:bg-[var(--color-accent-soft)]"
                    >
                      <span>{r.label}</span>
                      <span className="text-[11px] font-normal text-[var(--color-muted)]">
                        /{r.id}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--color-border)] bg-[var(--bg-subtle)] px-4 py-2 text-[11px] text-[var(--color-muted)]">
          <span>Keyboard shortcut: Ctrl / Cmd + K</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}
