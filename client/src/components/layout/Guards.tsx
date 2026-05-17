import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

export function RequireAuth() {
  const { user, loading } = useAuth();
  if (loading) return <div className="page-container" style={{ textAlign: 'center', paddingTop: '4rem' }}><span className="loading loading-spinner loading-lg text-gold"></span></div>;
  return user ? <Outlet /> : <Navigate to="/login" />;
}

export function RequireRole({ roles }: { roles: string[] }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="page-container" style={{ textAlign: 'center', paddingTop: '4rem' }}><span className="loading loading-spinner loading-lg text-gold"></span></div>;
  if (!user) return <Navigate to="/login" />;
  return roles.includes(user.role) ? <Outlet /> : <Navigate to="/dashboard" />;
}
