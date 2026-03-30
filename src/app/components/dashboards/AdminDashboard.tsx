import { Users, Shield, Server, Activity, Settings as SettingsIcon, Calendar } from 'lucide-react';
import { StatsCard } from '../common/StatsCard';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts';

const systemActivityData = [
  { hour: '00:00', requests: 120 },
  { hour: '04:00', requests: 80 },
  { hour: '08:00', requests: 450 },
  { hour: '12:00', requests: 680 },
  { hour: '16:00', requests: 520 },
  { hour: '20:00', requests: 230 },
];

const roleDistributionData = [
  { role: 'Employee', count: 125 },
  { role: 'Manager', count: 15 },
  { role: 'HR', count: 5 },
  { role: 'Admin', count: 2 },
];

export function AdminDashboard() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-1">System configuration and administration.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Total Users"
            value="147"
            change="+5"
            changeType="positive"
            icon={<Users className="w-7 h-7" />}
            iconBg="bg-blue-50"
            iconColor="text-blue-600"
            gradientFrom="#3B82F6"
            gradientTo="#1D4ED8"
          />
          <StatsCard
            title="Active Roles"
            value="4"
            icon={<Shield className="w-7 h-7" />}
            iconBg="bg-green-50"
            iconColor="text-green-600"
            gradientFrom="#10B981"
            gradientTo="#059669"
          />
          <StatsCard
            title="System Uptime"
            value="99.9%"
            change="+0.1%"
            changeType="positive"
            icon={<Server className="w-7 h-7" />}
            iconBg="bg-purple-50"
            iconColor="text-purple-600"
            gradientFrom="#8B5CF6"
            gradientTo="#7C3AED"
          />
          <StatsCard
            title="API Requests"
            value="2.4M"
            change="+15%"
            changeType="positive"
            icon={<Activity className="w-7 h-7" />}
            iconBg="bg-orange-50"
            iconColor="text-orange-600"
            gradientFrom="#F59E0B"
            gradientTo="#D97706"
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* System Activity */}
          <div className="bg-white rounded-xl border border-gray-100 p-6">
            <div className="border-l-4 border-blue-600 pl-4 mb-6">
              <h2 className="text-lg font-semibold text-gray-900">System Activity (24h)</h2>
              <p className="text-sm text-gray-600 mt-1">API request volume</p>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={systemActivityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="hour" tick={{ fill: '#6B7280', fontSize: 12 }} />
                <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#FFF', border: '1px solid #E5E7EB', borderRadius: '8px' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="requests" 
                  stroke="#3B82F6" 
                  strokeWidth={3}
                  dot={{ fill: '#3B82F6', r: 4 }}
                  name="Requests"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Role Distribution */}
          <div className="bg-white rounded-xl border border-gray-100 p-6">
            <div className="border-l-4 border-purple-600 pl-4 mb-6">
              <h2 className="text-lg font-semibold text-gray-900">User Role Distribution</h2>
              <p className="text-sm text-gray-600 mt-1">By user role</p>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={roleDistributionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="role" tick={{ fill: '#6B7280', fontSize: 12 }} />
                <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#FFF', border: '1px solid #E5E7EB', borderRadius: '8px' }}
                />
                <Bar dataKey="count" fill="#8B5CF6" radius={[8, 8, 0, 0]} name="Users" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Admin Sections Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Role & Permission Matrix */}
          <div className="bg-white rounded-xl border border-gray-100 p-6">
            <div className="border-l-4 border-green-600 pl-4 mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Role & Permission Matrix</h2>
              <p className="text-sm text-gray-600 mt-1">Manage access control</p>
            </div>
            <div className="space-y-3">
              {[
                { role: 'Admin', permissions: 4, color: 'purple' },
                { role: 'HR', permissions: 3, color: 'blue' },
                { role: 'Manager', permissions: 2, color: 'green' },
                { role: 'Employee', permissions: 1, color: 'orange' },
              ].map((item) => (
                <div key={item.role} className="p-4 rounded-lg border border-gray-100 hover:border-gray-200 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-900">{item.role}</span>
                    <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                      Edit
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full bg-${item.color}-600 rounded-full`}
                        style={{ width: `${(item.permissions / 4) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-600">{item.permissions}/4</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* System Settings */}
          <div className="bg-white rounded-xl border border-gray-100 p-6">
            <div className="border-l-4 border-orange-600 pl-4 mb-6">
              <h2 className="text-lg font-semibold text-gray-900">System Settings</h2>
              <p className="text-sm text-gray-600 mt-1">Configure system parameters</p>
            </div>
            <div className="space-y-4">
              {[
                { name: 'Email Notifications', enabled: true },
                { name: 'Automatic Backups', enabled: true },
                { name: 'Two-Factor Authentication', enabled: false },
                { name: 'Maintenance Mode', enabled: false },
              ].map((setting, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 rounded-lg border border-gray-100">
                  <span className="text-sm font-medium text-gray-900">{setting.name}</span>
                  <button
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      setting.enabled ? 'bg-blue-600' : 'bg-gray-200'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        setting.enabled ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Shift Management */}
        <div className="bg-white rounded-xl border border-gray-100 p-6">
          <div className="border-l-4 border-blue-600 pl-4 mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Shift Management</h2>
            <p className="text-sm text-gray-600 mt-1">Manage work shifts and schedules</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { name: 'Morning Shift', time: '09:00 AM - 06:00 PM', employees: 85 },
              { name: 'Evening Shift', time: '02:00 PM - 11:00 PM', employees: 42 },
              { name: 'Night Shift', time: '11:00 PM - 08:00 AM', employees: 20 },
            ].map((shift, idx) => (
              <div key={idx} className="p-5 rounded-lg border border-gray-100 hover:border-blue-200 transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <Calendar className="w-5 h-5 text-blue-600" />
                  <button className="text-xs text-blue-600 hover:text-blue-700 font-medium">
                    Edit
                  </button>
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{shift.name}</h3>
                <p className="text-sm text-gray-600 mb-3">{shift.time}</p>
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <span className="text-xs text-gray-600">Employees</span>
                  <span className="text-sm font-semibold text-gray-900">{shift.employees}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
