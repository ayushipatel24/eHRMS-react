import { useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router';
import { Header } from '../layout/Header';
import { getCurrentUser, logout } from '../../lib/auth';
import type { UserRole } from '../../lib/auth';

interface DashboardLayoutProps {
  role: UserRole;
}

export function DashboardLayout({ role }: DashboardLayoutProps) {
  const navigate = useNavigate();
  const user = getCurrentUser();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  useEffect(() => {
    // Redirect to login if not authenticated
    if (!user) {
      navigate('/');
      return;
    }

    // Redirect if user's role doesn't match the expected role for this layout
    if (user.role !== role) {
      navigate(`/${user.role}/dashboard`);
    }
  }, [user, role, navigate]);

  if (!user || user.role !== role) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} onLogout={handleLogout} />
      <main>
        <Outlet />
      </main>
    </div>
  );
}