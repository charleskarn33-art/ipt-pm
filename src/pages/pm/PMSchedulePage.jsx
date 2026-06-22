import { useState } from 'react';
import { Plus, Search, RefreshCw, AlertTriangle } from 'lucide-react';
import StatusBadge from '../../components/ui/StatusBadge';
import Modal from '../../components/ui/Modal';
import { useApp } from '../../context/AppContext';
import { CHECKLIST_TYPES, PM_TYPES, towers } from '../../data/mockData';

function PMForm({ pm, onSave, onClose }) {
  const [form, setForm] = useState(pm || {
    id: `PM-${String(Math.floor(Math.random() * 900 + 100)).padStart(3, '0')}`,
    tower: 'TW-001', towerName: 'Accra Central Tower', type: 'Monthly',
    nextDue: '', checklist: 'Generator PM', technician: '', status: 'Scheduled', lastCompleted: '',
  });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label">Tower Site *</label>
          <select className="input" value={form.tower} onChange={e => {
            const t = towers.find(x => x.id === e.target.value);
            set('tower', e.target.value);
            set('towerName', t?.name || '');
          }}>
            {towers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
          </select>
        </div>
        <div>
          <label className="label">PM Type *</label>
          <select className="input" value={form.type} onChange={e => set('type', e.target.value)}>
            {PM_TYPES.map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Checklist Type *</label>
          <select className="input" value={form.checklist} onChange={e => set('checklist', e.target.value)}>
            {CHECKLIST_TYPES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Technician</label>
          <input className="input" value={form.technician} onChange={e => set('technician', e.target.value)} placeholder="Assigned technician" />
        </div>
        <div>
          <label className="label">Next Due Date *</label>
          <input className="input" type="date" value={form.nextDue} onChange={e => set('nextDue', e.target.value)} />
        </div>
        <div>
          <label className="label">Last Completed</label>
          <input className="input" type="date" value={form.lastCompleted} onChange={e => set('lastCompleted', e.target.value)} />
        </div>
      </div>
      <div className="flex gap-3 pt-2">
        <button className="btn-primary flex-1" onClick={() => onSave(form)}>
          {pm ? 'Save Changes' : 'Create PM Schedule'}
        </button>
        <button className="btn-secondary" onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
}

const TYPE_COLORS = { Daily: 'bg-green-100 text-green-700', Weekly: 'bg-blue-100 text-blue-700', Monthly: 'bg-purple-100 text-purple-700' };

export default function PMSchedulePage() {
  const { pmList, setPmList } = useApp();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [editPM, setEditPM] = useState(null);

  const filtered = pmList.filter(pm => {
    const matchSearch = pm.towerName.toLowerCase().includes(search.toLowerCase()) || pm.id.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === 'All' || pm.type === typeFilter;
    const matchStatus = statusFilter === 'All' || pm.status === statusFilter;
    return matchSearch && matchType && matchStatus;
  });

  const handleSave = (form) => {
    if (editPM) setPmList(prev => prev.map(p => p.id === editPM.id ? form : p));
    else setPmList(prev => [...prev, form]);
    setShowModal(false);
    setEditPM(null);
  };

  const handleDelete = (id) => {
    if (confirm('Delete this PM schedule?')) setPmList(prev => prev.filter(p => p.id !== id));
  };

  const stats = {
    total: pmList.length,
    overdue: pmList.filter(p => p.status === 'Overdue').length,
    dueToday: pmList.filter(p => p.status === 'Due Today').length,
    scheduled: pmList.filter(p => p.status === 'Scheduled').length,
  };

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Total Schedules', value: stats.total, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Due Today', value: stats.dueToday, color: 'text-orange-600', bg: 'bg-orange-50' },
          { label: 'Overdue', value: stats.overdue, color: 'text-red-600', bg: 'bg-red-50' },
          { label: 'Scheduled', value: stats.scheduled, color: 'text-green-600', bg: 'bg-green-50' },
        ].map(s => (
          <div key={s.label} className={`card p-4 ${s.bg}`}>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-gray-600 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <div className="card p-3 flex flex-col sm:flex-row gap-3 flex-1">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search PM schedules..." className="input pl-9" />
          </div>
          <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} className="input w-36">
            <option value="All">All Types</option>
            {PM_TYPES.map(t => <option key={t}>{t}</option>)}
          </select>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="input w-40">
            <option value="All">All Status</option>
            {['Scheduled', 'Upcoming', 'Due Today', 'Overdue'].map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <button className="btn-primary flex items-center gap-2 flex-shrink-0" onClick={() => { setEditPM(null); setShowModal(true); }}>
          <Plus size={16} /> New PM Schedule
        </button>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">PM ID</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Tower Site</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Type</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Checklist</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Technician</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Next Due</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((pm, i) => (
              <tr key={pm.id} className={`border-b border-gray-50 hover:bg-gray-50 transition-colors ${i % 2 === 0 ? '' : 'bg-gray-50/30'}`}>
                <td className="px-4 py-3 font-mono text-xs text-gray-600">{pm.id}</td>
                <td className="px-4 py-3">
                  <p className="font-medium text-gray-800">{pm.towerName}</p>
                  <p className="text-xs text-gray-400">{pm.tower}</p>
                </td>
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${TYPE_COLORS[pm.type]}`}>
                    <RefreshCw size={10} className="mr-1" /> {pm.type}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-600">{pm.checklist}</td>
                <td className="px-4 py-3 text-gray-600">{pm.technician || '—'}</td>
                <td className="px-4 py-3 text-gray-600">{pm.nextDue}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    {pm.status === 'Overdue' && <AlertTriangle size={12} className="text-red-500" />}
                    <StatusBadge status={pm.status} />
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-1">
                    <button onClick={() => { setEditPM(pm); setShowModal(true); }} className="btn-secondary text-xs px-2 py-1">Edit</button>
                    <button onClick={() => handleDelete(pm.id)} className="text-red-400 hover:text-red-600 hover:bg-red-50 px-2 py-1 rounded-lg text-xs transition-colors">Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-400">No PM schedules found</div>
        )}
      </div>

      <Modal open={showModal} onClose={() => { setShowModal(false); setEditPM(null); }} title={editPM ? 'Edit PM Schedule' : 'New PM Schedule'} size="lg">
        <PMForm pm={editPM} onSave={handleSave} onClose={() => { setShowModal(false); setEditPM(null); }} />
      </Modal>
    </div>
  );
}
