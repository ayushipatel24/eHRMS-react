import { Shield, User, Calendar, FileText, Edit, Trash2, Filter, Search } from 'lucide-react';

const auditLogs = [
  {
    id: 1,
    action: 'Attendance Updated',
    user: 'HR Manager',
    target: 'Ayushi Patel (EMP001)',
    details: 'Modified out time for 2026-03-05',
    timestamp: '2026-03-07 10:15 AM',
    type: 'update',
    category: 'attendance'
  },
  {
    id: 2,
    action: 'Leave Approved',
    user: 'Manager',
    target: 'Smit Chauhan (EMP002)',
    details: 'Approved privilege leave for 3 days',
    timestamp: '2026-03-07 09:30 AM',
    type: 'approve',
    category: 'leave'
  },
  {
    id: 3,
    action: 'Employee Created',
    user: 'Admin',
    target: '',
    details: 'New employee record created',
    timestamp: '2026-03-06 02:45 PM',
    type: 'create',
    category: 'employee'
  },
  {
    id: 4,
    action: 'Attendance Deleted',
    user: 'Employee',
    target: 'ADM005 -Kaushik Gandhi',
    details: 'Deleted duplicate attendance entry',
    timestamp: '2026-03-06 11:20 AM',
    type: 'delete',
    category: 'attendance'
  },
  {
    id: 5,
    action: 'Leave Rejected',
    user: 'Manager',
    target: 'EMP089 -  Hardeek Prajapati',
    details: 'Rejected casual leave request',
    timestamp: '2026-03-05 04:10 PM',
    type: 'reject',
    category: 'leave'
  },
];

export function AuditLogsPage() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Audit Logs</h1>
            <p className="text-gray-600 mt-1">Track all system activities and changes</p>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-gray-400" />
            <span className="text-sm text-gray-600">Secure Activity Monitoring</span>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Activities', value: '1,247', icon: Shield, color: 'blue' },
            { label: 'Today', value: '28', icon: Calendar, color: 'green' },
            { label: 'This Week', value: '156', icon: Calendar, color: 'purple' },
            { label: 'Critical Events', value: '3', icon: FileText, color: 'red' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white rounded-lg border border-gray-100 overflow-hidden">
              <div className={`h-1 bg-${stat.color}-600`} />
              <div className="p-4 text-center">
                <stat.icon className={`w-5 h-5 text-${stat.color}-600 mx-auto mb-2`} />
                <p className="text-xs text-gray-600 mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
          <div className="h-1 bg-purple-600" />
          <div className="p-5">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>All Categories</option>
                  <option>Attendance</option>
                  <option>Leave</option>
                  <option>Employee</option>
                  <option>System</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Action Type</label>
                <select className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>All Actions</option>
                  <option>Create</option>
                  <option>Update</option>
                  <option>Delete</option>
                  <option>Approve</option>
                  <option>Reject</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
                <select className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Last 7 days</option>
                  <option>Last 30 days</option>
                  <option>Last 3 months</option>
                  <option>Custom Range</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search logs..."
                    className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Audit Log Table */}
        <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
          <div className="h-1 bg-blue-600" />
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Activity Timeline</h2>
            <div className="space-y-3">
              {auditLogs.map((log) => (
                <div key={log.id} className="p-4 rounded-lg border border-gray-100 hover:border-gray-200 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                      log.type === 'create' ? 'bg-green-100' :
                      log.type === 'update' ? 'bg-blue-100' :
                      log.type === 'delete' ? 'bg-red-100' :
                      log.type === 'approve' ? 'bg-purple-100' :
                      'bg-orange-100'
                    }`}>
                      {log.type === 'create' ? (
                        <User className={`w-5 h-5 text-green-600`} />
                      ) : log.type === 'update' ? (
                        <Edit className={`w-5 h-5 text-blue-600`} />
                      ) : log.type === 'delete' ? (
                        <Trash2 className={`w-5 h-5 text-red-600`} />
                      ) : (
                        <FileText className={`w-5 h-5 text-purple-600`} />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div>
                          <h3 className="font-semibold text-gray-900 text-sm">{log.action}</h3>
                          <p className="text-xs text-gray-500 mt-1">{log.timestamp}</p>
                        </div>
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                          log.category === 'attendance' ? 'bg-blue-50 text-blue-700' :
                          log.category === 'leave' ? 'bg-green-50 text-green-700' :
                          'bg-purple-50 text-purple-700'
                        }`}>
                          {log.category}
                        </span>
                      </div>
                      <div className="text-sm text-gray-600 space-y-1">
                        <p><span className="font-medium">Performed by:</span> {log.user}</p>
                        <p><span className="font-medium">Target:</span> {log.target}</p>
                        <p><span className="font-medium">Details:</span> {log.details}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-100">
              <p className="text-sm text-gray-600">Showing 1 to 5 of 1,247 entries</p>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 border border-gray-200 text-gray-700 rounded-lg text-sm hover:bg-gray-50 transition-colors">
                  Previous
                </button>
                <button className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
                  1
                </button>
                <button className="px-3 py-1.5 border border-gray-200 text-gray-700 rounded-lg text-sm hover:bg-gray-50 transition-colors">
                  2
                </button>
                <button className="px-3 py-1.5 border border-gray-200 text-gray-700 rounded-lg text-sm hover:bg-gray-50 transition-colors">
                  3
                </button>
                <button className="px-3 py-1.5 border border-gray-200 text-gray-700 rounded-lg text-sm hover:bg-gray-50 transition-colors">
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
       
      </div>
    </div>
  );
}
