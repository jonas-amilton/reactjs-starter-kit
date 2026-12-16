import { Navigate, Outlet } from 'react-router-dom';
import { PageLoader } from '@/shared/components/PageLoader';
import { useAuth } from '../hooks/useAuth';

export function AuthGuard({ requireAuth }: { requireAuth: boolean }) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) return <PageLoader />;

  if (requireAuth && !isAuthenticated) return <Navigate to="/login" replace />;

  if (!requireAuth && isAuthenticated) return <Navigate to="/" replace />;

  return <Outlet />;
}