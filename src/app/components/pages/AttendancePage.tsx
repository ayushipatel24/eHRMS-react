import {
  Clock,
  Home,
  MapPin,
  Calendar,
  Edit2,
  Trash2,
  AlertCircle,
} from "lucide-react";
import { useState } from "react";

const attendanceRecords = [
  {
    id: 1,
    date: "2026-03-07",
    day: "Saturday",
    inTime: "09:15 AM",
    outTime: "06:30 PM",
    hours: "9h 15m",
    location: "Office",
    status: "complete",
  },
  {
    id: 2,
    date: "2026-03-06",
    day: "Friday",
    inTime: "09:00 AM",
    outTime: "06:00 PM",
    hours: "9h 00m",
    location: "Office",
    status: "complete",
  },
  {
    id: 3,
    date: "2026-03-05",
    day: "Thursday",
    inTime: "09:30 AM",
    outTime: "07:00 PM",
    hours: "9h 30m",
    location: "WFH",
    status: "complete",
  },
  {
    id: 4,
    date: "2026-03-04",
    day: "Wednesday",
    inTime: "09:10 AM",
    outTime: "06:15 PM",
    hours: "9h 05m",
    location: "Office",
    status: "complete",
  },
  {
    id: 5,
    date: "2026-03-03",
    day: "Tuesday",
    inTime: "08:45 AM",
    outTime: null,
    hours: "-",
    location: "Office",
    status: "incomplete",
  },
];

