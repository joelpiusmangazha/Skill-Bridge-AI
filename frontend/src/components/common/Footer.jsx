import { useState } from 'react';
import { X } from 'lucide-react';

const FOOTER_TOPICS = {
  company: {
    title: 'About SkillBridge AI Enterprise',
    body: 'SkillBridge AI provides standardized workforce planning, skill taxonomy governance, and AI-assisted task allocation for enterprise delivery organizations.',
  },
  legal: {
    title: 'Legal & Terms of Use',
    body: 'Access to SkillBridge AI is governed by your organization enterprise service agreement and role-based access control policies.',
  },
  privacy: {
    title: 'Privacy & Data Protection',
    body: 'Workforce profiles, skill records, and audit telemetry are processed strictly in accordance with enterprise privacy and data minimization standards.',
  },
  contact: {
    title: 'Enterprise Support Contact',
    body: 'For technical assistance or workspace access inquiries, contact Enterprise IT Support at support@skillbridge-enterprise.com or ext. 4400.',
  },
};

/**
 * Corporate footer with company, legal, privacy, and support links.
 */
export function Footer() {
  const [activeTopic, setActiveTopic] = useState(null);

  return (
    <footer className="mt-auto border-t border-[var(--color-border)] bg-[var(--bg-surface)]">
      <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-3 px-4 py-4 text-xs text-[var(--color-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="font-medium text-[var(--color-text-secondary)]">
            &copy; 2026 SkillBridge AI Corporation. All rights reserved.
          </span>
          <span className="hidden text-[var(--color-border-strong)] sm:inline">|</span>
          <span>Enterprise Workforce Platform</span>
        </div>

        <nav aria-label="Corporate footer links" className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => setActiveTopic('company')}
            className="font-medium text-[var(--color-text-secondary)] transition-colors duration-150 hover:text-[var(--color-primary)] hover:underline focus-visible:outline-2 focus-visible:outline-[var(--color-primary)]"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => setActiveTopic('legal')}
            className="font-medium text-[var(--color-text-secondary)] transition-colors duration-150 hover:text-[var(--color-primary)] hover:underline focus-visible:outline-2 focus-visible:outline-[var(--color-primary)]"
          >
            Legal
          </button>
          <button
            type="button"
            onClick={() => setActiveTopic('privacy')}
            className="font-medium text-[var(--color-text-secondary)] transition-colors duration-150 hover:text-[var(--color-primary)] hover:underline focus-visible:outline-2 focus-visible:outline-[var(--color-primary)]"
          >
            Privacy Policy
          </button>
          <button
            type="button"
            onClick={() => setActiveTopic('contact')}
            className="font-medium text-[var(--color-text-secondary)] transition-colors duration-150 hover:text-[var(--color-primary)] hover:underline focus-visible:outline-2 focus-visible:outline-[var(--color-primary)]"
          >
            Contact Support
          </button>
        </nav>
      </div>

      {activeTopic && FOOTER_TOPICS[activeTopic] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/35 px-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="footer-dialog-title"
          onClick={() => setActiveTopic(null)}
        >
          <div
            className="animate-fade-subtle w-full max-w-md rounded-[6px] border border-[var(--color-border)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-popover)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h2
                id="footer-dialog-title"
                className="text-base font-semibold text-[var(--color-text)]"
              >
                {FOOTER_TOPICS[activeTopic].title}
              </h2>
              <button
                type="button"
                onClick={() => setActiveTopic(null)}
                aria-label="Close dialog"
                className="rounded-[4px] p-1 text-[var(--color-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--color-text)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              {FOOTER_TOPICS[activeTopic].body}
            </p>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveTopic(null)}
                className="rounded-[5px] bg-[var(--color-primary)] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-primary-hover)]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
