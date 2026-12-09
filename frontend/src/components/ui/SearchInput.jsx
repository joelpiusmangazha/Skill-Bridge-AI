import { Search, X } from 'lucide-react';

/**
 * Standardized corporate search input with 5px radius and high-contrast focus state.
 */
export function SearchInput({
  value = '',
  onChange,
  placeholder = 'Search...',
  ariaLabel = 'Search',
  className = '',
  inputClassName = '',
}) {
  return (
    <div className={`relative flex items-center ${className}`}>
      <Search
        className="pointer-events-none absolute left-3 h-4 w-4 text-[var(--color-muted)]"
        aria-hidden="true"
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className={`h-9 w-full rounded-[5px] border border-[var(--color-border)] bg-[var(--bg-surface)] pr-8 pl-9 text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)] transition-colors duration-150 focus:border-[var(--color-primary)] focus:outline-2 focus:outline-[var(--color-primary)]/20 ${inputClassName}`}
      />
      {value && onChange && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-2 rounded-[4px] p-0.5 text-[var(--color-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--color-text)]"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}
