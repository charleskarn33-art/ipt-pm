import { useState } from 'react';
import { Plus, Search, Filter, MapPin, Edit2, Trash2, Eye, Radio } from 'lucide-react';
import StatusBadge from '../../components/ui/StatusBadge';
import Modal from '../../components/ui/Modal';
import { useApp } from '../../context/AppContext';
import { REGIONS, TOWER_TYPES } from '../../data/mockData';

function TowerForm({ tower, onSave, onClose }) {
  const [form, setForm] = useState(tower || {
    id: `TW-00${Math.floor(Math.random() * 900 + 100)}`,
    name: '', region: 'Central', lat: '', lng: '', type: 'Monopole',
    status: 'Active', technician: '', installed: '', pmCompliance: 0,
  });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label">Tower ID</label>
          <input className="input bg-gray-50" value={form.id} readOnly />
        </div>
        <div>
          <label className="label">Site Name *</label>
          <input className="input" value={form.name} onChange={e => set('name', e.target.value)} placeholder="e.g. Accra Central Tower" />
        </div>
        <div>
          <label className="label">Region *</label>
          <select className="input" value={form.region} onChange={e => set('region', e.target.value)}>
            {REGIONS.map(r => <option key={r}>{r}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Tower Type</label>
          <select className="input" value={form.type} onChange={e => set('type', e.target.value)}>
            {TOWER_TYPES.map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Latitude</label>
          <input className="input" type="number" step="any" value={form.lat} onChange={e => set('lat', e.target.value)} placeholder="5.5600" />
        </div>
        <div>
          <label className="label">Longitude</label>
          <input className="input" type="number" step="any" value={form.lng} onChange={e => set('lng', e.target.value)} placeholder="-0.2057" />
        </div>
        <div>
          <label className="label">Status</label>
          <select className="input" value={form.status} onChange={e => set('status', e.target.value)}>
            {['Active', 'Maintenance', 'Offline'].map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Assigned Technician</label>
          <input className="input" value={form.technician} onChange={e => set('technician', e.target.value)} placeholder="Technician name" />
        </div>
        <div>
          <label className="label">Installation Date</label>
          <input className="input" type="date" value={form.installed} onChange={e => set('installed', e.target.value)} />
        </div>
      </div>
      <div className="flex gap-3 pt-2">
        <button className="btn-primary flex-1" onClick={() => onSave(form)}>
          {tower ? 'Save Changes' : 'Add Tower'}
        </button>
        <button className="btn-secondary" onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
}

export default function TowersPage() {
  const { towerList, setTowerList } = useApp();
  const [search, setSearch] = useState('');
  const [regionFilter, setRegionFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [editTower, setEditTower] = useState(null);
  const [viewTower, setViewTower] = useState(null);

  const filtered = towerList.filter(t => {
    const matchSearch = t.name.toLowerCase().includes(search.toLowerCase()) || t.id.toLowerCase().includes(search.toLowerCase());
    const matchRegion = regionFilter === 'All' || t.region === regionFilter;
    const matchStatus = statusFilter === 'All' || t.status === statusFilter;
    return matchSearch && matchRegion && matchStatus;
  });

  const handleSave = (form) => {
    if (editTower) {
      setTowerList(prev => prev.map(t => t.id === editTower.id ? form : t));
    } else {
      setTowerList(prev => [...prev, { ...form, pmCompliance: 0 }]);
    }
    setShowModal(false);
    setEditTower(null);
  };

  const handleDelete = (id) => {
    if (confirm('Delete this tower site?')) setTowerList(prev => prev.filter(t => t.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-gray-500">{towerList.length} tower sites managed</p>
        </div>
        <button className="btn-primary flex items-center gap-2 self-start" onClick={() => { setEditTower(null); setShowModal(true); }}>
          <Plus size={16} /> Add Tower Site
        </button>
      </div>

      {/* Filters */}
      <div className="card p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search towers..." className="input pl-9" />
        </div>
        <select value={regionFilter} onChange={e => setRegionFilter(e.target.value)} className="input w-40">
          <option value="All">All Regions</option>
          {REGIONS.map(r => <option key={r}>{r}</option>)}
        </select>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="input w-36">
          <option value="All">All Status</option>
          {['Active', 'Maintenance', 'Offline'].map(s => <option key={s}>{s}</option>)}
        </select>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(tower => (
          <div key={tower.id} className="card p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <Radio size={18} className="text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{tower.name}</p>
                  <p className="text-xs text-gray-500">{tower.id}</p>
                </div>
              </div>
              <StatusBadge status={tower.status} />
            </div>

            <div className="space-y-2 text-sm mb-4">
              <div className="flex justify-between">
                <span className="text-gray-500">Region</span>
                <span className="font-medium text-gray-700">{tower.region}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Type</span>
                <span className="font-medium text-gray-700">{tower.type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Technician</span>
                <span className="font-medium text-gray-700 truncate ml-4">{tower.technician}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500">GPS</span>
                <span className="text-xs text-gray-600 flex items-center gap-1">
                  <MapPin size={11} /> {tower.lat}, {tower.lng}
                </span>
              </div>
            </div>

            {/* PM Compliance bar */}
            <div className="mb-4">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-gray-500">PM Compliance</span>
                <span className={`font-semibold ${tower.pmCompliance >= 90 ? 'text-green-600' : tower.pmCompliance >= 75 ? 'text-yellow-600' : 'text-red-600'}`}>
                  {tower.pmCompliance}%
                </span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-1.5">
                <div
                  className={`h-1.5 rounded-full transition-all ${tower.pmCompliance >= 90 ? 'bg-green-500' : tower.pmCompliance >= 75 ? 'bg-yellow-500' : 'bg-red-500'}`}
                  style={{ width: `${tower.pmCompliance}%` }}
                />
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setViewTower(tower)}
                className="flex-1 btn-secondary flex items-center justify-center gap-1 text-xs py-1.5"
              >
                <Eye size={13} /> View
              </button>
              <button
                onClick={() => { setEditTower(tower); setShowModal(true); }}
                className="flex-1 btn-secondary flex items-center justify-center gap-1 text-xs py-1.5"
              >
                <Edit2 size={13} /> Edit
              </button>
              <button
                onClick={() => handleDelete(tower.id)}
                className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modals */}
      <Modal open={showModal} onClose={() => { setShowModal(false); setEditTower(null); }} title={editTower ? 'Edit Tower Site' : 'Add Tower Site'} size="lg">
        <TowerForm tower={editTower} onSave={handleSave} onClose={() => { setShowModal(false); setEditTower(null); }} />
      </Modal>

      <Modal open={!!viewTower} onClose={() => setViewTower(null)} title="Tower Site Details" size="md">
        {viewTower && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center">
                <Radio size={28} className="text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">{viewTower.name}</h3>
                <p className="text-gray-500 text-sm">{viewTower.id}</p>
                <StatusBadge status={viewTower.status} className="mt-1" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                ['Region', viewTower.region], ['Tower Type', viewTower.type],
                ['Latitude', viewTower.lat], ['Longitude', viewTower.lng],
                ['Technician', viewTower.technician], ['Installed', viewTower.installed],
                ['PM Compliance', `${viewTower.pmCompliance}%`],
              ].map(([k, v]) => (
                <div key={k}>
                  <p className="text-xs text-gray-500">{k}</p>
                  <p className="text-sm font-medium text-gray-800">{v}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
