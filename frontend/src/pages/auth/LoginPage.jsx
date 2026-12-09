import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  Eye,
  EyeOff,
  Info,
  Loader2,
  Lock,
  Mail,
} from 'lucide-react';
import { Navigate, useNavigate } from 'react-router-dom';
import { DevRoleSwitcher } from '../../components/auth/DevRoleSwitcher';
import { BrandLogo } from '../../components/common/BrandLogo';
import { Footer } from '../../components/common/Footer';
import { ROLE_DEFAULT_ROUTES, ROLES } from '../../data/navigation';
import { useAuth } from '../../hooks/useAuth';

const SAMPLE_IDENTIFIERS = {
  [ROLES.ADMIN]: 'admin@skillbridge.ai',
  [ROLES.MANAGER]: 'john.smith@skillbridge.ai',
  [ROLES.EMPLOYEE]: 'john.doe@skillbridge.ai',
};

const ENTERPRISE_PILLARS = [
  {
    title: 'Skill-Based Task Allocation',
    description:
      'Match project requirements to verified employee competencies and availability.',
  },
  {
    title: 'Real-Time Capacity Governance',
    description:
      'Monitor team utilization thresholds and prevent delivery bottlenecks early.',
  },
  {
    title: 'Role-Based Access & Auditability',
    description:
      'Dedicated workspaces for Managers, Employees, and System Administrators.',
  },
];

/**
 * Corporate enterprise sign-in page for SkillBridge AI.
 */
