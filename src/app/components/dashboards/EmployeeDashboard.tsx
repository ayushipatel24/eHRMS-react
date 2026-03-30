import React from 'react';
import { Layout, Database, Code2, Server, CheckCircle2 } from 'lucide-react';
import { Users, Briefcase } from 'lucide-react';
import { DollarSign, Clock, FileText, TrendingUp, Calendar as CalendarIcon } from 'lucide-react';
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
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const attendanceData = [
  { month: 'Jan', present: 22, absent: 1 },
  { month: 'Feb', present: 20, absent: 2 },
  { month: 'Mar', present: 23, absent: 0 },
  { month: 'Apr', present: 21, absent: 2 },
  { month: 'May', present: 22, absent: 1 },
  { month: 'Jun', present: 23, absent: 0 },
];

const leaveData = [
  { name: 'Optional Leave', value: 5, color: '#EF4444' },
  { name: 'Privilege Leave', value: 3, color: '#F59E0B' },
  
];

const workHoursData = [
  { day: 'Mon', hours: 9.2 },
  { day: 'Tue', hours: 8.5 },
  { day: 'Wed', hours: 9.0 },
  { day: 'Thu', hours: 8.8 },
  { day: 'Fri', hours: 9.3 },
];

export function EmployeeDashboard() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's your overview.</p>
        </div>




        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
  {[
    { label: "Attendance Rate", value: "92.7%", change: "+5.2%", type: "positive", icon: CalendarIcon, color: "blue", from: "#3B82F6", to: "#1D4ED8" },
    { label: "Working Hours", value: "176h", change: "+8h", type: "positive", icon: Clock, color: "green", from: "#10B981", to: "#059669"},
    { label: "Leave Balance", value: "12 days", change: "-2 days", type: "negative", icon: FileText, color: "orange", from: "#F59E0B", to: "#D97706" },
    { label: "Performance", value: "4.5/5", change: "+0.3", type: "positive", icon: TrendingUp, color: "purple", from: "#8B5CF6", to: "#7C3AED" },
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full">
  {/* Team Details - Grid Layout */}
  <div className="lg:col-span-4 bg-white rounded-lg border border-gray-100 overflow-hidden shadow-sm">
    
    <div className="p-5">
      
      <div className="flex flex-col gap-4"></div>
      <h2 className="text-base font-semibold text-gray-900 mb-4 flex items-center gap-2">
        <Users size={18} className="text-green-600" /> 
        <span>Team</span>
      </h2>
      {/* Sub-grid for horizontal & vertical distribution */}
      <div className="grid grid-cols-2 gap-4">
        {[
          { name: "Jane Smith", role: "Lead", initial: "JS", color: "bg-blue-100 text-blue-600" },
          { name: "Alex Rivera", role: "Design", initial: "AR", color: "bg-purple-100 text-purple-600" },
          { name: "Priya Sharma", role: "Backend", initial: "PS", color: "bg-orange-100 text-orange-600" },
          { name: "S. Rahaman", role: "DevOps", initial: "SR", color: "bg-green-100 text-green-600" },
        ].map((member, index) => (
          <div key={index} className="flex items-center gap-3 p-2 rounded-md hover:bg-gray-50 transition-colors">
            <div className={`w-10 h-10 rounded-full ${member.color} flex items-center justify-center text-xs font-bold shrink-0`}>
              {member.initial}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{member.name}</p>
              <p className="text-[11px] text-gray-500 uppercase tracking-wider">{member.role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>

  <div className="lg:col-span-8 bg-white rounded-lg border border-gray-100 overflow-hidden shadow-sm">
    
    <div className="p-5">
      <h2 className="text-base font-semibold text-gray-900 mb-4 flex items-center gap-2">
        <Briefcase size={18} className="text-blue-600" />
        <span>Ongoing Projects</span>
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {[
        { 
          title: "eHRMS", 
          progress: 85, 
          tasks: [
            { label: "UI", done: true, dev: "Ayushi" },
            { label: "DB", done: true, dev: "Rahul" },
            { label: "FE", done: true, dev: "Ayushi" },
            { label: "BE", done: true, dev: "Smit" },
            { label: "QA", done: false, dev: "Priya" }
          ] 
        },
        { 
          title: "Admin UI", 
          progress: 40, 
          tasks: [
            { label: "UI", done: true, dev: "Ayushi" },
            { label: "DB", done: true, dev: "Rahul" },
            { label: "FE", done: false, dev: "Ayushi" },
            { label: "BE", done: false, dev: "Smit" },
            { label: "QA", done: false, dev: "Priya" }
          ] 
        },
      ].map((project, index) => (
        <div key={index} className="p-3 border border-gray-100 rounded-xl bg-gray-50/50 hover:bg-white hover:shadow-md transition-all">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-sm font-bold text-gray-800">{project.title}</h3>
            <span className="text-xs font-bold text-blue-600">{project.progress}%</span>
          </div>
          
          {/* Main Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-1.5 mb-4">
            <div 
              className="bg-blue-600 h-1.5 rounded-full transition-all duration-700" 
              style={{ width: `${project.progress}%` }}
            />
          </div>

          {/* Icons Section with Hover Effect */}
          <div className="flex justify-between items-center pt-2 border-t border-gray-100">
            {project.tasks.map((task, tIdx) => (
              <div key={tIdx} className="relative group flex flex-col items-center gap-1">
                
                {/* Hover Tooltip - Developer Name */}
                <div className="absolute bottom-full mb-2 hidden group-hover:block z-10">
                  <div className="bg-gray-900 text-white text-[10px] px-2 py-1 rounded shadow-xl whitespace-nowrap">
                    {task.dev}
                  </div>
                  <div className="w-2 h-2 bg-gray-900 rotate-45 mx-auto -mt-1"></div>
                </div>

                {/* Icon Circle */}
                <div className={`p-1 rounded-md text-[10px] font-bold ${
                  task.done ? 'bg-green-100 text-green-600' : 'bg-gray-200 text-gray-400'
                }`}>
                  {/* Small text labels instead of icons if you haven't imported Lucide yet */}
                  {task.label}
                </div>
                <span className={`text-[7px] font-bold ${task.done ? 'text-green-600' : 'text-gray-400'}`}>
                  {task.done ? 'DONE' : 'PEND'}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
</div>

  
</div>

        {/* Charts Row - Reduced Height */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Monthly Attendance Trend */}
          <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
            <div className="h-1 bg-[#10B981]" />
            <div className="p-5">
              <h2 className="text-base font-semibold text-gray-900 mb-3">Monthly Attendance Trend</h2>
              <p className="text-xs text-gray-600 mb-4">Last 6 months performance</p>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={attendanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="month" tick={{ fill: '#6B7280', fontSize: 11 }} />
                  <YAxis tick={{ fill: '#6B7280', fontSize: 11 }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#FFF', border: '1px solid #E5E7EB', borderRadius: '8px', fontSize: '12px' }}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px' }} />
                  <Bar dataKey="present" fill="#10B981" radius={[6, 6, 0, 0]} name="Present" />
                  <Bar dataKey="absent" fill="#EF4444" radius={[6, 6, 0, 0]} name="Absent" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Leave Distribution */}
          <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
            <div className="h-1 bg-orange-600" />
            <div className="p-5">
              <h2 className="text-base font-semibold text-gray-900 mb-3">Leave Distribution</h2>
              <p className="text-xs text-gray-600 mb-4">Breakdown by leave type</p>
              <div className="flex items-center justify-between">
                <ResponsiveContainer width="50%" height={200}>
                  <PieChart>
                    <Pie
                      data={leaveData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {leaveData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-2">
                  {leaveData.map((item) => (
                    <div key={item.name} className="flex items-center gap-2">
                      <div 
                        className="w-2.5 h-2.5 rounded-full" 
                        style={{ backgroundColor: item.color }}
                      />
                      <div>
                        <p className="text-xs font-medium text-gray-900">{item.name}</p>
                        <p className="text-xs text-gray-500">{item.value} days</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Weekly Working Hours - Reduced Height */}
        <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
          <div className="h-1 bg-[#10B981]" />
          <div className="p-5">
            <h2 className="text-base font-semibold text-gray-900 mb-3">This Week Working Hours</h2>
            <p className="text-xs text-gray-600 mb-4">Daily breakdown</p>
            <ResponsiveContainer width="100%" height={150}>
              <LineChart data={workHoursData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="day" tick={{ fill: '#6B7280', fontSize: 11 }} />
                <YAxis tick={{ fill: '#6B7280', fontSize: 11 }} domain={[0, 10]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#FFF', border: '1px solid #E5E7EB', borderRadius: '8px', fontSize: '12px' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="hours" 
                  stroke="#10B981" 
                  strokeWidth={2.5}
                  dot={{ fill: '#10B981', r: 4 }}
                  name="Hours Worked"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activity - Compact */}
        {/* <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
          <div className="h-1 bg-purple-600" />
          <div className="p-5">
            <h2 className="text-base font-semibold text-gray-900 mb-4">Recent Activity</h2>
            <div className="space-y-3">
              {[
                { action: 'Clocked in', time: 'Today at 9:15 AM', icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50' },
                { action: 'Leave request approved', time: 'Yesterday at 2:30 PM', icon: FileText, color: 'text-blue-600', bg: 'bg-blue-50' },
                { action: 'Attendance updated', time: '2 days ago', icon: CalendarIcon, color: 'text-orange-600', bg: 'bg-orange-50' },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors">
                  <div className={`w-9 h-9 rounded-full ${item.bg} flex items-center justify-center`}>
                    <item.icon className={`w-4 h-4 ${item.color}`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{item.action}</p>
                    <p className="text-xs text-gray-500">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div> */}
      </div>
    </div>
  );
}