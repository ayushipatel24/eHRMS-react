import { Users, Mail, Phone, Calendar, MapPin, TrendingUp } from 'lucide-react';

const teamMembers = [
  {
    id: 'EMP001',
    name: 'Ayushi Patel',
    designation: 'Senior Developer',
    email: 'alice.j@company.com',
    phone: '+1 555-0101',
    status: 'present',
    todayHours: '8h 15m',
    attendance: 95,
    location: 'Office'
  },
  {
    id: 'EMP002',
    name: 'Smit Chauhan',
    designation: 'Developer',
    email: 'bob.w@company.com',
    phone: '+1 555-0102',
    status: 'present',
    todayHours: '7h 45m',
    attendance: 92,
    location: 'WFH'
  },
  {
    id: 'EMP003',
    name: 'Dharati Patel',
    designation: 'QA Engineer',
    email: 'charlie.b@company.com',
    phone: '+1 555-0103',
    status: 'on-leave',
    todayHours: '-',
    attendance: 88,
    location: '-'
  },
  {
    id: 'EMP004',
    name: 'Kavy Patel',
    designation: 'UI/UX Designer',
    email: 'diana.p@company.com',
    phone: '+1 555-0104',
    status: 'present',
    todayHours: '8h 30m',
    attendance: 98,
    location: 'Office'
  },
];

export function TeamPage() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Team</h1>
          <p className="text-gray-600 mt-1">Manage and monitor your team members</p>
        </div>

        {/* Team Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Members', value: '12', icon: Users, color: 'blue' },
            { label: 'Present Today', value: '10', icon: Calendar, color: 'green' },
            { label: 'On Leave', value: '2', icon: MapPin, color: 'orange' },
            { label: 'Avg Attendance', value: '93%', icon: TrendingUp, color: 'purple' },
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

        {/* Today's Presence */}
        <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
          <div className="h-1 bg-green-600" />
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Today's Presence</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-green-50 border border-green-100">
                <p className="text-sm text-gray-600 mb-2">In Office</p>
                <p className="text-3xl font-bold text-gray-900 mb-2">8</p>
                <div className="flex -space-x-2">
                  {['AJ', 'DP', 'EH', 'FG', 'GH', 'IJ', 'KL', 'MN'].map((initials, idx) => (
                    <div key={idx} className="w-8 h-8 rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center text-white text-xs font-semibold border-2 border-white">
                      {initials}
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-4 rounded-lg bg-purple-50 border border-purple-100">
                <p className="text-sm text-gray-600 mb-2">Work From Home</p>
                <p className="text-3xl font-bold text-gray-900 mb-2">2</p>
                <div className="flex -space-x-2">
                  {['BW', 'OP'].map((initials, idx) => (
                    <div key={idx} className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-white text-xs font-semibold border-2 border-white">
                      {initials}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Team Members List */}
        <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
          <div className="h-1 bg-blue-600" />
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Team Members</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {teamMembers.map((member) => (
                <div key={member.id} className="p-5 rounded-lg border border-gray-100 hover:border-gray-200 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-semibold flex-shrink-0">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div>
                          <h3 className="font-semibold text-gray-900">{member.name}</h3>
                          <p className="text-sm text-gray-600">{member.designation}</p>
                          <p className="text-xs text-gray-500 mt-1">{member.id}</p>
                        </div>
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                          member.status === 'present' ? 'bg-green-50 text-green-700' :
                          member.status === 'on-leave' ? 'bg-orange-50 text-orange-700' :
                          'bg-red-50 text-red-700'
                        }`}>
                          {member.status === 'present' ? 'Present' : 'On Leave'}
                        </span>
                      </div>
                      
                      <div className="space-y-2 mt-3">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Mail className="w-4 h-4" />
                          <span className="truncate">{member.email}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Phone className="w-4 h-4" />
                          <span>{member.phone}</span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-gray-100">
                          <div>
                            <p className="text-xs text-gray-500">Today's Hours</p>
                            <p className="text-sm font-semibold text-gray-900">{member.todayHours}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Attendance</p>
                            <p className="text-sm font-semibold text-gray-900">{member.attendance}%</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-sm mt-2">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          <span className={`text-sm font-medium ${
                            member.location === 'Office' ? 'text-blue-600' :
                            member.location === 'WFH' ? 'text-purple-600' :
                            'text-gray-500'
                          }`}>
                            {member.location}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Team Performance */}
        <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
          <div className="h-1 bg-purple-600" />
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Team Performance</h2>
            <div className="space-y-3">
              {[
                { metric: 'Average Attendance', value: 93, target: 95, color: 'blue' },
                // { metric: 'Leave Utilization', value: 68, target: 70, color: 'green' },
                { metric: 'On-Time Arrival', value: 88, target: 90, color: 'purple' },
                { metric: 'Task Completion', value: 95, target: 95, color: 'orange' },
              ].map((item, idx) => (
                <div key={idx} className="p-4 rounded-lg border border-gray-100">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-900">{item.metric}</span>
                    <span className="text-sm font-semibold text-gray-900">{item.value}%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full bg-${item.color}-600 rounded-full transition-all`}
                        style={{ width: `${item.value}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-500">Target: {item.target}%</span>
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
