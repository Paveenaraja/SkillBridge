import React from 'react';
import { Sparkles, Users, Cpu, Award, Briefcase, Activity, Shield } from 'lucide-react';

interface AdminDashboardPageProps {
  onNavigate: (tab: string) => void;
}

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn text-slate-100">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-950 via-slate-900 to-slate-950 border border-purple-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 bg-purple-900/80 border border-purple-500/40 text-purple-300 px-3 py-1 rounded-full text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>Platform Governance & System Intelligence</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
            SkillBridge Edge Platform Control
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Real-time telemetry on TinyML Edge assessments, Skill Passports minted, and corporate hiring matches.
          </p>
        </div>
      </div>

      {/* High Level Platform Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-1 shadow-lg">
          <div className="flex items-center justify-between text-xs text-slate-400 font-bold uppercase">
            <span>Total Active Learners</span>
            <Users className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-black text-white">14,820</div>
          <div className="text-[10px] text-emerald-400 font-bold">+18% this month</div>
        </div>

        <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-1 shadow-lg">
          <div className="flex items-center justify-between text-xs text-slate-400 font-bold uppercase">
            <span>Edge AI Assessments</span>
            <Cpu className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-2xl font-black text-white">38,910</div>
          <div className="text-[10px] text-cyan-400 font-bold">11.4ms Avg Latency</div>
        </div>

        <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-1 shadow-lg">
          <div className="flex items-center justify-between text-xs text-slate-400 font-bold uppercase">
            <span>Skill Passports Minted</span>
            <Award className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-black text-white">9,450</div>
          <div className="text-[10px] text-amber-400 font-bold">Verifiable Cryptographic Signatures</div>
        </div>

        <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-1 shadow-lg">
          <div className="flex items-center justify-between text-xs text-slate-400 font-bold uppercase">
            <span>Job Matches Placed</span>
            <Briefcase className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-white">3,120</div>
          <div className="text-[10px] text-emerald-400 font-bold">92%+ Employer Satisfaction</div>
        </div>

      </div>

    </div>
  );
};
