import { ChevronDown, Filter } from 'lucide-react';

/**
 * Corporate filter select dropdown matching uniform input sizing and border radius.
 */
export function FilterDropdown({
  label,
  value,
  onChange,
  options = [],
  showIcon = false,
  className = '',
}) {
  return (
    <div className={`relative inline-flex items-center ${className}`}>
      {showIcon && (
        <Filter
          className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[var(--color-muted)]"
          aria-hidden="true"
        />
      )}
      <select
        aria-label={label || 'Filter'}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className={`h-9 appearance-none rounded-[5px] border border-[var(--color-border)] bg-[var(--bg-surface)] ${
          showIcon ? 'pl-8' : 'pl-3'
        } pr-8 text-xs font-medium text-[var(--color-text)] transition-colors duration-150 hover:border-[var(--color-border-strong)] focus:border-[var(--color-primary)] focus:outline-2 focus:outline-[var(--color-primary)]/20`}
      >
        {options.map((opt) => {
          const optionValue = typeof opt === 'string' ? opt : opt.value;
          const optionLabel = typeof opt === 'string' ? opt : opt.label;
          return (
            <option key={optionValue} value={optionValue}>
              {optionLabel}
            </option>
          );
        })}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-2.5 h-3.5 w-3.5 text-[var(--color-muted)]"
        aria-hidden="true"
      />
    </div>
  );
}
