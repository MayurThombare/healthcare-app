import { Users, Activity, AlertCircle, TrendingUp } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const stats = [
  { label: 'Total Patients', value: '2,847', change: '+12%', icon: Users, color: 'text-cyan-400' },
  { label: 'Active Cases', value: '342', change: '+5%', icon: Activity, color: 'text-green-400' },
  { label: 'Critical Alerts', value: '14', change: '-3%', icon: AlertCircle, color: 'text-red-400' },
  { label: 'Recovery Rate', value: '94.2%', change: '+1.2%', icon: TrendingUp, color: 'text-amber-400' },
];

const admissionsData = [
  { day: 'Mon', admissions: 42 }, { day: 'Tue', admissions: 58 },
  { day: 'Wed', admissions: 35 }, { day: 'Thu', admissions: 67 },
  { day: 'Fri', admissions: 54 }, { day: 'Sat', admissions: 28 },
  { day: 'Sun', admissions: 22 },
];

export default function Dashboard() {
  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-slate-400 text-sm mt-1">Clinical overview — today</p>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {stats.map(({ label, value, change, icon: Icon, color }) => (
          <div key={label} className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-slate-400 text-xs">{label}</span>
              <Icon size={16} className={color} />
            </div>
            <div className="text-2xl font-bold text-white">{value}</div>
            <div className="text-xs text-green-400 mt-1">{change} this week</div>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
        <h2 className="text-white font-semibold mb-4">Weekly Admissions</h2>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={admissionsData}>
            <XAxis dataKey="day" stroke="#475569" tick={{ fill: '#94a3b8', fontSize: 12 }} />
            <YAxis stroke="#475569" tick={{ fill: '#94a3b8', fontSize: 12 }} />
            <Tooltip contentStyle={{ background: '#1e293b', border: 'none', borderRadius: 8 }} />
            <Line type="monotone" dataKey="admissions" stroke="#22d3ee" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}