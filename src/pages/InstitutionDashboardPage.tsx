import React from 'react';
import { Building2, GraduationCap, Users, TrendingUp, AlertTriangle, BarChart3, CheckCircle2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface InstitutionDashboardPageProps {
  onNavigate: (tab: string) => void;
}

export const InstitutionDashboardPage: React.FC<InstitutionDashboardPageProps> = ({ onNavigate }) => {
  const skillDistributionData = [
    { skill: 'Python', readiness: 84 },
    { skill: 'SQL', readiness: 68 },
    { skill: 'Statistics', readiness: 58 },
    { skill: 'Power BI', readiness: 42 },
    { skill: 'Web Dev', readiness: 79 }
  ];

  const careerInterestPie = [
    { name: 'AI & Data Science', value: 45, color: '#22d3ee' },
    { name: 'Software Development', value: 30, color: '#818cf8' },
    { name: 'Embedded IoT & TinyML', value: 15, color: '#f59e0b' },
    { name: 'Cybersecurity', value: 10, color: '#10b981' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn text-slate-100">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-950 via-slate-900 to-slate-950 border border-amber-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 bg-amber-900/80 border border-amber-500/40 text-amber-300 px-3 py-1 rounded-full text-xs font-semibold">
              <Building2 className="w-3.5 h-3.5 text-amber-400" />
              <span>College & Academic Placement Intelligence</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
              Student Employability Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-slate-300">
              Institutional performance analytics for curriculum alignment and placement readiness.
            </p>
          </div>

          <div className="flex gap-2">
            <div className="bg-slate-950 border border-amber-500/30 p-3.5 rounded-2xl text-center shrink-0">
              <div className="text-[10px] uppercase font-bold text-slate-400">Assessed Students</div>
              <div className="text-2xl font-black text-amber-400">1,250</div>
            </div>
            <div className="bg-slate-950 border border-emerald-500/30 p-3.5 rounded-2xl text-center shrink-0">
              <div className="text-[10px] uppercase font-bold text-slate-400">Industry Ready</div>
              <div className="text-2xl font-black text-emerald-400">62%</div>
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Skill Distribution Bar Chart */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h3 className="font-bold text-base text-white flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-cyan-400" /> Batch Skill Competency Scores (%)
          </h3>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={skillDistributionData}>
                <XAxis dataKey="skill" stroke="#94a3b8" tick={{ fill: '#cbd5e1', fontSize: 11 }} />
                <YAxis domain={[0, 100]} stroke="#475569" />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff' }} />
                <Bar dataKey="readiness" fill="#38bdf8" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Career Interest Pie Chart */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h3 className="font-bold text-base text-white flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-indigo-400" /> Student Career Interest Distribution
          </h3>

          <div className="h-60 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={careerInterestPie} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4} dataKey="value">
                  {careerInterestPie.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="flex flex-wrap justify-center gap-3 text-xs">
            {careerInterestPie.map((item, i) => (
              <span key={i} className="flex items-center gap-1.5 font-semibold text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                {item.name} ({item.value}%)
              </span>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
