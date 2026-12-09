import { MOCK_USERS } from '../data/mockData';
import { ROLES } from '../data/navigation';

const STORAGE_KEY = 'skillbridge_mock_auth';

function parseStored(raw) {
  if (!raw) return null;
  const parsed = JSON.parse(raw);
  const validRole = Object.values(ROLES).includes(parsed?.role)
    ? parsed.role
    : ROLES.MANAGER;
  return {
    isAuthenticated: Boolean(parsed?.isAuthenticated),
    role: validRole,
  };
}

/**
 * Mock authentication service boundary.
 * Only stores session flags and role—never stores passwords.
 */
export const authService = {
  getStoredSession() {
    try {
      const localRaw = window.localStorage.getItem(STORAGE_KEY);
      const localParsed = parseStored(localRaw);
      if (localParsed?.isAuthenticated) {
        return localParsed;
      }

      const sessionRaw = window.sessionStorage.getItem(STORAGE_KEY);
      const sessionParsed = parseStored(sessionRaw);
      if (sessionParsed) {
        return sessionParsed;
      }

      return localParsed || { isAuthenticated: false, role: ROLES.MANAGER };
    } catch {
      return { isAuthenticated: false, role: ROLES.MANAGER };
    }
  },

  saveSession(session, rememberMe = true) {
    try {
      const payload = JSON.stringify({
        isAuthenticated: Boolean(session?.isAuthenticated),
        role: session?.role || ROLES.MANAGER,
      });

      if (!session?.isAuthenticated) {
        window.localStorage.removeItem(STORAGE_KEY);
        window.sessionStorage.removeItem(STORAGE_KEY);
        return;
      }

      if (rememberMe) {
        window.localStorage.setItem(STORAGE_KEY, payload);
        window.sessionStorage.removeItem(STORAGE_KEY);
      } else {
        window.sessionStorage.setItem(STORAGE_KEY, payload);
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota or privacy-mode errors
    }
  },

  getUserForRole(role) {
    return MOCK_USERS[role] || MOCK_USERS[ROLES.MANAGER];
  },
};
