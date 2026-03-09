import React from 'react';
import { Users, Calendar, Clock, TrendingUp } from 'lucide-react';

const StatCard = ({ title, value, change, icon: Icon }: any) => (
  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
    <div className="flex items-center justify-between mb-4">
      <div className="p-2 bg-slate-50 rounded-lg">
        <Icon className="w-6 h-6 text-[#ED1C24]" />
      </div>
      <span className={`text-sm font-medium ${change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
        {change}
      </span>
    </div>
    <h3 className="text-slate-500 text-sm font-medium">{title}</h3>
    <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
  </div>
);

export const AdminDashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
        <p className="text-slate-500">Welcome back, here's what's happening today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Appointments" value="24" change="+12%" icon={Calendar} />
        <StatCard title="Active Queue" value="8" change="+2" icon={Clock} />
        <StatCard title="New Clients" value="12" change="+5%" icon={Users} />
        <StatCard title="Revenue" value="$1,240" change="+18%" icon={TrendingUp} />
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h2 className="text-lg font-bold mb-4">Recent Bookings</h2>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-600">
                    JD
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">John Doe</p>
                    <p className="text-xs text-slate-500">Classic Fade • 2:30 PM</p>
                  </div>
                </div>
                <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded">Confirmed</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h2 className="text-lg font-bold mb-4">Live Queue</h2>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-md bg-[#ED1C24]/10 text-[#ED1C24] flex items-center justify-center font-bold">
                    {i}
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">Client Name</p>
                    <p className="text-xs text-slate-500">Wait: 15 mins</p>
                  </div>
                </div>
                <button className="text-sm font-medium text-[#ED1C24] hover:underline">Check-in</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};