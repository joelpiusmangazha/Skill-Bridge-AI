import { Menu, Search } from 'lucide-react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  ROLE_DEFAULT_ROUTES,
  ROLE_SEARCH_PLACEHOLDERS,
  ROLES,
} from '../../data/navigation';
import { BrandLogo } from '../common/BrandLogo';
import { NotificationDropdown } from './NotificationDropdown';
import { UserProfileMenu } from './UserProfileMenu';

const DEV_ROLES = [
  { id: ROLES.MANAGER, label: 'Manager' },
  { id: ROLES.EMPLOYEE, label: 'Employee' },
  { id: ROLES.ADMIN, label: 'Admin' },
];

/**
 * Corporate top header bar with brand logo, primary shortcuts, search trigger,
 * role switcher, notifications, and user profile menu.
 */
export function Topbar({
  user,
  role,
  navItems = [],
  onSwitchRole,
  onLogout,
  onOpenMobileNav,
  onOpenCommandPalette,
}) {
  const navigate = useNavigate();

  const handleQuickRoleSwitch = (nextRole) => {
    onSwitchRole?.(nextRole);
    navigate(ROLE_DEFAULT_ROUTES[nextRole]);
  };

  const primaryNavShortcuts = navItems.slice(0, 3);

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-[var(--color-border)] bg-[var(--bg-surface)] px-4 sm:px-6">
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onOpenMobileNav}
          aria-label="Open navigation menu"
          className="inline-flex h-9 w-9 items-center justify-center rounded-[5px] border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:bg-[var(--bg-subtle)] lg:hidden"
        >
          <Menu className="h-4 w-4" />
        </button>

        <Link
          to={ROLE_DEFAULT_ROUTES[role] || '/'}
          className="focus-visible:outline-2 focus-visible:outline-[var(--color-primary)]"
        >
          <BrandLogo />
        </Link>

        <nav
          aria-label="Quick navigation"
          className="hidden items-center gap-1 border-l border-[var(--color-border)] pl-4 xl:flex"
        >
          {primaryNavShortcuts.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `rounded-[4px] px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 ${
                  isActive
                    ? 'bg-[var(--color-accent-soft)] font-semibold text-[var(--color-primary)]'
                    : 'text-[var(--color-text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--color-text)]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="flex flex-1 items-center justify-end gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={onOpenCommandPalette}
          className="hidden h-9 w-full max-w-xs items-center justify-between rounded-[5px] border border-[var(--color-border)] bg-[var(--bg-canvas)] px-3 text-xs text-[var(--color-muted)] transition-colors duration-150 hover:border-[var(--color-border-strong)] hover:text-[var(--color-text)] md:flex"
        >
          <span className="flex items-center gap-2 truncate">
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{ROLE_SEARCH_PLACEHOLDERS[role] || 'Search modules...'}</span>
          </span>
          <kbd className="rounded-[3px] border border-[var(--color-border)] bg-[var(--bg-surface)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--color-text-secondary)]">
            Ctrl K
          </kbd>
        </button>

        <div
          className="hidden items-center gap-0.5 rounded-[5px] border border-[var(--color-border)] bg-[var(--bg-subtle)] p-0.5 lg:flex"
          aria-label="Development role switcher"
        >
          {DEV_ROLES.map((r) => {
            const active = role === r.id;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => handleQuickRoleSwitch(r.id)}
                className={`rounded-[4px] px-2.5 py-1 text-xs font-medium transition-colors duration-150 ${
                  active
                    ? 'bg-[var(--color-primary)] text-white'
                    : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text)]'
                }`}
              >
                {r.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onOpenCommandPalette}
          aria-label="Search modules"
          className="flex h-9 w-9 items-center justify-center rounded-[5px] border border-[var(--color-border)] bg-[var(--bg-surface)] text-[var(--color-text-secondary)] hover:bg-[var(--bg-subtle)] md:hidden"
        >
          <Search className="h-4 w-4" />
        </button>

        <NotificationDropdown role={role} />

        <UserProfileMenu
          user={user}
          role={role}
          onSwitchRole={onSwitchRole}
          onLogout={onLogout}
        />
      </div>
    </header>
  );
}
