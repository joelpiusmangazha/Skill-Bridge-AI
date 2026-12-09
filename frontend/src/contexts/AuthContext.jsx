import { createContext, useCallback, useMemo, useState } from 'react';
import { ROLES } from '../data/navigation';
import { authService } from '../services/authService';

export const AuthContext = createContext(null);

/**
 * Provides mock authentication state and development role-switching.
 * Structured so an API-backed auth provider can replace it cleanly later.
 */
export function AuthProvider({ children }) {
  const [authState, setAuthState] = useState(() => authService.getStoredSession());

  const persistState = useCallback((nextState, rememberMe = true) => {
    setAuthState(nextState);
    authService.saveSession(nextState, rememberMe);
  }, []);

  const login = useCallback(
    (role = ROLES.MANAGER, options = {}) => {
      const targetRole = Object.values(ROLES).includes(role)
        ? role
        : ROLES.MANAGER;
      const rememberMe = options.rememberMe ?? true;
      persistState({ isAuthenticated: true, role: targetRole }, rememberMe);
    },
    [persistState]
  );

  const logout = useCallback(() => {
    persistState({ isAuthenticated: false, role: authState.role }, true);
  }, [authState.role, persistState]);

  const switchRole = useCallback(
    (nextRole) => {
      if (!Object.values(ROLES).includes(nextRole)) return;
      persistState({ isAuthenticated: true, role: nextRole }, true);
    },
    [persistState]
  );

  const value = useMemo(() => {
    const user = authState.isAuthenticated
      ? authService.getUserForRole(authState.role)
      : null;
    return {
      isAuthenticated: authState.isAuthenticated,
      role: authState.role,
      user,
      login,
      logout,
      switchRole,
    };
  }, [authState.isAuthenticated, authState.role, login, logout, switchRole]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
