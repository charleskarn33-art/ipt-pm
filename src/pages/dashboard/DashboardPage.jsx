import {
  Radio, CheckCircle, Clock, Wrench, AlertTriangle, XCircle, Users, TrendingUp
} from 'lucide-react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, BarChart, Bar, AreaChart, Area
} from 'recharts';
import KpiCard from '../../components/ui/KpiCard';
import StatusBadge from '../../components/ui/StatusBadge';
import { pmComplianceTrend, siteStatusData, woStatusData, workOrders, pmSchedules, notifications } from '../../data/mockData';
import { useApp } from '../../context/AppContext';

const COLORS = ['#22c55e', '#f59e0b', '#ef4444'];

function ComplianceTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3 text-sm">
      <p className="font-semibold text-gray-800 mb-1">{label}</p>
      {payload.map(p => (
        <p key={p.name} style={{ color: p.color }}>{p.name}: {p.value}{p.name === 'compliance' ? '%' : ''}</p>
      ))}
    </div>
  );
}

export default function DashboardPage() {
  const { towerList } = useApp();
  const overdue = pmSchedules.filter(p => p.status === 'Overdue').length;
  const dueToday = pmSchedules.filter(p => p.status === 'Due Today').length;

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KpiCard title="Total Towers" value={towerList.length} subtitle="Managed sites" icon={Radio} color="blue" trend={{ value: '2', label: 'new this month', positive: true }} />
        <KpiCard title="PM Compliance" value="94%" subtitle="This month" icon={CheckCircle} color="green" trend={{ value: '3%', label: 'vs last month', positive: true }} />
        <KpiCard title="Upcoming PM" value={dueToday + 3} subtitle="Next 7 days" icon={Clock} color="indigo" />
        <KpiCard title="Open Work Orders" value={workOrders.filter(w => w.status !== 'Completed').length} subtitle="Requires attention" icon={Wrench} color="purple" />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KpiCard title="Completed PM" value={178} subtitle="This month" icon={CheckCircle} color="teal" />
        <KpiCard title="Overdue PM" value={overdue} subtitle="Needs immediate action" icon={AlertTriangle} color="red" />
        <KpiCard title="Active Technicians" value={3} subtitle="Currently online" icon={Users} color="orange" />
        <KpiCard title="SLA Achievement" value="97.2%" subtitle="Monthly SLA target" icon={TrendingUp} color="green" />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* PM Compliance Trend */}
        <div className="card p-5 col-span-2">
          <h3 className="font-semibold text-gray-800 mb-4">PM Compliance Trend</h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={pmComplianceTrend}>
              <defs>
                <linearGradient id="compGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="compGrad2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[70, 100]} />
              <Tooltip content={<ComplianceTooltip />} />
              <Area type="monotone" dataKey="compliance" name="compliance" stroke="#3b82f6" strokeWidth={2.5} fill="url(#compGrad)" dot={{ fill: '#3b82f6', r: 3 }} />
              <Area type="monotone" dataKey="completed" name="completed" stroke="#8b5cf6" strokeWidth={2} fill="url(#compGrad2)" dot={{ fill: '#8b5cf6', r: 3 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Site Status Donut */}
        <div className="card p-5">
          <h3 className="font-semibold text-gray-800 mb-4">Site Status Overview</h3>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={siteStatusData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
                {siteStatusData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend iconType="circle" iconSize={8} formatter={v => <span className="text-xs text-gray-600">{v}</span>} />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-3 gap-2 mt-2">
            {siteStatusData.map(s => (
              <div key={s.name} className="text-center">
                <p className="text-xl font-bold" style={{ color: s.color }}>{s.value}</p>
                <p className="text-xs text-gray-500">{s.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tables row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming PM */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-800">Upcoming PM Schedule</h3>
            <a href="/pm-schedule" className="text-xs text-blue-600 hover:underline">View all</a>
          </div>
          <div className="space-y-3">
            {pmSchedules.slice(0, 5).map(pm => (
              <div key={pm.id} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Radio size={14} className="text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">{pm.towerName}</p>
                  <p className="text-xs text-gray-500">{pm.type} · {pm.checklist}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-xs text-gray-500">{pm.nextDue}</p>
                  <StatusBadge status={pm.status} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Work Orders */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-800">Recent Work Orders</h3>
            <a href="/work-orders" className="text-xs text-blue-600 hover:underline">View all</a>
          </div>
          <div className="space-y-3">
            {workOrders.slice(0, 5).map(wo => (
              <div key={wo.id} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                <div className="w-8 h-8 bg-purple-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Wrench size={14} className="text-purple-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800">{wo.id}</p>
                  <p className="text-xs text-gray-500 truncate">{wo.towerName}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <StatusBadge status={wo.status} />
                  <p className="text-xs text-gray-400 mt-1">{wo.priority}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* WO Status bar */}
        <div className="card p-5 col-span-2">
          <h3 className="font-semibold text-gray-800 mb-4">Work Order Summary</h3>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={woStatusData} layout="vertical" barSize={14}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
              <XAxis type="number" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} width={110} />
              <Tooltip />
              <Bar dataKey="value" radius={[0, 6, 6, 0]}>
                {woStatusData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Alerts */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-800">Recent Alerts</h3>
            <a href="/notifications" className="text-xs text-blue-600 hover:underline">All</a>
          </div>
          <div className="space-y-3">
            {notifications.filter(n => !n.read).slice(0, 4).map(n => (
              <div key={n.id} className={`flex gap-3 p-2.5 rounded-lg ${n.type === 'overdue' || n.type === 'sla' ? 'bg-red-50' : 'bg-blue-50'}`}>
                <AlertTriangle size={14} className={n.type === 'overdue' || n.type === 'sla' ? 'text-red-500 flex-shrink-0 mt-0.5' : 'text-blue-500 flex-shrink-0 mt-0.5'} />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-gray-800">{n.title}</p>
                  <p className="text-xs text-gray-600 leading-snug">{n.message}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{n.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
