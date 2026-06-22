import { Bell, CheckCheck, AlertTriangle, Clock, CheckCircle, Wrench, Info, Zap } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const TYPE_CONFIG = {
  overdue: { icon: AlertTriangle, bg: 'bg-red-50', border: 'border-red-200', icon_color: 'text-red-500' },
  sla: { icon: Zap, bg: 'bg-red-50', border: 'border-red-200', icon_color: 'text-red-500' },
  assignment: { icon: Wrench, bg: 'bg-blue-50', border: 'border-blue-200', icon_color: 'text-blue-500' },
  upcoming: { icon: Clock, bg: 'bg-yellow-50', border: 'border-yellow-200', icon_color: 'text-yellow-600' },
  completed: { icon: CheckCircle, bg: 'bg-green-50', border: 'border-green-200', icon_color: 'text-green-600' },
  system: { icon: Info, bg: 'bg-gray-50', border: 'border-gray-200', icon_color: 'text-gray-500' },
};

export default function NotificationsPage() {
  const { notifList, markNotifRead, markAllRead, unreadCount } = useApp();

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}</p>
        </div>
        {unreadCount > 0 && (
          <button onClick={markAllRead} className="btn-secondary flex items-center gap-2 text-xs">
            <CheckCheck size={14} /> Mark all as read
          </button>
        )}
      </div>

      {notifList.length === 0 ? (
        <div className="card p-12 text-center">
          <Bell size={40} className="text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">No notifications</p>
        </div>
      ) : (
        <div className="space-y-2">
          {notifList.map(n => {
            const cfg = TYPE_CONFIG[n.type] || TYPE_CONFIG.system;
            const Icon = cfg.icon;
            return (
              <div
                key={n.id}
                onClick={() => markNotifRead(n.id)}
                className={`card p-4 flex items-start gap-4 cursor-pointer hover:shadow-md transition-all border ${cfg.border} ${n.read ? 'opacity-70' : cfg.bg}`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${n.read ? 'bg-gray-100' : cfg.bg}`}>
                  <Icon size={18} className={n.read ? 'text-gray-400' : cfg.icon_color} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className={`text-sm font-semibold ${n.read ? 'text-gray-600' : 'text-gray-900'}`}>{n.title}</p>
                    {!n.read && <span className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 mt-1.5" />}
                  </div>
                  <p className="text-sm text-gray-600 mt-0.5">{n.message}</p>
                  <p className="text-xs text-gray-400 mt-1">{n.time}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
