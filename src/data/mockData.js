export const REGIONS = ['North', 'South', 'East', 'West', 'Central'];

export const TOWER_TYPES = ['Monopole', 'Lattice', 'Guyed', 'Rooftop', 'Distributed Antenna'];

export const PM_TYPES = ['Daily', 'Weekly', 'Monthly'];

export const PRIORITIES = ['Critical', 'High', 'Medium', 'Low'];

export const WO_STATUSES = ['Open', 'Assigned', 'In Progress', 'Pending Approval', 'Completed', 'Overdue'];

export const CHECKLIST_TYPES = [
  'Generator PM',
  'Battery Inspection',
  'Rectifier Check',
  'Cooling System',
  'Fiber Inspection',
  'RF Equipment',
  'Grounding Check',
];

export const users = [
  { id: 1, name: 'Charles Karn', email: 'charles.karn.33@gmail.com', role: 'Super Admin', status: 'Active', lastLogin: '2026-06-22 08:30', avatar: 'CK' },
  { id: 2, name: 'Sarah Mitchell', email: 'sarah.mitchell@ipt.com', role: 'Maintenance Manager', status: 'Active', lastLogin: '2026-06-22 09:15', avatar: 'SM' },
  { id: 3, name: 'David Okonkwo', email: 'david.okonkwo@ipt.com', role: 'Regional Supervisor', status: 'Active', lastLogin: '2026-06-21 17:45', avatar: 'DO' },
  { id: 4, name: 'Maria Santos', email: 'maria.santos@ipt.com', role: 'Technician', status: 'Active', lastLogin: '2026-06-22 07:00', avatar: 'MS' },
  { id: 5, name: 'James Osei', email: 'james.osei@ipt.com', role: 'Technician', status: 'Active', lastLogin: '2026-06-22 06:45', avatar: 'JO' },
  { id: 6, name: 'Linda Park', email: 'linda.park@ipt.com', role: 'Technician', status: 'Inactive', lastLogin: '2026-06-18 14:20', avatar: 'LP' },
];

export const towers = [
  { id: 'TW-001', name: 'Accra Central Tower', region: 'Central', lat: 5.5600, lng: -0.2057, type: 'Monopole', status: 'Active', technician: 'Maria Santos', installed: '2019-03-15', pmCompliance: 96 },
  { id: 'TW-002', name: 'Tema Industrial Site', region: 'East', lat: 5.6698, lng: -0.0166, type: 'Lattice', status: 'Active', technician: 'James Osei', installed: '2018-07-22', pmCompliance: 88 },
  { id: 'TW-003', name: 'Kumasi North Hub', region: 'North', lat: 6.6885, lng: -1.6244, type: 'Guyed', status: 'Maintenance', technician: 'Maria Santos', installed: '2020-01-10', pmCompliance: 72 },
  { id: 'TW-004', name: 'Takoradi Port Site', region: 'West', lat: 4.8978, lng: -1.7588, type: 'Monopole', status: 'Active', technician: 'James Osei', installed: '2017-11-05', pmCompliance: 94 },
  { id: 'TW-005', name: 'Cape Coast Relay', region: 'South', lat: 5.1054, lng: -1.2466, type: 'Rooftop', status: 'Active', technician: 'Maria Santos', installed: '2021-05-20', pmCompliance: 99 },
  { id: 'TW-006', name: 'Tamale North Tower', region: 'North', lat: 9.4008, lng: -0.8393, type: 'Lattice', status: 'Active', technician: 'James Osei', installed: '2019-08-14', pmCompliance: 81 },
  { id: 'TW-007', name: 'Sunyani Rural Hub', region: 'Central', lat: 7.3349, lng: -2.3218, type: 'Guyed', status: 'Offline', technician: 'Maria Santos', installed: '2022-02-28', pmCompliance: 55 },
  { id: 'TW-008', name: 'Ho Eastern Site', region: 'East', lat: 6.6012, lng: 0.4717, type: 'Monopole', status: 'Active', technician: 'James Osei', installed: '2020-09-03', pmCompliance: 91 },
];

