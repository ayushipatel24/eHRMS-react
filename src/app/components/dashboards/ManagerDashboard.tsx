import { Users, CheckCircle, Clock, AlertCircle, TrendingUp, Award } from 'lucide-react';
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

const teamPerformanceData = [
  { month: 'Jan', productivity: 85, attendance: 92 },
  { month: 'Feb', productivity: 88, attendance: 90 },
  { month: 'Mar', productivity: 92, attendance: 94 },
  { month: 'Apr', productivity: 87, attendance: 91 },
  { month: 'May', productivity: 90, attendance: 93 },
  { month: 'Jun', productivity: 94, attendance: 95 },
];

const leaveRequestsData = [
  { type: 'Approved', count: 15 },
  { type: 'Pending', count: 3 },
  { type: 'Rejected', count: 2 },
];

export function ManagerDashboard() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Manager Dashboard</h1>
          <p className="text-gray-600 mt-1">Manage your team and track performance.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Team Members"
            value="12"
            change="+2"
            changeType="positive"
            icon={<Users className="w-7 h-7" />}
            iconBg="bg-blue-50"
            iconColor="text-blue-600"
            gradientFrom="#3B82F6"
            gradientTo="#1D4ED8"
          />
          <StatsCard
            title="Present Today"
            value="10"
            change="83.3%"
            changeType="positive"
            icon={<CheckCircle className="w-7 h-7" />}
            iconBg="bg-green-50"
            iconColor="text-green-600"
            gradientFrom="#10B981"
            gradientTo="#059669"
          />
          <StatsCard
            title="Pending Approvals"
            value="3"
            change="-2"
            changeType="positive"
            icon={<AlertCircle className="w-7 h-7" />}
            iconBg="bg-orange-50"
            iconColor="text-orange-600"
            gradientFrom="#F59E0B"
            gradientTo="#D97706"
          />
          <StatsCard
            title="Team Performance"
            value="94%"
            change="+4%"
            changeType="positive"
            icon={<TrendingUp className="w-7 h-7" />}
            iconBg="bg-purple-50"
            iconColor="text-purple-600"
            gradientFrom="#8B5CF6"
            gradientTo="#7C3AED"
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Team Performance Trend */}
          <div className="bg-white rounded-xl border border-gray-100 p-6">
            <div className="border-l-4 border-blue-600 pl-4 mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Team Performance Trend</h2>
              <p className="text-sm text-gray-600 mt-1">Productivity & Attendance metrics</p>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={teamPerformanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" tick={{ fill: '#6B7280', fontSize: 12 }} />
                <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#FFF', border: '1px solid #E5E7EB', borderRadius: '8px' }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Line 
                  type="monotone" 
                  dataKey="productivity" 
                  stroke="#8B5CF6" 
                  strokeWidth={3}
                  dot={{ fill: '#8B5CF6', r: 4 }}
                  name="Productivity %"
                />
                <Line 
                  type="monotone" 
                  dataKey="attendance" 
                  stroke="#10B981" 
                  strokeWidth={3}
                  dot={{ fill: '#10B981', r: 4 }}
                  name="Attendance %"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Leave Requests Overview */}
          <div className="bg-white rounded-xl border border-gray-100 p-6">
            <div className="border-l-4 border-orange-600 pl-4 mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Leave Requests Overview</h2>
              <p className="text-sm text-gray-600 mt-1">Current month status</p>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={leaveRequestsData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis type="number" tick={{ fill: '#6B7280', fontSize: 12 }} />
                <YAxis dataKey="type" type="category" tick={{ fill: '#6B7280', fontSize: 12 }} width={100} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#FFF', border: '1px solid #E5E7EB', borderRadius: '8px' }}
                />
                <Bar dataKey="count" fill="#3B82F6" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pending Approvals */}
        <div className="bg-white rounded-xl border border-gray-100 p-6">
          <div className="border-l-4 border-purple-600 pl-4 mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Pending Leave Approvals</h2>
            <p className="text-sm text-gray-600 mt-1">Requires your action</p>
          </div>
          <div className="space-y-4">
            {[
              { name: 'Ayushi Patel', type: 'Sick Leave', days: '2 days', date: 'Feb 15-16' },
              { name: 'Smit Chauhan', type: 'Casual Leave', days: '1 day', date: 'Feb 14' },
              { name: 'Dharati Patel', type: 'Annual Leave', days: '5 days', date: 'Feb 20-24' },
            ].map((request, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-semibold">
                    {request.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{request.name}</p>
                    <p className="text-sm text-gray-600">{request.type} • {request.days}</p>
                    <p className="text-xs text-gray-500">{request.date}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="px-4 py-2 bg-green-50 text-green-600 rounded-lg text-sm font-medium hover:bg-green-100 transition-colors">
                    Approve
                  </button>
                  <button className="px-4 py-2 bg-red-50 text-red-600 rounded-lg text-sm font-medium hover:bg-red-100 transition-colors">
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Performers */}
        <div className="bg-white rounded-xl border border-gray-100 p-6">
          <div className="border-l-4 border-green-600 pl-4 mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Top Performers</h2>
            <p className="text-sm text-gray-600 mt-1">This month's standout team members</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { name: 'Kavy Patel', role: 'QA Engineer', score: 98 },
              { name: 'Ayushi Patel', role: 'Senior Developer', score: 96 },
              { name: 'Taksh Patel', role: 'DevOps Engineer', score: 94 },
            ].map((performer, idx) => (
              <div key={idx} className="p-4 rounded-lg border border-gray-100 hover:border-green-200 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center text-white font-semibold">
                    {performer.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 text-sm">{performer.name}</p>
                    <p className="text-xs text-gray-600">{performer.role}</p>
                  </div>
                  <Award className="w-5 h-5 text-yellow-500" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-600">Performance</span>
                  <span className="text-sm font-semibold text-green-600">{performer.score}%</span>
                </div>
                <div className="mt-2 h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-green-500 to-green-600 rounded-full"
                    style={{ width: `${performer.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
