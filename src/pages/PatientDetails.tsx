import { useState } from 'react';
import { LayoutGrid, List, Search } from 'lucide-react';

interface Patient {
  id: string;
  name: string;
  age: number;
  condition: string;
  ward: string;
  status: 'Stable' | 'Critical' | 'Recovering';
  doctor: string;
}

const patients: Patient[] = [
  { id: 'P-1001', name: 'Arjun Mehta', age: 54, condition: 'Cardiac Arrest', ward: 'ICU', status: 'Critical', doctor: 'Dr. Sharma' },
  { id: 'P-1002', name: 'Priya Nair', age: 34, condition: 'Pneumonia', ward: 'Gen-A', status: 'Recovering', doctor: 'Dr. Joshi' },
  { id: 'P-1003', name: 'Rahul Singh', age: 67, condition: 'Hypertension', ward: 'Cardio', status: 'Stable', doctor: 'Dr. Gupta' },
  { id: 'P-1004', name: 'Sneha Patil', age: 28, condition: 'Appendicitis', ward: 'Surgical', status: 'Recovering', doctor: 'Dr. Rao' },
  { id: 'P-1005', name: 'Vikram Reddy', age: 45, condition: 'Diabetes', ward: 'Endo', status: 'Stable', doctor: 'Dr. Iyer' },
  { id: 'P-1006', name: 'Ananya Das', age: 72, condition: 'Stroke', ward: 'Neuro', status: 'Critical', doctor: 'Dr. Bhat' },
];

const statusColors: Record<string, string> = {
  Critical: 'bg-red-500/10 text-red-400 border-red-500/20',
  Recovering: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  Stable: 'bg-green-500/10 text-green-400 border-green-500/20',
};

export default function PatientDetails() {
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [search, setSearch] = useState('');

  const filtered = patients.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.condition.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Patient Details</h1>
          <p className="text-slate-400 text-sm mt-1">{filtered.length} patients</p>
        </div>
        {/* View toggle */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search patients..."
              className="bg-slate-800 border border-slate-700 rounded-lg pl-8 pr-4 py-2 text-sm text-white focus:outline-none focus:border-cyan-500"
            />
          </div>
          <div className="flex bg-slate-800 border border-slate-700 rounded-lg p-1">
            <button
              onClick={() => setView('grid')}
              className={`p-1.5 rounded transition-colors ${view === 'grid' ? 'bg-cyan-500 text-slate-900' : 'text-slate-400 hover:text-white'}`}
            >
              <LayoutGrid size={16} />
            </button>
            <button
              onClick={() => setView('list')}
              className={`p-1.5 rounded transition-colors ${view === 'list' ? 'bg-cyan-500 text-slate-900' : 'text-slate-400 hover:text-white'}`}
            >
              <List size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Grid View */}
      {view === 'grid' && (
        <div className="grid grid-cols-3 gap-4">
          {filtered.map((p) => (
            <div key={p.id} className="bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-slate-600 transition-colors">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-white font-semibold">{p.name}</h3>
                  <p className="text-slate-500 text-xs">{p.id} · Age {p.age}</p>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full border ${statusColors[p.status]}`}>
                  {p.status}
                </span>
              </div>
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-slate-400"><span>Condition</span><span className="text-slate-200">{p.condition}</span></div>
                <div className="flex justify-between text-slate-400"><span>Ward</span><span className="text-slate-200">{p.ward}</span></div>
                <div className="flex justify-between text-slate-400"><span>Doctor</span><span className="text-slate-200">{p.doctor}</span></div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* List View */}
      {view === 'list' && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-800">
                {['Patient', 'Age', 'Condition', 'Ward', 'Doctor', 'Status'].map((h) => (
                  <th key={h} className="text-left text-xs text-slate-500 font-medium px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="border-b border-slate-800/50 hover:bg-slate-800/50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="text-sm text-white font-medium">{p.name}</div>
                    <div className="text-xs text-slate-500">{p.id}</div>
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-300">{p.age}</td>
                  <td className="px-4 py-3 text-sm text-slate-300">{p.condition}</td>
                  <td className="px-4 py-3 text-sm text-slate-300">{p.ward}</td>
                  <td className="px-4 py-3 text-sm text-slate-300">{p.doctor}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${statusColors[p.status]}`}>
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}