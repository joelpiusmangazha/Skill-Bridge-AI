import { useEffect, useRef, useState } from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import { MOCK_NOTIFICATIONS } from '../../data/mockData';

const DOT_TONES = {
  warning: 'bg-[#D97706]',
  success: 'bg-[#16A34A]',
  info: 'bg-[#0B3D91]',
};

/**
 * Corporate notification bell dropdown with unread counter and mark-as-read action.
 */
export function NotificationDropdown({ role }) {
  const [open, setOpen] = useState(false);
  const [readIds, setReadIds] = useState(() => new Set());
  const containerRef = useRef(null);

  const notifications = (MOCK_NOTIFICATIONS[role] || []).map((item) => ({
    ...item,
    unread: item.unread && !readIds.has(item.id),
  }));

  const unreadCount = notifications.filter((n) => n.unread).length;

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const markAllRead = () => {
    setReadIds(new Set(notifications.map((n) => n.id)));
  };

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={`Notifications${unreadCount ? `, ${unreadCount} unread` : ''}`}
        aria-expanded={open}
        className="relative flex h-9 w-9 items-center justify-center rounded-[5px] border border-[var(--color-border)] bg-[var(--bg-surface)] text-[var(--color-text-secondary)] transition-colors duration-150 hover:bg-[var(--bg-subtle)] hover:text-[var(--color-text)] focus-visible:outline-2 focus-visible:outline-[var(--color-primary)]"
      >
        <Bell className="h-4 w-4" aria-hidden="true" />
        {unreadCount > 0 && (
          <span
            className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#B91C1C]"
            aria-hidden="true"
          />
        )}
      </button>

      {open && (
        <div className="animate-fade-subtle absolute right-0 z-40 mt-2 w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-[6px] border border-[var(--color-border)] bg-[var(--bg-surface)] shadow-[var(--shadow-popover)]">
          <div className="flex items-center justify-between border-b border-[var(--color-border)] bg-[var(--bg-subtle)] px-4 py-2.5">
            <div className="flex items-center gap-2">
              <h3 className="text-xs font-semibold tracking-wide text-[var(--color-text)] uppercase">
                Notifications
              </h3>
              {unreadCount > 0 && (
                <span className="rounded-[4px] border border-[var(--status-info-border)] bg-[var(--status-info-bg)] px-1.5 py-0.5 text-[11px] font-semibold text-[var(--status-info-text)]">
                  {unreadCount} new
                </span>
              )}
            </div>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllRead}
                className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-primary)] hover:underline"
              >
                <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Mark all read
              </button>
            )}
          </div>

          <ul className="max-h-72 divide-y divide-[var(--color-border)] overflow-y-auto">
            {notifications.map((item) => (
              <li
                key={item.id}
                onClick={() =>
                  setReadIds((prev) => new Set([...prev, item.id]))
                }
                className={`cursor-pointer px-4 py-3 transition-colors duration-150 hover:bg-[var(--bg-subtle)] ${
                  item.unread ? 'bg-[#F8FAFC]' : ''
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <span
                    className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                      item.unread
                        ? DOT_TONES[item.type] || DOT_TONES.info
                        : 'bg-[#CBD5E1]'
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-[var(--color-text)]">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--color-text-secondary)]">
                      {item.description}
                    </p>
                    <p className="mt-1 text-[11px] text-[var(--color-muted)]">
                      {item.time}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
