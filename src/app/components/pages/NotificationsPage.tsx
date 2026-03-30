import { Bell, CheckCircle, AlertCircle, FileText, Calendar, Settings, Filter } from 'lucide-react';

const notifications = [
  {
    id: 1,
    type: 'success',
    title: 'Leave Request Approved',
    message: 'Your leave request for March 10-12 has been approved by your manager.',
    time: '2 hours ago',
    read: false
  },
  {
    id: 2,
    type: 'warning',
    title: 'Missing Attendance Entry',
    message: 'Please record your attendance for March 5, 2026. Your out time is missing.',
    time: '5 hours ago',
    read: false
  },
  {
    id: 3,
    type: 'info',
    title: 'Attendance Updated',
    message: 'HR has updated your attendance record for March 3, 2026.',
    time: '1 day ago',
    read: true
  },
  {
    id: 4,
    type: 'info',
    title: 'Holiday Notification',
    message: 'Reminder: Office will be closed on March 15, 2026 for Holi festival.',
    time: '2 days ago',
    read: true
  },
  {
    id: 5,
    type: 'success',
    title: 'Leave Balance Updated',
    message: 'Your privilege leave balance has been credited. Current balance: 8 days.',
    time: '3 days ago',
    read: true
  },
];

export function NotificationsPage() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
            <p className="text-gray-600 mt-1">Stay updated with important alerts and messages</p>
          </div>
          {/* <button className="p-2.5 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
            <Settings className="w-5 h-5" />
          </button> */}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
  {[
    { label: "Total", value: "12", icon: Bell, color: "blue" },
    { label: "Unread", value: "2", icon: AlertCircle, color: "green" },
    
    { label: "Read", value: "10", icon: CheckCircle, color: "orange" },
  ].map((item) => (
    <div
      key={item.label}
      className="bg-white rounded-lg border border-gray-100 overflow-hidden shadow-sm"
    >
      
      <div className="p-4 flex flex-col items-center justify-center">
        
        <div className="flex items-center gap-2 mb-1">
          <item.icon className={`w-5 h-5 text-${item.color}-600`} />
          <p className="text-l font-medium text-gray-500 uppercase tracking-tight">
            {item.label}
          </p>
        </div>
        
       
        <p className="text-xl font-bold text-gray-900">
          {item.value}
        </p>
      </div>
    </div>
  ))}
</div>


       
        <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
          <div className="h-1 bg-purple-600" />
          <div className="p-4">
            <div className="flex items-center gap-3">
              <Filter className="w-4 h-4 text-gray-600" />
              <div className="flex gap-2 flex-wrap">
                <button className="px-3 py-1.5 text-l font-medium bg-blue-50 text-blue-600 rounded-lg">
                  All
                </button>
                <button className="px-3 py-1.5 text-l font-medium text-gray-600 hover:bg-gray-100 rounded-lg">
                  Unread
                </button>
                <button className="px-3 py-1.5 text-l font-medium text-gray-600 hover:bg-gray-100 rounded-lg">
                  Attendance
                </button>
                <button className="px-3 py-1.5 text-l font-medium text-gray-600 hover:bg-gray-100 rounded-lg">
                  Leave
                </button>
                <button className="px-3 py-1.5 text-l font-medium text-gray-600 hover:bg-gray-100 rounded-lg">
                  System
                </button>
              </div>
            </div>
          </div>
        
        <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
          
          <div className="divide-y divide-gray-100">
            {notifications.map((notification) => (
              <div 
                key={notification.id}
                className={`p-5 hover:bg-gray-50 transition-colors cursor-pointer ${
                  !notification.read ? 'bg-blue-50/30' : ''
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    notification.type === 'success' ? 'bg-green-100' :
                    notification.type === 'warning' ? 'bg-orange-100' :
                    'bg-blue-100'
                  }`}>
                    {notification.type === 'success' ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : notification.type === 'warning' ? (
                      <AlertCircle className="w-5 h-5 text-orange-600" />
                    ) : (
                      <Bell className="w-5 h-5 text-blue-600" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="font-semibold text-gray-900 text-sm">{notification.title}</h3>
                      {!notification.read && (
                        <span className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0 mt-1.5" />
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{notification.message}</p>
                    <p className="text-xs text-gray-500">{notification.time}</p>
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