export const technicians = [
  { id: 1, name: 'Maria Santos', region: 'Central/South', skills: ['Generator', 'Battery', 'RF Equipment'], completedPM: 142, pendingPM: 8, rating: 4.9, status: 'Online', phone: '+233 24 123 4567', email: 'maria.santos@ipt.com', joinDate: '2020-03-01', checkins: 28 },
  { id: 2, name: 'James Osei', region: 'East/North', skills: ['Cooling', 'Fiber', 'Rectifier'], completedPM: 128, pendingPM: 12, rating: 4.7, status: 'Online', phone: '+233 24 987 6543', email: 'james.osei@ipt.com', joinDate: '2019-08-15', checkins: 31 },
  { id: 3, name: 'Kofi Asante', region: 'West', skills: ['Grounding', 'Generator', 'Battery'], completedPM: 98, pendingPM: 5, rating: 4.5, status: 'Offline', phone: '+233 20 555 1234', email: 'kofi.asante@ipt.com', joinDate: '2021-01-10', checkins: 22 },
  { id: 4, name: 'Ama Boateng', region: 'North', skills: ['RF Equipment', 'Fiber', 'Cooling'], completedPM: 87, pendingPM: 14, rating: 4.3, status: 'On Site', phone: '+233 20 777 8888', email: 'ama.boateng@ipt.com', joinDate: '2021-06-20', checkins: 19 },
];

export const workOrders = [
  { id: 'WO-2026-0089', tower: 'TW-001', towerName: 'Accra Central Tower', type: 'Monthly PM', priority: 'High', status: 'In Progress', technician: 'Maria Santos', assigned: '2026-06-20', due: '2026-06-22', checklist: 'Generator PM', progress: 65 },
  { id: 'WO-2026-0090', tower: 'TW-002', towerName: 'Tema Industrial Site', type: 'Weekly PM', priority: 'Medium', status: 'Open', technician: 'James Osei', assigned: '2026-06-21', due: '2026-06-23', checklist: 'Battery Inspection', progress: 0 },
  { id: 'WO-2026-0091', tower: 'TW-003', towerName: 'Kumasi North Hub', type: 'Daily PM', priority: 'Critical', status: 'Overdue', technician: 'Maria Santos', assigned: '2026-06-19', due: '2026-06-20', checklist: 'Cooling System', progress: 30 },
  { id: 'WO-2026-0092', tower: 'TW-004', towerName: 'Takoradi Port Site', type: 'Monthly PM', priority: 'Medium', status: 'Pending Approval', technician: 'James Osei', assigned: '2026-06-18', due: '2026-06-21', checklist: 'RF Equipment', progress: 100 },
  { id: 'WO-2026-0093', tower: 'TW-005', towerName: 'Cape Coast Relay', type: 'Weekly PM', priority: 'Low', status: 'Completed', technician: 'Maria Santos', assigned: '2026-06-15', due: '2026-06-18', checklist: 'Fiber Inspection', progress: 100 },
  { id: 'WO-2026-0094', tower: 'TW-006', towerName: 'Tamale North Tower', type: 'Monthly PM', priority: 'High', status: 'Assigned', technician: 'James Osei', assigned: '2026-06-22', due: '2026-06-25', checklist: 'Grounding Check', progress: 0 },
  { id: 'WO-2026-0085', tower: 'TW-008', towerName: 'Ho Eastern Site', type: 'Daily PM', priority: 'Medium', status: 'Completed', technician: 'James Osei', assigned: '2026-06-21', due: '2026-06-21', checklist: 'Battery Inspection', progress: 100 },
];

