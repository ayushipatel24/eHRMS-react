import { Download, FileText, Calendar, TrendingUp, Filter } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const attendanceTrendData = [
  { month: 'Jan', rate: 92 },
  { month: 'Feb', rate: 89 },
  { month: 'Mar', rate: 94 },
  { month: 'Apr', rate: 91 },
  { month: 'May', rate: 93 },
  { month: 'Jun', rate: 95 },
];

const leavePatternData = [
  { type: 'Privilege', count: 45 },
  { type: 'Sick', count: 12 },
  { type: 'Casual', count: 28 },
  { type: 'Optional', count: 8 },
];

export function ReportsPage() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
            <p className="text-gray-600 mt-1">Generate and export comprehensive reports</p>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors flex items-center gap-2">
              <Filter className="w-4 h-4" />
              Filters
            </button>
            <button className="px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>

        {/* Quick Report Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { title: 'Attendance Report', icon: Calendar, count: '12', color: 'blue' },
            { title: 'Leave Report', icon: FileText, count: '8', color: 'green' },
            { title: 'Overtime Report', icon: TrendingUp, count: '5', color: 'purple' },
            { title: 'Custom Reports', icon: FileText, count: '3', color: 'orange' },
          ].map((item) => (
            <div key={item.title} className="bg-white rounded-lg border border-gray-100 overflow-hidden cursor-pointer hover:border-gray-200 transition-all">
              <div className={`h-1 bg-${item.color}-600`} />
              <div className="p-5">
                <item.icon className={`w-6 h-6 text-${item.color}-600 mb-3`} />
                <p className="text-sm text-gray-600 mb-1">{item.title}</p>
                <p className="text-2xl font-bold text-gray-900">{item.count}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Date Range Selector */}
        <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
          <div className="h-1 bg-purple-600" />
          <div className="p-5">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Report Parameters</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Report Type</label>
                <select className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Attendance Report</option>
                  <option>Leave Report</option>
                  <option>Work Hours Report</option>
                  <option>Overtime Report</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">From Date</label>
                <input 
                  type="date"
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">To Date</label>
                <input 
                  type="date"
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-5">
              <button className="px-4 py-2.5 border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                Reset
              </button>
              <button className="px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                Generate Report
              </button>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Attendance Trend */}
          <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
            <div className="h-1 bg-blue-600" />
            <div className="p-5">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Attendance Trend</h2>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={attendanceTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="month" tick={{ fill: '#6B7280', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} domain={[0, 100]} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#FFF', border: '1px solid #E5E7EB', borderRadius: '8px' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="rate" 
                    stroke="#3B82F6" 
                    strokeWidth={3}
                    dot={{ fill: '#3B82F6', r: 4 }}
                    name="Attendance %"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Leave Pattern */}
          <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
            <div className="h-1 bg-green-600" />
            <div className="p-5">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Leave Pattern</h2>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={leavePatternData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="type" tick={{ fill: '#6B7280', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#FFF', border: '1px solid #E5E7EB', borderRadius: '8px' }}
                  />
                  <Bar dataKey="count" fill="#10B981" radius={[8, 8, 0, 0]} name="Leaves Taken" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Recent Reports */}
        <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
          <div className="h-1 bg-orange-600" />
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Reports</h2>
            <div className="space-y-3">
              {[
                { name: 'Monthly Attendance Report - February 2026', type: 'PDF', size: '2.4 MB', date: '2026-03-01' },
                { name: 'Leave Balance Report - Q1 2026', type: 'CSV', size: '156 KB', date: '2026-02-28' },
                { name: 'Work Hours Report - January 2026', type: 'PDF', size: '1.8 MB', date: '2026-02-01' },
                { name: 'Overtime Analysis - Q4 2025', type: 'CSV', size: '245 KB', date: '2026-01-15' },
              ].map((report, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 rounded-lg border border-gray-100 hover:border-gray-200 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">{report.name}</p>
                      <p className="text-xs text-gray-500">{report.type} • {report.size} • {report.date}</p>
                    </div>
                  </div>
                  <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Export Options */}
        <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
          <div className="h-1 bg-purple-600" />
          <div className="p-5">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Export Options</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button className="flex items-center gap-3 p-4 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all text-left">
                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Export as PDF</p>
                  <p className="text-xs text-gray-600">Download formatted report</p>
                </div>
              </button>
              <button className="flex items-center gap-3 p-4 rounded-lg border border-gray-200 hover:border-green-300 hover:bg-green-50 transition-all text-left">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Export as CSV</p>
                  <p className="text-xs text-gray-600">Download raw data</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
