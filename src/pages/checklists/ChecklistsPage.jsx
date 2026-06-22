import { useState } from 'react';
import { ClipboardList, CheckCircle, XCircle, Minus, ChevronRight, RotateCcw } from 'lucide-react';
import { checklistTemplates, workOrders } from '../../data/mockData';

function ChecklistRunner({ wo, onComplete, onBack }) {
  const items = checklistTemplates[wo.checklist] || [];
  const [responses, setResponses] = useState({});
  const [signature, setSignature] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const setResponse = (id, value) => setResponses(prev => ({ ...prev, [id]: value }));

  const completed = items.filter(item => responses[item.id] !== undefined).length;
  const progress = items.length ? Math.round((completed / items.length) * 100) : 0;

  const handleSubmit = () => {
    if (!signature.trim()) { alert('Please add your digital signature'); return; }
    setSubmitted(true);
    setTimeout(() => onComplete(), 1500);
  };

  if (submitted) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle size={32} className="text-green-600" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">Checklist Submitted!</h3>
        <p className="text-gray-500">The PM checklist has been submitted for supervisor approval.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
        <button onClick={onBack} className="btn-secondary text-xs px-3 py-1.5">← Back</button>
        <div className="flex-1">
          <h3 className="font-semibold text-gray-800">{wo.checklist}</h3>
          <p className="text-xs text-gray-500">{wo.towerName} · {wo.id}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-500">Progress</p>
          <p className="text-lg font-bold text-blue-600">{progress}%</p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-gray-100 rounded-full h-2">
        <div className="h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
      </div>

      {/* Items */}
      <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
        {items.map(item => (
          <div key={item.id} className={`p-4 rounded-xl border-2 transition-all ${responses[item.id] !== undefined ? 'border-blue-200 bg-blue-50/30' : 'border-gray-100 bg-white'}`}>
            <div className="flex items-start gap-3">
              <span className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center text-xs font-bold text-gray-500 flex-shrink-0 mt-0.5">
                {item.id}
              </span>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800 mb-2">
                  {item.task}
                  {item.required && <span className="text-red-500 ml-1">*</span>}
                </p>

                {item.type === 'pass_fail' && (
                  <div className="flex gap-2">
                    {['Pass', 'Fail', 'N/A'].map(opt => (
                      <button
                        key={opt}
                        onClick={() => setResponse(item.id, opt)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                          responses[item.id] === opt
                            ? opt === 'Pass' ? 'bg-green-600 text-white border-green-600'
                              : opt === 'Fail' ? 'bg-red-600 text-white border-red-600'
                              : 'bg-gray-500 text-white border-gray-500'
                            : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        {opt === 'Pass' ? <CheckCircle size={12} /> : opt === 'Fail' ? <XCircle size={12} /> : <Minus size={12} />}
                        {opt}
                      </button>
                    ))}
                  </div>
                )}

                {item.type === 'numeric' && (
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={responses[item.id] || ''}
                      onChange={e => setResponse(item.id, e.target.value)}
                      placeholder={`Enter value`}
                      className="input w-40 text-sm"
                    />
                    {item.unit && <span className="text-xs text-gray-500 font-medium">{item.unit}</span>}
                  </div>
                )}

                {item.type === 'text' && (
                  <textarea
                    value={responses[item.id] || ''}
                    onChange={e => setResponse(item.id, e.target.value)}
                    placeholder="Enter notes..."
                    rows={2}
                    className="input text-sm resize-none"
                  />
                )}
              </div>

              {responses[item.id] !== undefined && (
                <CheckCircle size={16} className="text-green-500 flex-shrink-0 mt-0.5" />
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Technician notes */}
      <div>
        <label className="label">Technician Notes</label>
        <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={2} className="input resize-none" placeholder="Additional observations..." />
      </div>

      {/* Signature */}
      <div>
        <label className="label">Digital Signature *</label>
        <input value={signature} onChange={e => setSignature(e.target.value)} className="input font-signature" placeholder="Type your full name to sign" />
      </div>

      <button
        onClick={handleSubmit}
        disabled={progress < 80}
        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Submit Checklist for Approval ({progress}% complete)
      </button>
    </div>
  );
}

export default function ChecklistsPage() {
  const [activeWO, setActiveWO] = useState(null);

  const openWOs = workOrders.filter(wo => wo.status !== 'Completed' && checklistTemplates[wo.checklist]);

  if (activeWO) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="card p-6">
          <ChecklistRunner wo={activeWO} onBack={() => setActiveWO(null)} onComplete={() => setActiveWO(null)} />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Templates overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {Object.keys(checklistTemplates).map(type => (
          <div key={type} className="card p-4">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center mb-3">
              <ClipboardList size={18} className="text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-800 text-sm">{type}</h3>
            <p className="text-xs text-gray-500 mt-1">{checklistTemplates[type].length} inspection items</p>
            <div className="mt-3 text-xs text-blue-600 font-medium">Template</div>
          </div>
        ))}
      </div>

      {/* Open checklists */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Open Checklists — Pending Completion</h2>
        <div className="space-y-3">
          {openWOs.map(wo => (
            <div key={wo.id} className="card p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${wo.status === 'Overdue' ? 'bg-red-100' : 'bg-blue-100'}`}>
                  <ClipboardList size={20} className={wo.status === 'Overdue' ? 'text-red-600' : 'text-blue-600'} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-semibold text-gray-900 text-sm">{wo.id}</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${wo.status === 'Overdue' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>
                      {wo.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{wo.towerName}</p>
                  <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                    <span>Checklist: <strong className="text-gray-700">{wo.checklist}</strong></span>
                    <span>Due: <strong className="text-gray-700">{wo.due}</strong></span>
                    <span>Tech: <strong className="text-gray-700">{wo.technician}</strong></span>
                  </div>
                  {/* Progress */}
                  <div className="mt-2 flex items-center gap-2">
                    <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                      <div className="h-1.5 bg-blue-500 rounded-full" style={{ width: `${wo.progress}%` }} />
                    </div>
                    <span className="text-xs text-gray-500">{wo.progress}%</span>
                  </div>
                </div>
                <button
                  onClick={() => setActiveWO(wo)}
                  className="btn-primary flex items-center gap-1.5 flex-shrink-0"
                >
                  {wo.progress > 0 ? <RotateCcw size={14} /> : <ChevronRight size={14} />}
                  {wo.progress > 0 ? 'Continue' : 'Start'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
