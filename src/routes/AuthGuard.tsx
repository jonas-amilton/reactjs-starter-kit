import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export function AuthGuard({ requireAuth }: { requireAuth: boolean }) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) return null;

  if (requireAuth && !isAuthenticated) return <Navigate to="/login" replace />;

  if (!requireAuth && isAuthenticated) return <Navigate to="/" replace />;

  return <Outlet />;
}
