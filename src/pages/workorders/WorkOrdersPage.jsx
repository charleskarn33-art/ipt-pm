import { useState } from 'react';
import { Plus, Search, Wrench, Clock, AlertTriangle } from 'lucide-react';
import StatusBadge from '../../components/ui/StatusBadge';
import Modal from '../../components/ui/Modal';
import { useApp } from '../../context/AppContext';
import { CHECKLIST_TYPES, PRIORITIES, towers } from '../../data/mockData';

function WOForm({ wo, onSave, onClose }) {
  const [form, setForm] = useState(wo || {
    id: `WO-2026-${String(Math.floor(Math.random() * 900 + 100)).padStart(4, '0')}`,
    tower: 'TW-001', towerName: 'Accra Central Tower', type: 'Monthly PM',
    priority: 'Medium', status: 'Open', technician: '', assigned: new Date().toISOString().split('T')[0],
    due: '', checklist: 'Generator PM', progress: 0,
  });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label">WO ID</label>
          <input className="input bg-gray-50" value={form.id} readOnly />
        </div>
        <div>
          <label className="label">Tower Site *</label>
          <select className="input" value={form.tower} onChange={e => {
            const t = towers.find(x => x.id === e.target.value);
            set('tower', e.target.value); set('towerName', t?.name || '');
          }}>
            {towers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
          </select>
        </div>
        <div>
          <label className="label">PM Type</label>
          <select className="input" value={form.type} onChange={e => set('type', e.target.value)}>
            {['Daily PM', 'Weekly PM', 'Monthly PM', 'Emergency PM', 'Corrective Maintenance'].map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Checklist</label>
          <select className="input" value={form.checklist} onChange={e => set('checklist', e.target.value)}>
            {CHECKLIST_TYPES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Priority</label>
          <select className="input" value={form.priority} onChange={e => set('priority', e.target.value)}>
            {PRIORITIES.map(p => <option key={p}>{p}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Status</label>
          <select className="input" value={form.status} onChange={e => set('status', e.target.value)}>
            {['Open', 'Assigned', 'In Progress', 'Pending Approval', 'Completed', 'Overdue'].map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Assigned Technician</label>
          <input className="input" value={form.technician} onChange={e => set('technician', e.target.value)} placeholder="Technician name" />
        </div>
        <div>
          <label className="label">Due Date *</label>
          <input className="input" type="date" value={form.due} onChange={e => set('due', e.target.value)} />
        </div>
      </div>
      <div className="flex gap-3 pt-2">
        <button className="btn-primary flex-1" onClick={() => onSave(form)}>
          {wo ? 'Update Work Order' : 'Create Work Order'}
        </button>
        <button className="btn-secondary" onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
}

const PRIORITY_COLORS = {
  Critical: 'bg-red-100 text-red-700 border-l-red-500',
  High: 'bg-orange-100 text-orange-700 border-l-orange-500',
  Medium: 'bg-yellow-50 text-yellow-700 border-l-yellow-500',
  Low: 'bg-gray-50 text-gray-600 border-l-gray-300',
};

export default function WorkOrdersPage() {
  const { workOrderList, setWorkOrderList } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [editWO, setEditWO] = useState(null);
  const [viewWO, setViewWO] = useState(null);

  const filtered = workOrderList.filter(wo => {
    const matchSearch = wo.id.toLowerCase().includes(search.toLowerCase()) || wo.towerName.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All' || wo.status === statusFilter;
    const matchPriority = priorityFilter === 'All' || wo.priority === priorityFilter;
    return matchSearch && matchStatus && matchPriority;
  });

  const handleSave = (form) => {
    if (editWO) setWorkOrderList(prev => prev.map(w => w.id === editWO.id ? form : w));
    else setWorkOrderList(prev => [form, ...prev]);
    setShowModal(false); setEditWO(null);
  };

  const handleStatusChange = (id, status) => {
    setWorkOrderList(prev => prev.map(w => w.id === id ? { ...w, status, progress: status === 'Completed' ? 100 : w.progress } : w));
  };

  const stats = ['Open', 'In Progress', 'Overdue', 'Completed'].map(s => ({
    label: s, value: workOrderList.filter(w => w.status === s).length
  }));

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {stats.map(s => (
          <div key={s.label} className="card p-4 text-center">
            <p className={`text-2xl font-bold ${s.label === 'Overdue' ? 'text-red-600' : s.label === 'Completed' ? 'text-green-600' : 'text-blue-600'}`}>{s.value}</p>
            <p className="text-xs text-gray-500 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <div className="card p-3 flex flex-col sm:flex-row gap-3 flex-1">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search work orders..." className="input pl-9" />
          </div>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="input w-44">
            <option value="All">All Status</option>
            {['Open', 'Assigned', 'In Progress', 'Pending Approval', 'Completed', 'Overdue'].map(s => <option key={s}>{s}</option>)}
          </select>
          <select value={priorityFilter} onChange={e => setPriorityFilter(e.target.value)} className="input w-36">
            <option value="All">All Priority</option>
            {PRIORITIES.map(p => <option key={p}>{p}</option>)}
          </select>
        </div>
        <button className="btn-primary flex items-center gap-2 flex-shrink-0" onClick={() => { setEditWO(null); setShowModal(true); }}>
          <Plus size={16} /> New Work Order
        </button>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(wo => (
          <div key={wo.id} className={`card p-4 border-l-4 hover:shadow-md transition-shadow ${wo.priority === 'Critical' ? 'border-l-red-500' : wo.priority === 'High' ? 'border-l-orange-500' : wo.priority === 'Medium' ? 'border-l-yellow-400' : 'border-l-gray-300'}`}>
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="font-bold text-gray-900 text-sm">{wo.id}</p>
                <p className="text-xs text-gray-500">{wo.towerName}</p>
              </div>
              <StatusBadge status={wo.status} />
            </div>

            <div className="space-y-1.5 text-xs mb-3">
              <div className="flex justify-between">
                <span className="text-gray-500">Type</span>
                <span className="text-gray-700 font-medium">{wo.type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Checklist</span>
                <span className="text-gray-700 font-medium">{wo.checklist}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Technician</span>
                <span className="text-gray-700 font-medium">{wo.technician}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500 flex items-center gap-1"><Clock size={10} /> Due</span>
                <span className={`font-semibold ${wo.status === 'Overdue' ? 'text-red-600' : 'text-gray-700'}`}>{wo.due}</span>
              </div>
            </div>

            {/* Progress */}
            <div className="mb-3">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-gray-500">Progress</span>
                <span className="font-semibold text-blue-600">{wo.progress}%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-1.5">
                <div className={`h-1.5 rounded-full ${wo.progress === 100 ? 'bg-green-500' : 'bg-blue-500'}`} style={{ width: `${wo.progress}%` }} />
              </div>
            </div>

            <div className="flex gap-2">
              <button onClick={() => setViewWO(wo)} className="flex-1 btn-secondary text-xs py-1.5">Details</button>
              <button onClick={() => { setEditWO(wo); setShowModal(true); }} className="flex-1 btn-secondary text-xs py-1.5">Edit</button>
              {wo.status === 'Pending Approval' && (
                <button onClick={() => handleStatusChange(wo.id, 'Completed')} className="flex-1 btn-primary text-xs py-1.5">Approve</button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Modal */}
      <Modal open={showModal} onClose={() => { setShowModal(false); setEditWO(null); }} title={editWO ? 'Edit Work Order' : 'New Work Order'} size="lg">
        <WOForm wo={editWO} onSave={handleSave} onClose={() => { setShowModal(false); setEditWO(null); }} />
      </Modal>

      {/* View Modal */}
      <Modal open={!!viewWO} onClose={() => setViewWO(null)} title="Work Order Details" size="md">
        {viewWO && (
          <div className="space-y-4">
            <div className="flex items-start justify-between pb-4 border-b border-gray-100">
              <div>
                <h3 className="text-lg font-bold text-gray-900">{viewWO.id}</h3>
                <p className="text-gray-500">{viewWO.towerName}</p>
              </div>
              <div className="text-right">
                <StatusBadge status={viewWO.status} />
                <StatusBadge status={viewWO.priority} className="mt-1" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                ['PM Type', viewWO.type], ['Checklist', viewWO.checklist],
                ['Technician', viewWO.technician], ['Assigned Date', viewWO.assigned],
                ['Due Date', viewWO.due], ['Progress', `${viewWO.progress}%`],
              ].map(([k, v]) => (
                <div key={k}>
                  <p className="text-xs text-gray-500">{k}</p>
                  <p className="text-sm font-medium text-gray-800">{v}</p>
                </div>
              ))}
            </div>
            <div className="flex gap-2 pt-2">
              <button onClick={() => { setViewWO(null); setEditWO(viewWO); setShowModal(true); }} className="btn-secondary flex-1">Edit</button>
              {viewWO.status === 'Pending Approval' && (
                <button onClick={() => { handleStatusChange(viewWO.id, 'Completed'); setViewWO(null); }} className="btn-primary flex-1">Approve & Complete</button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
