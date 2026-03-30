import { User, Mail, Phone, MapPin, Briefcase, Calendar, Award, Edit } from 'lucide-react';
import { getCurrentUser } from '../../lib/auth';

export function ProfilePage() {
  const user = getCurrentUser();
  
  if (!user) return null;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
            <p className="text-gray-600 mt-1">View and manage your personal information</p>
          </div>
          {(user.role === 'admin' || user.role === 'hr') && (
            <button className="px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-2">
              <Edit className="w-4 h-4" />
              Edit Profile
            </button>
          )}
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
          <div className="h-1 bg-blue-600" />
          <div className="p-6">
            <div className="flex items-start gap-6">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-3xl font-semibold flex-shrink-0">
                {user.name.charAt(0)}
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900 mb-1">{user.name}</h2>
                <p className="text-gray-600 mb-3">{user.designation}</p>
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium bg-green-50 text-green-700">
                    Active
                  </span>
                  <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
                    {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                  </span>
                  <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium bg-purple-50 text-purple-700">
                    {user.department}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Info */}
        <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
          <div className="h-1 bg-green-600" />
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <User className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-600">Employee ID</p>
                  <p className="font-semibold text-gray-900">{user.employeeId}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-600">Email</p>
                  <p className="font-semibold text-gray-900 truncate">{user.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-600">Department</p>
                  <p className="font-semibold text-gray-900">{user.department}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-600">Designation</p>
                  <p className="font-semibold text-gray-900">{user.designation}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Personal Information */}
        <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
          <div className="h-1 bg-purple-600" />
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
              <div>
                <label className="text-sm font-medium text-gray-600">Full Name</label>
                <p className="mt-1 text-gray-900 font-medium">{user.name}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Email Address</label>
                <p className="mt-1 text-gray-900 font-medium">{user.email}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Phone Number</label>
                <p className="mt-1 text-gray-900 font-medium">9016674549</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Alternate Phone</label>
                <p className="mt-1 text-gray-900 font-medium">9016674549</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Location</label>
                <p className="mt-1 text-gray-900 font-medium">Ahmedabad, Gujarat</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Time Zone</label>
                <p className="mt-1 text-gray-900 font-medium">IST (UTC+5:30)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Employment Details */}
        <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
          <div className="h-1 bg-orange-600" />
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Employment Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
              <div>
                <label className="text-sm font-medium text-gray-600">Employee ID</label>
                <p className="mt-1 text-gray-900 font-medium">{user.employeeId}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Designation</label>
                <p className="mt-1 text-gray-900 font-medium">{user.designation}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Department</label>
                <p className="mt-1 text-gray-900 font-medium">{user.department}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Employment Type</label>
                <p className="mt-1 text-gray-900 font-medium">Permanent</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Date of Joining</label>
                <p className="mt-1 text-gray-900 font-medium">January 15, 2024</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Years of Experience</label>
                <p className="mt-1 text-gray-900 font-medium">5 years</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Reporting Manager</label>
                <p className="mt-1 text-gray-900 font-medium">Mithul Suthar</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Work Shift</label>
                <p className="mt-1 text-gray-900 font-medium">09:00 AM - 06:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
          <div className="h-1 bg-blue-600" />
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {['React', 'TypeScript', 'Node.js', 'Python', 'SQL', 'AWS', 'Docker', 'Git'].map((skill) => (
                <span key={skill} className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Documents */}
        <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
          <div className="h-1 bg-green-600" />
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Documents</h2>
            <div className="space-y-3">
              {[
                { name: 'Resume.pdf', size: '2.4 MB', uploaded: '2024-01-10' },
                { name: 'Offer Letter.pdf', size: '156 KB', uploaded: '2024-01-15' },
                { name: 'ID Proof.pdf', size: '890 KB', uploaded: '2024-01-15' },
              ].map((doc, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-lg border border-gray-100 hover:border-gray-200 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                      <Award className="w-5 h-5 text-red-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">{doc.name}</p>
                      <p className="text-xs text-gray-500">{doc.size} • Uploaded on {doc.uploaded}</p>
                    </div>
                  </div>
                  <button className="px-3 py-1.5 text-sm text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                    View
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
