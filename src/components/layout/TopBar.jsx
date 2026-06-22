import { useLocation, useNavigate } from 'react-router-dom';
import { Bell, Search, LogOut, Menu } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const pageTitles = {
  '/dashboard': 'Dashboard',
  '/towers': 'Tower Sites',
  '/pm-schedule': 'PM Schedule',
  '/checklists': 'PM Checklists',
  '/work-orders': 'Work Orders',
  '/technicians': 'Technicians',
  '/calendar': 'PM Calendar',
  '/reports': 'Reports & Analytics',
  '/notifications': 'Notifications',
  '/settings': 'Settings',
};

export default function TopBar() {
  const { currentUser, logout, unreadCount, setSidebarOpen, sidebarOpen } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const title = pageTitles[location.pathname] || 'IPT Preventative';

  return (
    <header className="h-16 bg-white border-b border-gray-100 flex items-center px-6 gap-4 sticky top-0 z-20">
      <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-gray-400 hover:text-gray-600 lg:hidden">
        <Menu size={20} />
      </button>
      <h1 className="text-gray-900 font-semibold text-lg">{title}</h1>
      <div className="ml-auto flex items-center gap-3">
        <div className="relative hidden md:block">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            className="pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-56 bg-gray-50"
          />
        </div>
        <button
          onClick={() => navigate('/notifications')}
          className="relative p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <Bell size={18} />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold leading-none">
              {unreadCount}
            </span>
          )}
        </button>
        <div className="flex items-center gap-2 pl-3 border-l border-gray-200">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
            {currentUser?.avatar || 'CK'}
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-gray-800 leading-none">{currentUser?.name}</p>
            <p className="text-xs text-gray-500">{currentUser?.role}</p>
          </div>
        </div>
        <button
          onClick={() => { logout(); navigate('/login'); }}
          className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
          title="Sign out"
        >
          <LogOut size={16} />
        </button>
      </div>
    </header>
  );
}