export function AttendancePage() {
  const [showRecordModal, setShowRecordModal] = useState(false);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Attendance</h1>
            <p className="text-gray-600 mt-1">
              Track and manage your attendance records
            </p>
          </div>
          <button
            onClick={() => setShowRecordModal(true)}
            className="px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            Record Attendance
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">
  
  {/* LEFT: Quick Actions Section */}
  <div className="lg:col-span-2 bg-white rounded-lg border border-gray-100 border-l-3 border-l-blue-600 shadow-sm overflow-hidden">
    <div className="p-4">
      <h2 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Quick Actions</h2>
      <div className="flex flex-wrap items-center gap-3">
        {/* Clock In */}
        <button className="flex items-center gap-3 p-2.5 rounded-lg border border-gray-200 hover:bg-gray-50 transition-all min-w-[170px]">
          <div className="w-9 h-9 rounded-full bg-green-100 flex items-center justify-center shrink-0">
            <Clock className="w-4 h-4 text-green-600" />
          </div>
          <div className="text-left">
            <p className="font-bold text-gray-900 text-sm leading-tight">Clock In</p>
            <p className="text-[10px] text-gray-500">Mark arrival</p>
          </div>
        </button>

        {/* Clock Out */}
        <button className="flex items-center gap-3 p-2.5 rounded-lg border border-gray-200 hover:bg-gray-50 transition-all min-w-[170px]">
          <div className="w-9 h-9 rounded-full bg-red-100 flex items-center justify-center shrink-0">
            <Clock className="w-4 h-4 text-red-600" />
          </div>
          <div className="text-left">
            <p className="font-bold text-gray-900 text-sm leading-tight">Clock Out</p>
            <p className="text-[10px] text-gray-500">Mark departure</p>
          </div>
        </button>

        {/* WFH */}
        <button className="flex items-center justify-between gap-3 px-4 py-2 rounded-lg border border-orange-400 text-orange-600 hover:bg-orange-50 transition-all h-[54px] min-w-[100px]">
          <span className="font-bold text-sm">WFH</span>
          <Home className="w-4 h-4" />
        </button>
      </div>
    </div>
  </div>

  {/* RIGHT: Compact Monthly Stats */}
  <div className="bg-white rounded-lg border border-gray-100 shadow-sm border-l-3 border-l-green-600 overflow-hidden h-[122px]">
    <div className="p-4 flex flex-col justify-between h-full">
      <div className="flex justify-between items-center">
        <h2 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Monthly Stats</h2>
        <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">92.7%</span>
      </div>

      <div className="flex items-center gap-4">
        {/* Compact Ring */}
        <div className="relative w-14 h-14 shrink-0">
          <svg className="w-full h-full" viewBox="0 0 36 36">
            <circle cx="18" cy="18" r="16" fill="none" className="stroke-gray-100" strokeWidth="4" />
            <circle
              cx="18" cy="18" r="16" fill="none"
              className="stroke-green-500"
              strokeWidth="4"
              strokeDasharray="92.7, 100"
              strokeLinecap="round"
              transform="rotate(-90 18 18)"
            />
            <circle
              cx="18" cy="18" r="16" fill="none"
              className="stroke-orange-500"
              strokeWidth="4"
              strokeDasharray="7.3, 100"
              strokeDashoffset="-92.7"
              strokeLinecap="round"
              transform="rotate(-90 18 18)"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-[10px] font-bold text-gray-700">22/23</span>
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex items-baseline gap-2">
            <span className="text-xs font-bold text-gray-800">22</span>
            <span className="text-[9px] text-gray-400 uppercase font-bold">Present</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-xs font-bold text-orange-600">01</span>
            <span className="text-[9px] text-gray-400 uppercase font-bold">Absent</span>
          </div>
        </div>
      </div>
    </div>
  </div>

</div>

<div className="grid grid-cols-1 md:grid-cols-4 gap-4">
  {[
    { label: "First In", value: "09:15 AM", icon: Clock, color: "blue" },
    { label: "Last Out", value: "06:30 PM", icon: Clock, color: "green" },
    { label: "Total Hours", value: "9h 15m", icon: Calendar, color: "purple" },
    { label: "Location", value: "Office", icon: MapPin, color: "orange" },
  ].map((item) => (
    <div
      key={item.label}
      className="bg-white rounded-lg border border-gray-100 overflow-hidden shadow-sm"
    >
      {/* <div className={`h-1 bg-${item.color}-600`} /> */}
      <div className="p-4 flex flex-col items-center justify-center">
        {/* Icon and Label side-by-side */}
        <div className="flex items-center gap-2 mb-1">
          <item.icon className={`w-4 h-4 text-${item.color}-600`} />
          <p className="text-xs font-medium text-gray-500 uppercase tracking-tight">
            {item.label}
          </p>
        </div>
        
        {/* Value below */}
        <p className="text-l font-bold text-gray-900">
          {item.value}
        </p>
      </div>
    </div>
  ))}
</div>

                {/* Attendance Records */}
        <div className="bg-white rounded-lg border border-gray-100 overflow-hidden border-l-3 border-l-blue-600">
             
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Attendance Records
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  Your recent attendance history
                </p>
              </div>
              <select className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>This Week</option>
                <option>This Month</option>
                <option>Last Month</option>
              </select>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">
                      Date
                    </th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">
                      Day
                    </th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">
                      In Time
                    </th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">
                      Out Time
                    </th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">
                      Hours
                    </th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">
                      Location
                    </th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">
                      Status
                    </th>
                    <th className="text-right py-3 px-4 text-xs font-semibold text-gray-600 uppercase">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {attendanceRecords.map((record) => (
                    <tr
                      key={record.id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="py-3 px-4 text-sm text-gray-900">
                        {record.date}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">
                        {record.day}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-900">
                        {record.inTime}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-900">
                        {record.outTime || "-"}
                      </td>
                      <td className="py-3 px-4 text-sm font-medium text-gray-900">
                        {record.hours}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                            record.location === "Office"
                              ? "bg-blue-50 text-blue-700"
                              : "bg-purple-50 text-purple-700"
                          }`}
                        >
                          {record.location}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                            record.status === "complete"
                              ? "bg-green-50 text-green-700"
                              : "bg-orange-50 text-orange-700"
                          }`}
                        >
                          {record.status === "complete"
                            ? "Complete"
                            : "Incomplete"}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center justify-end gap-2">
                         
                          <button className="p-1.5 text-red-600 hover:bg-red-50 rounded transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
