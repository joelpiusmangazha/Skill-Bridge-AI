/**
 * Corporate SkillBridge AI geometric emblem and wordmark.
 */
export function BrandLogo({ collapsed = false, variant = 'light' }) {
  const isDarkSurface = variant === 'dark';
  const textColor = isDarkSurface ? 'text-white' : 'text-[var(--color-text)]';

  return (
    <div className="flex items-center gap-2.5 select-none">
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-[5px] ${
          isDarkSurface
            ? 'bg-white/15 ring-1 ring-white/25'
            : 'bg-[var(--color-primary)]'
        }`}
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          aria-hidden="true"
        >
          <path d="M16 7L7 23H12.2L16 16.2L19.8 23H25L16 7Z" fill="#FFFFFF" />
          <path d="M16 13L12 23H20L16 13Z" fill="#93C5FD" />
        </svg>
      </div>
      {!collapsed && (
        <span className={`text-base font-semibold tracking-tight whitespace-nowrap ${textColor}`}>
          SkillBridge <span className={isDarkSurface ? 'text-blue-200' : 'text-[var(--color-primary)]'}>AI</span>
        </span>
      )}
    </div>
  );
}
