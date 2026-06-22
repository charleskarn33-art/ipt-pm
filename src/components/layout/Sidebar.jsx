import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Radio, Calendar, ClipboardList, Wrench,
  Users, BarChart2, Bell, Settings, ChevronLeft, ChevronRight,
  Zap, FileText, UserCog
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

const navItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/towers', icon: Radio, label: 'Tower Sites' },
  { path: '/pm-schedule', icon: Calendar, label: 'PM Schedule' },
  { path: '/checklists', icon: ClipboardList, label: 'PM Checklists' },
  { path: '/work-orders', icon: Wrench, label: 'Work Orders' },
  { path: '/technicians', icon: UserCog, label: 'Technicians' },
  { path: '/calendar', icon: Calendar, label: 'PM Calendar' },
  { path: '/reports', icon: BarChart2, label: 'Reports' },
  { path: '/notifications', icon: Bell, label: 'Notifications' },
  { path: '/settings', icon: Settings, label: 'Settings' },
];

export default function Sidebar() {
  const { sidebarOpen, setSidebarOpen, unreadCount } = useApp();

  return (
    <aside className={`fixed left-0 top-0 h-full bg-slate-900 transition-all duration-300 z-30 flex flex-col ${sidebarOpen ? 'w-64' : 'w-16'}`}>
      {/* Logo */}
      <div className="flex items-center h-16 px-4 border-b border-slate-700">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <Zap size={16} className="text-white" />
          </div>
          {sidebarOpen && (
            <div className="min-w-0">
              <p className="text-white font-bold text-sm leading-none">IPT</p>
              <p className="text-blue-400 text-xs">Preventative</p>
            </div>
          )}
        </div>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="ml-auto text-slate-400 hover:text-white transition-colors"
        >
          {sidebarOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 overflow-y-auto">
        {navItems.map(({ path, icon: Icon, label }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2.5 mx-2 rounded-lg transition-all duration-150 group relative ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`
            }
          >
            <Icon size={18} className="flex-shrink-0" />
            {sidebarOpen && <span className="text-sm font-medium truncate">{label}</span>}
            {label === 'Notifications' && unreadCount > 0 && (
              <span className={`${sidebarOpen ? 'ml-auto' : 'absolute top-1 right-1'} bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold`}>
                {unreadCount}
              </span>
            )}
            {!sidebarOpen && (
              <span className="absolute left-full ml-2 bg-slate-800 text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50">
                {label}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User */}
      <div className="p-4 border-t border-slate-700">
        <NavLink to="/settings" className="flex items-center gap-3 text-slate-400 hover:text-white">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
            CK
          </div>
          {sidebarOpen && (
            <div className="min-w-0">
              <p className="text-white text-xs font-medium truncate">Charles Karn</p>
              <p className="text-slate-500 text-xs">Super Admin</p>
            </div>
          )}
        </NavLink>
      </div>
    </aside>
  );
}
