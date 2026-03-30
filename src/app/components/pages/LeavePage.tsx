import { Plus, Calendar, FileText, CheckCircle, XCircle, Clock, AlertCircle } from 'lucide-react';
import { useState } from 'react';

const leaveTypes = [
  { name: 'Privilege Leave', available: 8, total: 24, color: 'blue' },
  { name: 'Optional Leave', available: 1, total: 1, color: 'green' },
  { name: 'Bereavement Leave', available: 2, total: 3, color: 'orange' },
  { name: 'Half day leave', available: 2, total: 10, color: 'red' },
  { name: 'Compensation Leave', available: 1, total: 10, color: 'blue' },
  { name: 'Loss of Pay', available: 1, total: 10, color: 'green' },
  { name: 'Paternity Leave', available: 1, total: 3, color: 'orange' },
  { name: 'Maternity Leave', available: 0, total: 12, color: 'red' },
];

const leaveRequests = [
  { id: 1, type: 'Privilege Leave', from: '2026-03-10', to: '2026-03-12', days: 3, status: 'approved', appliedOn: '2026-03-01' },
  { id: 2, type: 'Optional Leave', from: '2026-02-20', to: '2026-02-20', days: 1, status: 'pending', appliedOn: '2026-02-19' },
  { id: 3, type: 'Bereavement Leave', from: '2026-02-05', to: '2026-02-06', days: 2, status: 'approved', appliedOn: '2026-01-28' },
  { id: 4, type: 'Optional Leave', from: '2026-01-26', to: '2026-01-26', days: 1, status: 'rejected', appliedOn: '2026-01-20' },
];

export function LeavePage() {
  const [showApplyModal, setShowApplyModal] = useState(false);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Leave Management</h1>
            <p className="text-gray-600 mt-1">Apply for leave and track your requests</p>
          </div>
          <button 
            onClick={() => setShowApplyModal(true)}
            className="px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Apply Leave
          </button>
        </div>

        {/* Leave Balance Cards */}
        <div className="bg-white rounded-lg border border-gray-100 overflow-hidden shadow-sm">
  <div className="h-1 bg-blue-600" />
  <div className="p-6">
    <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
      <Calendar className="w-5 h-5 text-blue-600" />
      Leave Balance
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
      {leaveTypes.map((leave) => (
        <div key={leave.name} className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          
          {/* ICON AND LABEL SIDE-BY-SIDE */}
          <div className="flex items-center gap-3 mb-4">
            <div 
              className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
              style={{ backgroundColor: `${leave.color}15` }} // Adds 15% opacity to hex
            >
              <Calendar className="w-5 h-5" style={{ color: leave.color }} />
            </div>
            <p className="text-[11px] font-bold text-gray-500 uppercase tracking-tight leading-tight">
              {leave.name}
            </p>
          </div>

          {/* VALUE SECTION */}
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900 mb-1">{leave.available}</p>
            <p className="text-[10px] text-gray-500 font-medium">of {leave.total} available</p>
            
            {/* PROGRESS BAR */}
            <div className="mt-4 h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div 
                className="h-full rounded-full transition-all duration-1000"
                style={{ 
                  width: `${leave.total > 0 ? (leave.available / leave.total) * 100 : 0}%`,
                  backgroundColor: leave.color 
                }}
              />
            </div>
          </div>

        </div>
      ))}
    </div>
  </div>
</div>

        {/* Leave Request Form */}
        <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
          <div className="h-1 bg-blue-600" />
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">New Leave Request</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Leave Type</label>
                <select className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Select leave type</option>
                  <option>Privilege Leave</option>
                  <option>Optional Leave</option>
                  <option>Bereavement Leave</option>
                  <option>Compensation  Leave</option>
                  <option>Half Day Leave</option>
                  <option>Loss of Pay</option>
                  <option>Paternity Leaves</option>
                  <option>Maternity Leaves</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Number of Days</label>
                <input 
                  type="number" 
                  placeholder="Enter number of days"
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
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
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Reason</label>
                <textarea 
                  rows={3}
                  placeholder="Enter reason for leave..."
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">CC (Copy to)</label>
                <input 
                  type="text"
                  placeholder="Enter email addresses separated by commas"
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button className="px-4 py-2.5 border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                Clear
              </button>
              <button className="px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                Submit Request
              </button>
            </div>
          </div>
        </div>

        {/* Leave Requests History */}
        <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
          <div className="h-1 bg-blue-600" />
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Leave Requests</h2>
                <p className="text-sm text-gray-600 mt-1">Track your leave application status</p>
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 text-xs font-medium text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50">
                  All
                </button>
                <button className="px-3 py-1.5 text-xs font-medium text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50">
                  Pending
                </button>
                <button className="px-3 py-1.5 text-xs font-medium text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50">
                  Approved
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {leaveRequests.map((request) => (
                <div key={request.id} className="p-4 rounded-lg border border-gray-100 hover:border-gray-200 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        request.status === 'approved' ? 'bg-green-100' :
                        request.status === 'pending' ? 'bg-orange-100' :
                        'bg-red-100'
                      }`}>
                        {request.status === 'approved' ? (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        ) : request.status === 'pending' ? (
                          <Clock className="w-5 h-5 text-orange-600" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-600" />
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-medium text-gray-900">{request.type}</p>
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                            request.status === 'approved' ? 'bg-green-50 text-green-700' :
                            request.status === 'pending' ? 'bg-orange-50 text-orange-700' :
                            'bg-red-50 text-red-700'
                          }`}>
                            {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">
                          {request.from} to {request.to} • {request.days} {request.days === 1 ? 'day' : 'days'}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">Applied on {request.appliedOn}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {request.status === 'pending' && (
                        <button className="px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                          Withdraw
                        </button>
                      )}
                      <button className="px-3 py-1.5 text-sm text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        View
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        
      </div>
    </div>
  );
}
