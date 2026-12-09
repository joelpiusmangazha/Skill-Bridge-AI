import { Navigate, Outlet } from 'react-router-dom';
import { ROLE_DEFAULT_ROUTES } from '../data/navigation';
import { useAuth } from '../hooks/useAuth';

/**
 * Route guard enforcing authentication and optional role-based access control.
 * Redirects unauthenticated visitors to /login and cross-role access to the user's dashboard.
 */
export function ProtectedRoute({ allowedRoles }) {
  const { isAuthenticated, role } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to={ROLE_DEFAULT_ROUTES[role] || '/login'} replace />;
  }

  return <Outlet />;
}