export function LoginPage() {
  const { isAuthenticated, role, login } = useAuth();
  const navigate = useNavigate();

  const [selectedRole, setSelectedRole] = useState(role || ROLES.MANAGER);
  const [identifier, setIdentifier] = useState(
    SAMPLE_IDENTIFIERS[role || ROLES.MANAGER]
  );
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [forgotNotice, setForgotNotice] = useState(false);
  const [errors, setErrors] = useState({ identifier: '', password: '', form: '' });

  const loginTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (loginTimerRef.current) {
        window.clearTimeout(loginTimerRef.current);
      }
    };
  }, []);

  if (isAuthenticated) {
    return <Navigate to={ROLE_DEFAULT_ROUTES[role]} replace />;
  }

  const handleRoleChange = (nextRole, sampleIdentifier) => {
    setSelectedRole(nextRole);
    setErrors({ identifier: '', password: '', form: '' });
    if (
      !identifier.trim() ||
      Object.values(SAMPLE_IDENTIFIERS).includes(identifier.trim())
    ) {
      setIdentifier(sampleIdentifier);
    }
  };

  const validateForm = () => {
    const nextErrors = { identifier: '', password: '', form: '' };
    if (!identifier.trim()) {
      nextErrors.identifier = 'Please enter your username or corporate email.';
    }
    if (!password.trim()) {
      nextErrors.password = 'Please enter your password.';
    }
    if (nextErrors.identifier || nextErrors.password) {
      nextErrors.form = 'Please complete all required fields before signing in.';
      setErrors(nextErrors);
      return false;
    }
    setErrors({ identifier: '', password: '', form: '' });
    return true;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isSubmitting) return;
    setForgotNotice(false);

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    loginTimerRef.current = window.setTimeout(() => {
      login(selectedRole, { rememberMe });
      setIsSubmitting(false);
      navigate(ROLE_DEFAULT_ROUTES[selectedRole], { replace: true });
    }, 350);
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-[var(--bg-canvas)] text-[var(--color-text)]">
      <div className="flex flex-1 flex-col md:flex-row">
        {/* Left Corporate Overview Column */}
        <section
          aria-label="Enterprise platform overview"
          className="flex flex-col justify-between bg-[var(--color-primary)] px-6 py-8 text-white sm:px-10 sm:py-10 md:w-[46%] lg:w-[48%] lg:px-14 lg:py-12"
        >
          <div>
            <BrandLogo variant="dark" />

            <div className="mt-8 max-w-md lg:mt-12">
              <p className="text-xs font-semibold tracking-wider text-blue-200 uppercase">
                Enterprise Workforce Platform
              </p>
              <h1 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Intelligent Work. Better Outcomes.
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-blue-100/90">
                Connect employee skills, monitor workloads, and allocate operational
                tasks across global delivery teams from one governed platform.
              </p>
            </div>

            <ul className="mt-8 hidden space-y-4 border-t border-white/15 pt-6 md:block">
              {ENTERPRISE_PILLARS.map((pillar) => (
                <li key={pillar.title} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] bg-white/15 text-white">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">{pillar.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-blue-100/80">
                      {pillar.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 hidden border-t border-white/15 pt-4 text-xs text-blue-100/75 md:block">
            ISO 27001 aligned access controls &middot; Role-based workspace governance
          </div>
        </section>

        {/* Right Sign-In Card */}
        <main className="flex flex-1 items-center justify-center px-4 py-8 sm:px-8 md:w-[54%] lg:w-[52%]">
          <div className="w-full max-w-[420px]">
            <div className="rounded-[6px] border border-[var(--color-border)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-8">
              <div>
                <h2 className="text-xl font-semibold tracking-tight text-[var(--color-text)] sm:text-2xl">
                  Welcome back
                </h2>
                <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                  Sign in to continue to SkillBridge AI
                </p>
              </div>

              {errors.form && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-[5px] border border-[var(--status-error-border)] bg-[var(--status-error-bg)] px-3.5 py-2.5 text-xs font-medium text-[var(--status-error-text)]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{errors.form}</span>
                </div>
              )}

              {forgotNotice && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-[5px] border border-[var(--status-info-border)] bg-[var(--status-info-bg)] px-3.5 py-2.5 text-xs font-medium text-[var(--status-info-text)]"
                >
                  <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    Password recovery is managed by your SkillBridge AI organization
                    administrator. For mock testing, enter any password below.
                  </span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="login-identifier"
                    className="block text-xs font-semibold text-[var(--color-text)]"
                  >
                    Username or Email
                  </label>
                  <div className="relative mt-1.5">
                    <Mail
                      className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]"
                      aria-hidden="true"
                    />
                    <input
                      id="login-identifier"
                      name="identifier"
                      type="text"
                      autoComplete="username"
                      value={identifier}
                      onChange={(e) => {
                        setIdentifier(e.target.value);
                        if (errors.identifier) {
                          setErrors((prev) => ({ ...prev, identifier: '', form: '' }));
                        }
                      }}
                      placeholder="name@company.com or username"
                      aria-invalid={Boolean(errors.identifier)}
                      aria-describedby={
                        errors.identifier ? 'identifier-error' : undefined
                      }
                      className={`h-10 w-full rounded-[5px] border bg-[var(--bg-surface)] pr-3.5 pl-9 text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)] transition-colors duration-150 focus:outline-2 ${
                        errors.identifier
                          ? 'border-[#DC2626] focus:border-[#DC2626] focus:outline-[#DC2626]/20'
                          : 'border-[var(--color-border)] focus:border-[var(--color-primary)] focus:outline-[var(--color-primary)]/20'
                      }`}
                    />
                  </div>
                  {errors.identifier && (
                    <p
                      id="identifier-error"
                      className="mt-1.5 text-xs font-medium text-[var(--status-error-text)]"
                    >
                      {errors.identifier}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="login-password"
                    className="block text-xs font-semibold text-[var(--color-text)]"
                  >
                    Password
                  </label>
                  <div className="relative mt-1.5">
                    <Lock
                      className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]"
                      aria-hidden="true"
                    />
                    <input
                      id="login-password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (errors.password) {
                          setErrors((prev) => ({ ...prev, password: '', form: '' }));
                        }
                      }}
                      placeholder="Enter your password"
                      aria-invalid={Boolean(errors.password)}
                      aria-describedby={errors.password ? 'password-error' : undefined}
                      className={`h-10 w-full rounded-[5px] border bg-[var(--bg-surface)] pr-10 pl-9 text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)] transition-colors duration-150 focus:outline-2 ${
                        errors.password
                          ? 'border-[#DC2626] focus:border-[#DC2626] focus:outline-[#DC2626]/20'
                          : 'border-[var(--color-border)] focus:border-[var(--color-primary)] focus:outline-[var(--color-primary)]/20'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute top-1/2 right-2 -translate-y-1/2 rounded-[4px] p-1 text-[var(--color-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--color-text)] focus-visible:outline-2 focus-visible:outline-[var(--color-primary)]"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Eye className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <p
                      id="password-error"
                      className="mt-1.5 text-xs font-medium text-[var(--status-error-text)]"
                    >
                      {errors.password}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between pt-0.5">
                  <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[var(--color-text-secondary)] select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="h-4 w-4 rounded-[3px] border-[var(--color-border-strong)] accent-[#0B3D91] focus-visible:outline-2 focus-visible:outline-[var(--color-primary)]"
                    />
                    <span>Remember me</span>
                  </label>

                  <button
                    type="button"
                    onClick={() => setForgotNotice((prev) => !prev)}
                    className="text-xs font-semibold text-[var(--color-primary)] hover:underline focus-visible:outline-2 focus-visible:outline-[var(--color-primary)]"
                  >
                    Forgot password?
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex h-10 w-full items-center justify-center gap-2 rounded-[5px] bg-[var(--color-primary)] px-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-primary-hover)] focus-visible:outline-2 focus-visible:outline-[var(--color-primary)] focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Signing in...</span>
                    </>
                  ) : (
                    <span>Sign In</span>
                  )}
                </button>

                <div className="pt-2">
                  <DevRoleSwitcher
                    selectedRole={selectedRole}
                    onSelectRole={handleRoleChange}
                  />
                  <p className="mt-1.5 text-center text-[11px] text-[var(--color-muted)]">
                    Mock authentication active &mdash; enter any password to sign in.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}