export const pmSchedules = [
  { id: 'PM-001', tower: 'TW-001', towerName: 'Accra Central Tower', type: 'Monthly', nextDue: '2026-06-25', lastCompleted: '2026-05-25', checklist: 'Generator PM', technician: 'Maria Santos', status: 'Scheduled' },
  { id: 'PM-002', tower: 'TW-002', towerName: 'Tema Industrial Site', type: 'Weekly', nextDue: '2026-06-23', lastCompleted: '2026-06-16', checklist: 'Battery Inspection', technician: 'James Osei', status: 'Upcoming' },
  { id: 'PM-003', tower: 'TW-003', towerName: 'Kumasi North Hub', type: 'Daily', nextDue: '2026-06-22', lastCompleted: '2026-06-21', checklist: 'Cooling System', technician: 'Maria Santos', status: 'Due Today' },
  { id: 'PM-004', tower: 'TW-004', towerName: 'Takoradi Port Site', type: 'Monthly', nextDue: '2026-07-05', lastCompleted: '2026-06-05', checklist: 'RF Equipment', technician: 'James Osei', status: 'Scheduled' },
  { id: 'PM-005', tower: 'TW-005', towerName: 'Cape Coast Relay', type: 'Weekly', nextDue: '2026-06-24', lastCompleted: '2026-06-17', checklist: 'Fiber Inspection', technician: 'Maria Santos', status: 'Upcoming' },
  { id: 'PM-006', tower: 'TW-006', towerName: 'Tamale North Tower', type: 'Monthly', nextDue: '2026-06-28', lastCompleted: '2026-05-28', checklist: 'Grounding Check', technician: 'James Osei', status: 'Upcoming' },
  { id: 'PM-007', tower: 'TW-007', towerName: 'Sunyani Rural Hub', type: 'Daily', nextDue: '2026-06-20', lastCompleted: '2026-06-18', checklist: 'Battery Inspection', technician: 'Maria Santos', status: 'Overdue' },
];

export const checklistTemplates = {
  'Generator PM': [
    { id: 1, task: 'Check engine oil level', type: 'pass_fail', required: true },
    { id: 2, task: 'Inspect fuel level (%)', type: 'numeric', unit: '%', required: true },
    { id: 3, task: 'Check coolant level', type: 'pass_fail', required: true },
    { id: 4, task: 'Inspect battery terminals', type: 'pass_fail', required: true },
    { id: 5, task: 'Test generator startup', type: 'pass_fail', required: true },
    { id: 6, task: 'Check abnormal noise', type: 'pass_fail', required: true },
    { id: 7, task: 'Inspect belts and hoses', type: 'pass_fail', required: true },
    { id: 8, task: 'Verify ATS operation', type: 'pass_fail', required: true },
    { id: 9, task: 'Check fuel leakage', type: 'pass_fail', required: true },
    { id: 10, task: 'Measure output voltage (V)', type: 'numeric', unit: 'V', required: true },
    { id: 11, task: 'Record runtime hours', type: 'numeric', unit: 'hrs', required: true },
    { id: 12, task: 'Additional notes', type: 'text', required: false },
  ],
  'Battery Inspection': [
    { id: 1, task: 'Measure battery voltage (V)', type: 'numeric', unit: 'V', required: true },
    { id: 2, task: 'Check battery terminals', type: 'pass_fail', required: true },
    { id: 3, task: 'Inspect for corrosion', type: 'pass_fail', required: true },
    { id: 4, task: 'Verify charging status', type: 'pass_fail', required: true },
    { id: 5, task: 'Check battery temperature (°C)', type: 'numeric', unit: '°C', required: true },
    { id: 6, task: 'Inspect battery rack condition', type: 'pass_fail', required: true },
    { id: 7, task: 'Record specific gravity', type: 'numeric', unit: 'SG', required: false },
    { id: 8, task: 'Additional notes', type: 'text', required: false },
  ],
  'Rectifier Check': [
    { id: 1, task: 'Verify output voltage (V)', type: 'numeric', unit: 'V', required: true },
    { id: 2, task: 'Check alarm indicators', type: 'pass_fail', required: true },
    { id: 3, task: 'Inspect wiring connections', type: 'pass_fail', required: true },
    { id: 4, task: 'Verify module status', type: 'pass_fail', required: true },
    { id: 5, task: 'Check cooling fans', type: 'pass_fail', required: true },
    { id: 6, task: 'Record load current (A)', type: 'numeric', unit: 'A', required: true },
    { id: 7, task: 'Additional notes', type: 'text', required: false },
  ],
  'Cooling System': [
    { id: 1, task: 'Inspect AC operation', type: 'pass_fail', required: true },
    { id: 2, task: 'Check room temperature (°C)', type: 'numeric', unit: '°C', required: true },
    { id: 3, task: 'Verify airflow', type: 'pass_fail', required: true },
    { id: 4, task: 'Inspect air filters', type: 'pass_fail', required: true },
    { id: 5, task: 'Check cooling alarms', type: 'pass_fail', required: true },
    { id: 6, task: 'Inspect condenser unit', type: 'pass_fail', required: false },
    { id: 7, task: 'Additional notes', type: 'text', required: false },
  ],
  'Fiber Inspection': [
    { id: 1, task: 'Inspect fiber patch cords', type: 'pass_fail', required: true },
    { id: 2, task: 'Verify signal levels (dBm)', type: 'numeric', unit: 'dBm', required: true },
    { id: 3, task: 'Inspect connectors', type: 'pass_fail', required: true },
    { id: 4, task: 'Clean fiber ports', type: 'pass_fail', required: true },
    { id: 5, task: 'Check fiber routing', type: 'pass_fail', required: false },
    { id: 6, task: 'Additional notes', type: 'text', required: false },
  ],
  'RF Equipment': [
    { id: 1, task: 'Inspect antennas', type: 'pass_fail', required: true },
    { id: 2, task: 'Verify RF alarms', type: 'pass_fail', required: true },
    { id: 3, task: 'Check feeder cables', type: 'pass_fail', required: true },
    { id: 4, task: 'Inspect RRU status', type: 'pass_fail', required: true },
    { id: 5, task: 'Record signal levels (dBm)', type: 'numeric', unit: 'dBm', required: true },
    { id: 6, task: 'Check VSWR reading', type: 'numeric', unit: 'VSWR', required: false },
    { id: 7, task: 'Additional notes', type: 'text', required: false },
  ],
  'Grounding Check': [
    { id: 1, task: 'Inspect grounding cable', type: 'pass_fail', required: true },
    { id: 2, task: 'Measure grounding resistance (Ω)', type: 'numeric', unit: 'Ω', required: true },
    { id: 3, task: 'Verify grounding connections', type: 'pass_fail', required: true },
    { id: 4, task: 'Inspect lightning protection', type: 'pass_fail', required: true },
    { id: 5, task: 'Check earth rod condition', type: 'pass_fail', required: false },
    { id: 6, task: 'Additional notes', type: 'text', required: false },
  ],
};

