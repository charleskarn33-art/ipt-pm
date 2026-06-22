import { useState } from 'react';
import { Star, MapPin, Phone, Mail, Wrench, CheckCircle, Activity } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Modal from '../../components/ui/Modal';
import StatusBadge from '../../components/ui/StatusBadge';

const STATUS_COLORS = {
  Online: 'bg-green-500',
  Offline: 'bg-gray-400',
  'On Site': 'bg-blue-500',
};

export default function TechniciansPage() {
  const { techList } = useApp();
  const [viewTech, setViewTech] = useState(null);

  return (
    <div className="space-y-6">
      {/* Leaderboard */}
      <div className="card p-5">
        <h3 className="font-semibold text-gray-800 mb-4">Technician Leaderboard — June 2026</h3>
        <div className="space-y-3">
          {[...techList].sort((a, b) => b.completedPM - a.completedPM).map((tech, i) => (
            <div key={tech.id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-xl">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${i === 0 ? 'bg-yellow-400 text-yellow-900' : i === 1 ? 'bg-gray-300 text-gray-700' : i === 2 ? 'bg-orange-300 text-orange-800' : 'bg-gray-200 text-gray-600'}`}>
                #{i + 1}
              </div>
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                {tech.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-800 text-sm">{tech.name}</p>
                <p className="text-xs text-gray-500">{tech.region}</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-blue-600">{tech.completedPM}</p>
                <p className="text-xs text-gray-500">Completed</p>
              </div>
              <div className="flex items-center gap-1 text-yellow-500">
                <Star size={14} fill="currentColor" />
                <span className="text-sm font-semibold text-gray-700">{tech.rating}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${STATUS_COLORS[tech.status]}`} />
                <span className="text-xs text-gray-600">{tech.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Technician Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {techList.map(tech => (
          <div key={tech.id} className="card p-5 hover:shadow-md transition-shadow">
            {/* Avatar & status */}
            <div className="flex items-center gap-3 mb-4">
              <div className="relative">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center text-white font-bold text-lg">
                  {tech.name.split(' ').map(n => n[0]).join('')}
                </div>
                <span className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${STATUS_COLORS[tech.status]}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-gray-900 text-sm truncate">{tech.name}</p>
                <p className="text-xs text-gray-500 truncate">{tech.region}</p>
                <div className="flex items-center gap-1 mt-0.5">
                  <Star size={11} className="text-yellow-400 fill-yellow-400" />
                  <span className="text-xs font-semibold text-gray-600">{tech.rating}</span>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-2 mb-4">
              <div className="text-center p-2 bg-green-50 rounded-lg">
                <p className="text-lg font-bold text-green-600">{tech.completedPM}</p>
                <p className="text-xs text-gray-500">Done</p>
              </div>
              <div className="text-center p-2 bg-blue-50 rounded-lg">
                <p className="text-lg font-bold text-blue-600">{tech.pendingPM}</p>
                <p className="text-xs text-gray-500">Pending</p>
              </div>
              <div className="text-center p-2 bg-purple-50 rounded-lg">
                <p className="text-lg font-bold text-purple-600">{tech.checkins}</p>
                <p className="text-xs text-gray-500">Check-ins</p>
              </div>
            </div>

            {/* Skills */}
            <div className="mb-4">
              <p className="text-xs text-gray-500 mb-1.5">Specializations</p>
              <div className="flex flex-wrap gap-1">
                {tech.skills.map(s => (
                  <span key={s} className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">{s}</span>
                ))}
              </div>
            </div>

            <button onClick={() => setViewTech(tech)} className="w-full btn-secondary text-xs py-1.5">
              View Profile
            </button>
          </div>
        ))}
      </div>

      {/* Profile Modal */}
      <Modal open={!!viewTech} onClose={() => setViewTech(null)} title="Technician Profile" size="md">
        {viewTech && (
          <div className="space-y-5">
            <div className="flex items-center gap-4 pb-4 border-b border-gray-100">
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center text-white font-bold text-2xl">
                  {viewTech.name.split(' ').map(n => n[0]).join('')}
                </div>
                <span className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-white ${STATUS_COLORS[viewTech.status]}`} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">{viewTech.name}</h3>
                <p className="text-gray-500 flex items-center gap-1"><MapPin size={13} /> {viewTech.region}</p>
                <div className="flex items-center gap-1 mt-1">
                  {[1,2,3,4,5].map(s => <Star key={s} size={14} className={s <= Math.floor(viewTech.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'} />)}
                  <span className="text-sm font-semibold text-gray-600 ml-1">{viewTech.rating}/5.0</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2 text-sm">
                <Phone size={14} className="text-gray-400" /> <span>{viewTech.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Mail size={14} className="text-gray-400" /> <span className="truncate">{viewTech.email}</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center p-3 bg-green-50 rounded-xl">
                <CheckCircle size={20} className="text-green-600 mx-auto mb-1" />
                <p className="text-2xl font-bold text-green-600">{viewTech.completedPM}</p>
                <p className="text-xs text-gray-500">PM Completed</p>
              </div>
              <div className="text-center p-3 bg-blue-50 rounded-xl">
                <Wrench size={20} className="text-blue-600 mx-auto mb-1" />
                <p className="text-2xl font-bold text-blue-600">{viewTech.pendingPM}</p>
                <p className="text-xs text-gray-500">Pending</p>
              </div>
              <div className="text-center p-3 bg-purple-50 rounded-xl">
                <Activity size={20} className="text-purple-600 mx-auto mb-1" />
                <p className="text-2xl font-bold text-purple-600">{viewTech.checkins}</p>
                <p className="text-xs text-gray-500">Check-ins</p>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Skills & Specializations</p>
              <div className="flex flex-wrap gap-2">
                {viewTech.skills.map(s => (
                  <span key={s} className="bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full font-medium">{s}</span>
                ))}
              </div>
            </div>
            <div className="text-xs text-gray-400">Joined: {viewTech.joinDate}</div>
          </div>
        )}
      </Modal>
    </div>
  );
}
