import { Link, useLocation } from 'react-router';
import { UserRole } from '../../lib/auth';
import {
  LayoutDashboard,
  Calendar,
  FileText,
  Users,
  BarChart3,
  Bell,
  User,
  Settings,
  FileCheck,
  LogOut,
  Building2
} from 'lucide-react';
import { cn } from '../ui/utils';

interface MenuItem {
  label: string;
  icon: React.ReactNode;
  path: string;
}

interface NavigationProps {
  role: UserRole;
  onLogout: () => void;
}

const menuItemsByRole: Record<UserRole, MenuItem[]> = {
  employee: [
    { label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" />, path: '/employee/dashboard' },
    { label: 'Attendance', icon: <Calendar className="w-5 h-5" />, path: '/employee/attendance' },
    { label: 'Leave', icon: <FileText className="w-5 h-5" />, path: '/employee/leave' },
    { label: 'Notifications', icon: <Bell className="w-5 h-5" />, path: '/employee/notifications' },
    { label: 'Profile', icon: <User className="w-5 h-5" />, path: '/employee/profile' },
  ],
  manager: [
    { label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" />, path: '/manager/dashboard' },
    { label: 'Attendance', icon: <Calendar className="w-5 h-5" />, path: '/manager/attendance' },
    { label: 'Leave', icon: <FileText className="w-5 h-5" />, path: '/manager/leave' },
    { label: 'My Team', icon: <Users className="w-5 h-5" />, path: '/manager/team' },
    { label: 'Reports', icon: <BarChart3 className="w-5 h-5" />, path: '/manager/reports' },
    { label: 'Notifications', icon: <Bell className="w-5 h-5" />, path: '/manager/notifications' },
  ],
  hr: [
    { label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" />, path: '/hr/dashboard' },
    { label: 'Attendance', icon: <Calendar className="w-5 h-5" />, path: '/hr/attendance' },
    { label: 'Leave', icon: <FileText className="w-5 h-5" />, path: '/hr/leave' },
    // { label: 'Employees', icon: <Users className="w-5 h-5" />, path: '/hr/employees' },
    { label: 'Reports', icon: <BarChart3 className="w-5 h-5" />, path: '/hr/reports' },
    { label: 'Notifications', icon: <Bell className="w-5 h-5" />, path: '/hr/notifications' },
    // { label: 'Audit Logs', icon: <FileCheck className="w-5 h-5" />, path: '/hr/audit-logs' },
  ],
  admin: [
    { label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" />, path: '/admin/dashboard' },
    { label: 'Attendance', icon: <Calendar className="w-5 h-5" />, path: '/admin/attendance' },
    { label: 'Leave', icon: <FileText className="w-5 h-5" />, path: '/admin/leave' },
    { label: 'Employees', icon: <Users className="w-5 h-5" />, path: '/admin/employees' },
    { label: 'Reports', icon: <BarChart3 className="w-5 h-5" />, path: '/admin/reports' },
    // { label: 'Admin', icon: <Settings className="w-5 h-5" />, path: '/admin/settings' },
    { label: 'Audit Logs', icon: <FileCheck className="w-5 h-5" />, path: '/admin/audit-logs' },
  ]
};

export function Navigation({ role, onLogout }: NavigationProps) {
  const location = useLocation();
  const menuItems = menuItemsByRole[role];

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Logo Section */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center">
            <Building2 className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="font-semibold text-gray-900">HRMS Portal</h2>
            <p className="text-xs text-gray-500 capitalize">{role} Panel</p>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 text-sm font-medium",
                isActive
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-700 hover:bg-gray-100"
              )}
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Logout Button */}
      <div className="p-4 border-t border-gray-200">
        <button
          onClick={onLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 w-full transition-all duration-200"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}
