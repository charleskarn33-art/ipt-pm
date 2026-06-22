import { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import { pmSchedules } from '../../data/mockData';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const PM_TYPE_COLORS = {
  Daily: 'bg-green-100 text-green-700 border-l-2 border-green-500',
  Weekly: 'bg-blue-100 text-blue-700 border-l-2 border-blue-500',
  Monthly: 'bg-purple-100 text-purple-700 border-l-2 border-purple-500',
};

export default function CalendarPage() {
  const today = new Date(2026, 5, 22);
  const [viewDate, setViewDate] = useState(today);
  const [view, setView] = useState('month');

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const prevMonth = () => setViewDate(d => new Date(d.getFullYear(), d.getMonth() - 1, 1));
  const nextMonth = () => setViewDate(d => new Date(d.getFullYear(), d.getMonth() + 1, 1));

  const getPMForDay = (day) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return pmSchedules.filter(pm => pm.nextDue === dateStr);
  };

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const weeksUpcoming = pmSchedules.filter(pm => {
    const d = new Date(pm.nextDue);
    const diff = (d - today) / (1000 * 60 * 60 * 24);
    return diff >= 0 && diff <= 7;
  }).sort((a, b) => new Date(a.nextDue) - new Date(b.nextDue));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="card p-5 col-span-2">
          {/* Controls */}
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <button onClick={prevMonth} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                <ChevronLeft size={18} className="text-gray-600" />
              </button>
              <h3 className="text-lg font-bold text-gray-900">{MONTHS[month]} {year}</h3>
              <button onClick={nextMonth} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                <ChevronRight size={18} className="text-gray-600" />
              </button>
            </div>
            <button onClick={() => setViewDate(today)} className="btn-secondary text-xs">Today</button>
          </div>

          {/* Days header */}
          <div className="grid grid-cols-7 mb-2">
            {DAYS.map(d => (
              <div key={d} className="text-center text-xs font-semibold text-gray-500 py-2">{d}</div>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-7 gap-0.5">
            {cells.map((day, i) => {
              if (!day) return <div key={`empty-${i}`} className="h-20" />;
              const isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
              const pms = getPMForDay(day);
              return (
                <div
                  key={day}
                  className={`h-20 p-1.5 rounded-lg border transition-colors ${isToday ? 'bg-blue-50 border-blue-200' : 'border-transparent hover:bg-gray-50'}`}
                >
                  <p className={`text-xs font-semibold w-6 h-6 flex items-center justify-center rounded-full mb-1 ${isToday ? 'bg-blue-600 text-white' : 'text-gray-700'}`}>
                    {day}
                  </p>
                  <div className="space-y-0.5 overflow-hidden">
                    {pms.slice(0, 2).map((pm, idx) => (
                      <div key={idx} className={`text-xs px-1.5 py-0.5 rounded truncate ${PM_TYPE_COLORS[pm.type]}`} title={pm.towerName}>
                        {pm.towerName.split(' ')[0]}
                      </div>
                    ))}
                    {pms.length > 2 && <p className="text-xs text-gray-400 pl-1">+{pms.length - 2} more</p>}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Legend */}
          <div className="flex gap-4 mt-4 pt-4 border-t border-gray-100">
            {Object.entries(PM_TYPE_COLORS).map(([type, cls]) => (
              <div key={type} className="flex items-center gap-1.5">
                <div className={`w-8 h-3 rounded ${cls}`} />
                <span className="text-xs text-gray-500">{type} PM</span>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming this week */}
        <div className="card p-5">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Calendar size={16} className="text-blue-600" /> Next 7 Days
          </h3>
          {weeksUpcoming.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-8">No PM scheduled</p>
          ) : (
            <div className="space-y-3">
              {weeksUpcoming.map(pm => (
                <div key={pm.id} className={`p-3 rounded-xl ${PM_TYPE_COLORS[pm.type]}`}>
                  <p className="text-xs font-bold">{pm.nextDue}</p>
                  <p className="text-sm font-semibold mt-0.5">{pm.towerName}</p>
                  <p className="text-xs mt-0.5 opacity-75">{pm.type} · {pm.checklist}</p>
                  <p className="text-xs mt-0.5 opacity-60">{pm.technician || 'Unassigned'}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
