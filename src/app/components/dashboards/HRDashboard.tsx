import { Users, UserCheck, UserX, TrendingUp, Search, Plus } from 'lucide-react';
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
  PieChart,
  Pie,
  Cell
} from 'recharts';

const departmentData = [
  { department: 'Engineering', count: 45 },
  { department: 'Marketing', count: 12 },
  { department: 'Sales', count: 28 },
  { department: 'HR', count: 8 },
  { department: 'Finance', count: 15 },
];

const attendanceDistribution = [
  { name: 'Present', value: 132, color: '#10B981' },
  { name: 'On Leave', value: 15, color: '#F59E0B' },
  { name: 'Absent', value: 3, color: '#EF4444' },
];

const employees = [
  { id: 'EMP001', name: 'Ayushi Patel', department: 'Engineering', designation: 'Software Engineer', status: 'active' },
  { id: 'EMP002', name: 'Smit Chauhan', department: 'Engineering', designation: 'Senior Developer', status: 'active' },
  { id: 'EMP003', name: 'Dharati Patel', department: 'Marketing', designation: 'Marketing Manager', status: 'active' },
  { id: 'EMP004', name: 'Kavy Patel', department: 'HR', designation: 'HR Executive', status: 'active' },
  { id: 'EMP005', name: 'Taksh Patel', department: 'Sales', designation: 'Sales Executive', status: 'active' },
];

export function HRDashboard() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Total Employees"
            value="147"
            change="+12"
            changeType="positive"
            icon={<Users className="w-7 h-7" />}
            iconBg="bg-blue-50"
            iconColor="text-blue-600"
            gradientFrom="#3B82F6"
            gradientTo="#1D4ED8"
          />
          <StatsCard
            title="Active Today"
            value="132"
            change="89.8%"
            changeType="positive"
            icon={<UserCheck className="w-7 h-7" />}
            iconBg="bg-green-50"
            iconColor="text-green-600"
            gradientFrom="#10B981"
            gradientTo="#059669"
          />
          <StatsCard
            title="On Leave"
            value="15"
            change="+3"
            changeType="negative"
            icon={<UserX className="w-7 h-7" />}
            iconBg="bg-orange-50"
            iconColor="text-orange-600"
            gradientFrom="#F59E0B"
            gradientTo="#D97706"
          />
          <StatsCard
            title="Turnover Rate"
            value="2.3%"
            change="-0.5%"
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
          {/* Department Distribution */}
          <div className="bg-white rounded-xl border border-gray-100 p-6">
            <div className="border-l-4 border-blue-600 pl-4 mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Department Distribution</h2>
              <p className="text-sm text-gray-600 mt-1">Employee count by department</p>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={departmentData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="department" tick={{ fill: '#6B7280', fontSize: 11 }} angle={-45} textAnchor="end" height={80} />
                <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#FFF', border: '1px solid #E5E7EB', borderRadius: '8px' }}
                />
                <Bar dataKey="count" fill="#3B82F6" radius={[8, 8, 0, 0]} name="Employees" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Attendance Distribution */}
          <div className="bg-white rounded-xl border border-gray-100 p-6">
            <div className="border-l-4 border-green-600 pl-4 mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Today's Attendance</h2>
              <p className="text-sm text-gray-600 mt-1">Current status breakdown</p>
            </div>
            <div className="flex items-center justify-between">
              <ResponsiveContainer width="60%" height={300}>
                <PieChart>
                  <Pie
                    data={attendanceDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {attendanceDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-3">
                {attendanceDistribution.map((item) => (
                  <div key={item.name} className="flex items-center gap-3">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: item.color }}
                    />
                    <div>
                      <p className="text-sm font-medium text-gray-900">{item.name}</p>
                      <p className="text-xs text-gray-500">{item.value} employees</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Employee Management */}
        <div className="bg-white rounded-xl border border-gray-100 p-6">
          <div className="border-l-4 border-purple-600 pl-4 mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Employee Management</h2>
                <p className="text-sm text-gray-600 mt-1">View and manage employee records</p>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                <Plus className="w-4 h-4" />
                Add Employee
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search employees..."
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Employee Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Employee ID</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Name</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Department</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Designation</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Status</th>
                  <th className="text-right py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {employees.map((employee) => (
                  <tr key={employee.id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4 text-sm font-medium text-gray-900">{employee.id}</td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-xs font-semibold">
                          {employee.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="text-sm font-medium text-gray-900">{employee.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-600">{employee.department}</td>
                    <td className="py-4 px-4 text-sm text-gray-600">{employee.designation}</td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700">
                        Active
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