export const pmComplianceTrend = [
  { month: 'Jan', compliance: 82, completed: 145, overdue: 32 },
  { month: 'Feb', compliance: 85, completed: 152, overdue: 27 },
  { month: 'Mar', compliance: 79, completed: 138, overdue: 36 },
  { month: 'Apr', compliance: 88, completed: 163, overdue: 22 },
  { month: 'May', compliance: 91, completed: 171, overdue: 17 },
  { month: 'Jun', compliance: 94, completed: 178, overdue: 11 },
];

export const siteStatusData = [
  { name: 'Active', value: 6, color: '#22c55e' },
  { name: 'Maintenance', value: 1, color: '#f59e0b' },
  { name: 'Offline', value: 1, color: '#ef4444' },
];

export const woStatusData = [
  { name: 'Completed', value: 2, color: '#22c55e' },
  { name: 'In Progress', value: 1, color: '#3b82f6' },
  { name: 'Assigned', value: 1, color: '#8b5cf6' },
  { name: 'Open', value: 1, color: '#94a3b8' },
  { name: 'Overdue', value: 1, color: '#ef4444' },
  { name: 'Pending Approval', value: 1, color: '#f59e0b' },
];

export const notifications = [
  { id: 1, type: 'overdue', title: 'PM Overdue', message: 'Kumasi North Hub daily PM is 2 days overdue', time: '2h ago', read: false },
  { id: 2, type: 'assignment', title: 'Work Order Assigned', message: 'WO-2026-0094 assigned to James Osei', time: '3h ago', read: false },
  { id: 3, type: 'upcoming', title: 'PM Due Tomorrow', message: 'Accra Central Tower monthly PM due on Jun 25', time: '5h ago', read: true },
  { id: 4, type: 'completed', title: 'PM Completed', message: 'Cape Coast Relay fiber inspection completed by Maria Santos', time: '1d ago', read: true },
  { id: 5, type: 'sla', title: 'SLA Alert', message: 'Sunyani Rural Hub offline - SLA breach imminent', time: '1d ago', read: false },
  { id: 6, type: 'system', title: 'System Update', message: 'Checklist templates updated for Q3 2026', time: '2d ago', read: true },
];
