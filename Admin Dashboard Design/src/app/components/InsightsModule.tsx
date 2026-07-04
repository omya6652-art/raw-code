import React from 'react';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend,
  AreaChart, Area, XAxis, YAxis, CartesianGrid 
} from 'recharts';
import { Users, Activity, Database, HardDrive } from 'lucide-react';

const STORAGE_DATA = [
  { name: 'Physics Diagrams', value: 45 },
  { name: 'Chemistry Structs', value: 30 },
  { name: 'Math Equations', value: 15 },
  { name: 'Other Assets', value: 10 },
];
const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#94a3b8'];

const ACTIVITY_DATA = [
  { name: 'Mon', attempts: 1200 },
  { name: 'Tue', attempts: 1900 },
  { name: 'Wed', attempts: 1500 },
  { name: 'Thu', attempts: 2100 },
  { name: 'Fri', attempts: 2400 },
  { name: 'Sat', attempts: 3200 },
  { name: 'Sun', attempts: 2800 },
];

export function InsightsModule() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h2 className="text-2xl font-semibold text-slate-800">Insights & Core Analytics</h2>
        <p className="text-slate-500 text-sm mt-1">High-level metrics and system health monitoring.</p>
      </div>

      {/* High-Density Counters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-slate-500 text-sm font-medium">Total Enrolled Students</p>
            <p className="text-2xl font-bold text-slate-800">24,592</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <p className="text-slate-500 text-sm font-medium">Active Test Sessions</p>
            <p className="text-2xl font-bold text-slate-800">1,204</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-purple-50 text-purple-600 rounded-lg">
            <Database className="w-6 h-6" />
          </div>
          <div>
            <p className="text-slate-500 text-sm font-medium">Global Questions Count</p>
            <p className="text-2xl font-bold text-slate-800">89,430</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity Metric Logs */}
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm lg:col-span-2">
          <h3 className="text-lg font-medium text-slate-800 mb-4">Activity Metric Logs</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ACTIVITY_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorAttempts" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <RechartsTooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="attempts" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorAttempts)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Donut Chart Storage Monitor */}
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex flex-col">
          <div className="flex items-center space-x-2 mb-2">
            <HardDrive className="w-5 h-5 text-slate-400" />
            <h3 className="text-lg font-medium text-slate-800">Storage Monitor</h3>
          </div>
          <p className="text-sm text-slate-500 mb-4">Bucket boundaries & consumption</p>
          <div className="flex-1 min-h-[200px] w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={STORAGE_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {STORAGE_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip />
                <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px' }}/>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none mb-8">
              <div className="text-center">
                <span className="block text-2xl font-bold text-slate-700">82%</span>
                <span className="block text-xs text-slate-400">Used</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
