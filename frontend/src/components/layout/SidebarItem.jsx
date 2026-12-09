import { NavLink } from 'react-router-dom';

/**
 * Light-themed subtle navigation link item inside the collapsible side navigation.
 */
export function SidebarItem({ item, collapsed = false, onNavigate }) {
  const Icon = item.icon;

  return (
    <NavLink
      to={item.path}
      onClick={onNavigate}
      title={collapsed ? item.label : undefined}
      aria-label={collapsed ? item.label : undefined}
      className={({ isActive }) =>
        `group relative flex items-center gap-3 rounded-[5px] px-3 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[var(--color-primary)] ${
          collapsed ? 'justify-center px-2' : ''
        } ${
          isActive
            ? 'bg-[var(--color-accent-soft)] font-semibold text-[var(--color-primary)]'
            : 'text-[var(--color-text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--color-text)]'
        }`
      }
    >
      {({ isActive }) => (
        <>
          {isActive && !collapsed && (
            <span
              className="absolute top-1.5 bottom-1.5 left-0 w-[3px] rounded-r bg-[var(--color-primary)]"
              aria-hidden="true"
            />
          )}
          <Icon
            className={`h-4 w-4 shrink-0 ${
              isActive
                ? 'text-[var(--color-primary)]'
                : 'text-[var(--color-muted)] group-hover:text-[var(--color-text)]'
            }`}
            aria-hidden="true"
          />
          {!collapsed && <span className="truncate">{item.label}</span>}
        </>
      )}
    </NavLink>
  );
}
