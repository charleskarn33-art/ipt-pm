import { useState } from 'react';
import { BarChart2, Download, FileText, TrendingUp, CheckCircle } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  LineChart, Line, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';
import { pmComplianceTrend, technicians } from '../../data/mockData';

const REPORT_TYPES = [
  { id: 'compliance', label: 'PM Compliance', icon: TrendingUp, color: 'blue' },
  { id: 'completed', label: 'Completed PM', icon: CheckCircle, color: 'green' },
  { id: 'overdue', label: 'Overdue PM', icon: BarChart2, color: 'red' },
  { id: 'technician', label: 'Technician Performance', icon: FileText, color: 'purple' },
  { id: 'sla', label: 'SLA Reports', icon: TrendingUp, color: 'orange' },
];

const techPerformanceData = technicians.map(t => ({
  name: t.name.split(' ')[0],
  completed: t.completedPM,
  pending: t.pendingPM,
  rating: t.rating * 20,
}));

const slaData = [
  { month: 'Jan', sla: 95.2, target: 97 },
  { month: 'Feb', sla: 96.8, target: 97 },
  { month: 'Mar', sla: 94.1, target: 97 },
  { month: 'Apr', sla: 97.3, target: 97 },
  { month: 'May', sla: 98.1, target: 97 },
  { month: 'Jun', sla: 97.2, target: 97 },
];

const overdueData = [
  { month: 'Jan', critical: 8, high: 14, medium: 10 },
  { month: 'Feb', critical: 5, high: 12, medium: 10 },
  { month: 'Mar', critical: 10, high: 16, medium: 10 },
  { month: 'Apr', critical: 4, high: 10, medium: 8 },
  { month: 'May', critical: 3, high: 8, medium: 6 },
  { month: 'Jun', critical: 2, high: 5, medium: 4 },
];

export default function ReportsPage() {
  const [activeReport, setActiveReport] = useState('compliance');

  const handleExport = (format) => {
    alert(`Exporting ${activeReport} report as ${format.toUpperCase()}...`);
  };

  return (
    <div className="space-y-6">
      {/* Report Type Tabs */}
      <div className="card p-4">
        <div className="flex flex-wrap gap-2">
          {REPORT_TYPES.map(r => (
            <button
              key={r.id}
              onClick={() => setActiveReport(r.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeReport === r.id
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
              }`}
            >
              <r.icon size={14} /> {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* Export */}
      <div className="flex justify-end gap-3">
        <button onClick={() => handleExport('pdf')} className="btn-secondary flex items-center gap-2">
          <Download size={14} /> Export PDF
        </button>
        <button onClick={() => handleExport('excel')} className="btn-secondary flex items-center gap-2">
          <Download size={14} /> Export Excel
        </button>
      </div>

      {/* Charts */}
      {activeReport === 'compliance' && (
        <div className="space-y-4">
          <div className="card p-5">
            <h3 className="font-semibold text-gray-800 mb-4">PM Compliance Trend — Jan–Jun 2026</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={pmComplianceTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <YAxis domain={[70, 100]} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="compliance" name="Compliance %" stroke="#3b82f6" strokeWidth={2.5} dot={{ r: 4, fill: '#3b82f6' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[{ label: 'Average Compliance', value: '86.5%', color: 'text-blue-600' }, { label: 'Best Month', value: 'June (94%)', color: 'text-green-600' }, { label: 'Total PM Completed', value: '947', color: 'text-purple-600' }].map(s => (
              <div key={s.label} className="card p-4 text-center">
                <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
                <p className="text-xs text-gray-500 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeReport === 'completed' && (
        <div className="card p-5">
          <h3 className="font-semibold text-gray-800 mb-4">Completed PM per Month</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={pmComplianceTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="completed" name="Completed PM" fill="#22c55e" radius={[4, 4, 0, 0]} />
              <Bar dataKey="overdue" name="Overdue" fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {activeReport === 'overdue' && (
        <div className="card p-5">
          <h3 className="font-semibold text-gray-800 mb-4">Overdue PM by Priority</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={overdueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="critical" name="Critical" fill="#ef4444" radius={[4, 4, 0, 0]} stackId="a" />
              <Bar dataKey="high" name="High" fill="#f97316" radius={[0, 0, 0, 0]} stackId="a" />
              <Bar dataKey="medium" name="Medium" fill="#eab308" radius={[0, 0, 4, 4]} stackId="a" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {activeReport === 'technician' && (
        <div className="card p-5">
          <h3 className="font-semibold text-gray-800 mb-4">Technician Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={techPerformanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="completed" name="Completed PM" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="pending" name="Pending PM" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {activeReport === 'sla' && (
        <div className="card p-5">
          <h3 className="font-semibold text-gray-800 mb-4">SLA Achievement vs Target</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={slaData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <YAxis domain={[90, 100]} tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="sla" name="SLA %" stroke="#3b82f6" strokeWidth={2.5} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="target" name="Target %" stroke="#ef4444" strokeWidth={1.5} strokeDasharray="5 5" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
