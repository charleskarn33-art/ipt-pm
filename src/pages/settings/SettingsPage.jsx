import { useState } from 'react';
import { User, Bell, Shield, Building2, Palette, Save } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import StatusBadge from '../../components/ui/StatusBadge';
import Modal from '../../components/ui/Modal';

const TABS = [
  { id: 'profile', label: 'Organization', icon: Building2 },
  { id: 'users', label: 'User Management', icon: User },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'roles', label: 'Roles & Permissions', icon: Shield },
];

const ROLES = ['Super Admin', 'Maintenance Manager', 'Regional Supervisor', 'Technician'];

const PERMISSIONS = {
  'Super Admin': ['Full System Access', 'Manage Users', 'Delete Data', 'Export Reports', 'Approve Work Orders', 'Manage Sites', 'View Analytics'],
  'Maintenance Manager': ['View Dashboard', 'Manage Work Orders', 'Assign Technicians', 'Export Reports', 'View Analytics', 'Manage PM Schedules'],
  'Regional Supervisor': ['View Dashboard', 'View Work Orders', 'Approve Checklists', 'View Reports', 'View Technicians'],
  'Technician': ['View Assignments', 'Complete Checklists', 'Upload Photos', 'GPS Check-In'],
};

export default function SettingsPage() {
  const { userList } = useApp();
  const [tab, setTab] = useState('profile');
  const [saved, setSaved] = useState(false);
  const [showAddUser, setShowAddUser] = useState(false);

  const [orgForm, setOrgForm] = useState({
    name: 'IPT Preventative Ltd', email: 'admin@ipt.com', phone: '+233 302 123 456',
    address: 'Accra, Ghana', timezone: 'Africa/Accra',
  });

  const [notifSettings, setNotifSettings] = useState({
    overdueEmail: true, overdueInApp: true,
    upcomingEmail: true, upcomingInApp: true,
    assignmentEmail: false, assignmentInApp: true,
    completionEmail: false, completionInApp: true,
    slaEmail: true, slaInApp: true,
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-6">
        {/* Sidebar tabs */}
        <div className="w-48 flex-shrink-0 space-y-1">
          {TABS.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${tab === t.id ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              <t.icon size={16} /> {t.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 space-y-4">
          {tab === 'profile' && (
            <div className="card p-6 space-y-4">
              <h3 className="font-semibold text-gray-800 text-lg">Organization Profile</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Organization Name</label>
                  <input className="input" value={orgForm.name} onChange={e => setOrgForm(f => ({ ...f, name: e.target.value }))} />
                </div>
                <div>
                  <label className="label">Email</label>
                  <input className="input" value={orgForm.email} onChange={e => setOrgForm(f => ({ ...f, email: e.target.value }))} />
                </div>
                <div>
                  <label className="label">Phone</label>
                  <input className="input" value={orgForm.phone} onChange={e => setOrgForm(f => ({ ...f, phone: e.target.value }))} />
                </div>
                <div>
                  <label className="label">Timezone</label>
                  <select className="input" value={orgForm.timezone} onChange={e => setOrgForm(f => ({ ...f, timezone: e.target.value }))}>
                    <option value="Africa/Accra">Africa/Accra (GMT+0)</option>
                    <option value="Africa/Lagos">Africa/Lagos (GMT+1)</option>
                    <option value="UTC">UTC</option>
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="label">Address</label>
                  <input className="input" value={orgForm.address} onChange={e => setOrgForm(f => ({ ...f, address: e.target.value }))} />
                </div>
              </div>
              <button onClick={handleSave} className="btn-primary flex items-center gap-2">
                <Save size={14} /> {saved ? 'Saved!' : 'Save Changes'}
              </button>
            </div>
          )}

          {tab === 'users' && (
            <div className="card overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                <h3 className="font-semibold text-gray-800">User Management</h3>
                <button onClick={() => setShowAddUser(true)} className="btn-primary text-xs">+ Add User</button>
              </div>
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">User</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Role</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Last Login</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {userList.map(u => (
                    <tr key={u.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                            {u.avatar}
                          </div>
                          <div>
                            <p className="font-medium text-gray-800">{u.name}</p>
                            <p className="text-xs text-gray-500">{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3"><StatusBadge status={u.role} /></td>
                      <td className="px-5 py-3">
                        <span className={`inline-flex items-center gap-1 text-xs font-medium ${u.status === 'Active' ? 'text-green-600' : 'text-gray-400'}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${u.status === 'Active' ? 'bg-green-500' : 'bg-gray-300'}`} />
                          {u.status}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-xs text-gray-500">{u.lastLogin}</td>
                      <td className="px-5 py-3">
                        <div className="flex gap-1">
                          <button className="btn-secondary text-xs px-2 py-1">Edit</button>
                          {u.id !== 1 && <button className="text-red-400 hover:text-red-600 text-xs px-2 py-1 hover:bg-red-50 rounded-lg">Remove</button>}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'notifications' && (
            <div className="card p-6 space-y-5">
              <h3 className="font-semibold text-gray-800 text-lg">Notification Settings</h3>
              <div className="space-y-4">
                {[
                  { key: 'overdue', label: 'Overdue PM', desc: 'When a PM task is overdue' },
                  { key: 'upcoming', label: 'Upcoming PM', desc: 'Reminder before PM due date' },
                  { key: 'assignment', label: 'Work Order Assignment', desc: 'When a WO is assigned' },
                  { key: 'completion', label: 'PM Completion', desc: 'When a PM is completed' },
                  { key: 'sla', label: 'SLA Alerts', desc: 'SLA breach warnings' },
                ].map(n => (
                  <div key={n.key} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div>
                      <p className="font-medium text-gray-800 text-sm">{n.label}</p>
                      <p className="text-xs text-gray-500">{n.desc}</p>
                    </div>
                    <div className="flex items-center gap-6">
                      <label className="flex items-center gap-2 text-xs text-gray-600 cursor-pointer">
                        <input type="checkbox" checked={notifSettings[`${n.key}Email`]} onChange={e => setNotifSettings(s => ({ ...s, [`${n.key}Email`]: e.target.checked }))} className="rounded" />
                        Email
                      </label>
                      <label className="flex items-center gap-2 text-xs text-gray-600 cursor-pointer">
                        <input type="checkbox" checked={notifSettings[`${n.key}InApp`]} onChange={e => setNotifSettings(s => ({ ...s, [`${n.key}InApp`]: e.target.checked }))} className="rounded" />
                        In-App
                      </label>
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={handleSave} className="btn-primary flex items-center gap-2">
                <Save size={14} /> {saved ? 'Saved!' : 'Save Settings'}
              </button>
            </div>
          )}

          {tab === 'roles' && (
            <div className="space-y-4">
              {ROLES.map(role => (
                <div key={role} className="card p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <Shield size={16} className="text-blue-500" />
                      <h4 className="font-semibold text-gray-800">{role}</h4>
                    </div>
                    <StatusBadge status={role} />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {PERMISSIONS[role].map(p => (
                      <span key={p} className="text-xs bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full">{p}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Modal open={showAddUser} onClose={() => setShowAddUser(false)} title="Add New User" size="md">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label">Full Name</label><input className="input" placeholder="John Doe" /></div>
            <div><label className="label">Email</label><input className="input" type="email" placeholder="john@ipt.com" /></div>
            <div><label className="label">Role</label><select className="input">{ROLES.map(r => <option key={r}>{r}</option>)}</select></div>
            <div><label className="label">Phone</label><input className="input" placeholder="+233 00 000 0000" /></div>
          </div>
          <div className="flex gap-3">
            <button className="btn-primary flex-1">Create User</button>
            <button className="btn-secondary" onClick={() => setShowAddUser(false)}>Cancel</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
