import React from 'react';
import { 
  BarChart2, Users, LayoutTemplate, Layers, AlertTriangle, Hexagon
} from 'lucide-react';

type ModuleType = 'insights' | 'crm' | 'planner' | 'syllabus' | 'errors';

interface SidebarProps {
  activeModule: ModuleType;
  setActiveModule: (m: ModuleType) => void;
}

export function Sidebar({ activeModule, setActiveModule }: SidebarProps) {
  const navItems: { id: ModuleType; label: string; icon: React.ReactNode }[] = [
    { id: 'insights', label: 'Insights & Core Analytics', icon: <BarChart2 className="w-5 h-5" /> },
    { id: 'crm', label: 'User Management (CRM)', icon: <Users className="w-5 h-5" /> },
    { id: 'planner', label: 'Exam Planner & Gateways', icon: <LayoutTemplate className="w-5 h-5" /> },
    { id: 'syllabus', label: 'Global Syllabus Architect', icon: <Layers className="w-5 h-5" /> },
    { id: 'errors', label: 'Error Dispatch Center', icon: <AlertTriangle className="w-5 h-5" /> },
  ];

  return (
    <div className="w-72 bg-slate-900 text-slate-300 flex flex-col h-full border-r border-slate-800">
      <div className="p-6 flex items-center space-x-3 mb-4">
        <div className="p-2 bg-indigo-500/20 text-indigo-400 rounded-lg">
          <Hexagon className="w-6 h-6" />
        </div>
        <span className="text-xl font-bold text-white tracking-tight">Admin Portal</span>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 px-3">
          Command Modules
        </div>
        {navItems.map((item) => {
          const isActive = activeModule === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveModule(item.id)}
              className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive 
                  ? 'bg-indigo-500/10 text-indigo-400' 
                  : 'hover:bg-slate-800/50 hover:text-slate-100'
              }`}
            >
              <span className={isActive ? 'text-indigo-400' : 'text-slate-400'}>
                {item.icon}
              </span>
              <span>{item.label}</span>
              {item.id === 'errors' && (
                <span className="ml-auto bg-rose-500/10 text-rose-400 py-0.5 px-2 rounded-full text-[10px] font-bold">
                  2
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center space-x-3 px-3 py-2">
          <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-sm font-bold text-white">
            AD
          </div>
          <div className="text-sm">
            <p className="text-slate-200 font-medium">Admin User</p>
            <p className="text-slate-500 text-xs">System Operator</p>
          </div>
        </div>
      </div>
    </div>
  );
}
