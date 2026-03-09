import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, ListOrdered, Settings, LogOut, Scissors } from 'lucide-react';

const SidebarLink = ({ to, icon: Icon, label }: { to: string; icon: any; label: string }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link
      to={to}
      className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-sm font-medium ${
        isActive 
          ? 'bg-slate-200 text-[#ED1C24]' 
          : 'text-slate-800 hover:bg-slate-200'
      }`}
    >
      <Icon className="w-5 h-5" />
      <span>{label}</span>
    </Link>
  );
};

export const AdminLayout: React.FC = () => {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-100">
      <aside className="w-60 bg-slate-50 border-r border-slate-200 flex flex-col shrink-0">
        <div className="p-6">
          <span className="text-xl font-bold text-[#ED1C24] flex items-center gap-2">
            <Scissors className="w-6 h-6" />
            Crown Cuts
          </span>
        </div>
        
        <nav className="flex-1 px-4 space-y-6">
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-2 mb-2">Main</p>
            <SidebarLink to="/admin" icon={LayoutDashboard} label="Dashboard" />
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-2 mb-2">Management</p>
            <div className="space-y-1">
              <SidebarLink to="/admin/clients" icon={Users} label="Clients" />
              <SidebarLink to="/admin/queue" icon={ListOrdered} label="Queue" />
            </div>
          </div>

          <div className="mt-auto pb-6">
            <SidebarLink to="/admin/settings" icon={Settings} label="Settings" />
            <button className="w-full flex items-center gap-3 px-3 py-2 mt-1 rounded-md transition-colors text-sm font-medium text-slate-800 hover:bg-red-50 hover:text-red-600">
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        </nav>
      </aside>

      <main className="flex-1 overflow-y-auto p-8">
        <Outlet />
      </main>
    </div>
  );
};