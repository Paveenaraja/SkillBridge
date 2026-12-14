import React from 'react';
import { Zap, CheckCircle2, AlertTriangle, ArrowRight, BookOpen, Code2, Target } from 'lucide-react';
import { SKILL_GAP_ITEMS } from '../data/mockData';

interface SkillGapPageProps {
  onNavigate: (tab: string) => void;
}

export const SkillGapPage: React.FC<SkillGapPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn text-slate-100">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-slate-950 border border-indigo-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 bg-indigo-900/80 border border-indigo-500/40 text-cyan-300 px-3 py-1 rounded-full text-xs font-semibold">
              <Target className="w-3.5 h-3.5 text-cyan-400" />
              <span>Skill Gap Intelligence Engine</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
              Know Your Skill Gap
            </h1>
            <p className="text-xs sm:text-sm text-slate-300">
              Target Role: <strong className="text-cyan-300">Data Analyst (Junior to Mid Level)</strong>
            </p>
          </div>

          <button
            onClick={() => onNavigate('learn')}
            className="flex items-center gap-2 bg-gradient-to-r from-cyan-400 to-blue-600 text-slate-950 font-extrabold px-5 py-3 rounded-xl text-xs transition shadow-lg shadow-cyan-500/20 shrink-0"
          >
            <span>Start Skill Roadmap</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Skill Gap Comparison Table */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="font-bold text-base text-white flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" /> Skill Competency Matrix
          </h3>
          <span className="text-xs text-slate-400 font-medium">Updated 12 Aug 2026</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 text-[11px] font-bold uppercase tracking-wider">
                <th className="py-3 px-3">Skill & Category</th>
                <th className="py-3 px-3">Current Score</th>
                <th className="py-3 px-3">Target Required</th>
                <th className="py-3 px-3">Readiness Status</th>
                <th className="py-3 px-3">Actionable Next Step</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-medium">
              {SKILL_GAP_ITEMS.map((item, idx) => {
                const gapVal = item.requiredProficiency - item.currentProficiency;

                return (
                  <tr key={idx} className="hover:bg-slate-950/60 transition">
                    <td className="py-3.5 px-3">
                      <div className="font-bold text-white text-xs">{item.skill}</div>
                      <div className="text-[10px] text-slate-500">{item.category}</div>
                    </td>

                    <td className="py-3.5 px-3 font-bold text-cyan-300">
                      {item.currentProficiency}%
                    </td>

                    <td className="py-3.5 px-3 font-bold text-slate-300">
                      {item.requiredProficiency}%
                    </td>

                    <td className="py-3.5 px-3">
                      {item.status === 'Ready' && (
                        <span className="inline-flex items-center gap-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                          <CheckCircle2 className="w-3 h-3" /> Ready
                        </span>
                      )}
                      {item.status === 'Minor Gap' && (
                        <span className="inline-flex items-center gap-1 bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                          <AlertTriangle className="w-3 h-3" /> Minor Gap (-{gapVal}%)
                        </span>
                      )}
                      {item.status === 'Critical Gap' && (
                        <span className="inline-flex items-center gap-1 bg-rose-500/20 text-rose-300 border border-rose-500/40 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                          <AlertTriangle className="w-3 h-3" /> Gap (-{gapVal}%)
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-3 text-slate-300 text-[11px] leading-relaxed">
                      {item.recommendation}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Action Steps */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-2">
          <div className="text-xs font-bold uppercase text-cyan-400">Step 1</div>
          <h4 className="font-bold text-white text-sm">Complete SQL Intermediate</h4>
          <p className="text-xs text-slate-400">Solve 2 window-function query challenges to close the 20% SQL gap.</p>
          <button onClick={() => onNavigate('practice')} className="text-xs text-cyan-400 font-bold hover:underline pt-1 inline-block">
            Practice SQL Now →
          </button>
        </div>

        <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-2">
          <div className="text-xs font-bold uppercase text-amber-400">Step 2</div>
          <h4 className="font-bold text-white text-sm">Build Power BI Dashboard</h4>
          <p className="text-xs text-slate-400">Complete Retail Sales Intelligence project to master DAX measures.</p>
          <button onClick={() => onNavigate('projects')} className="text-xs text-amber-400 font-bold hover:underline pt-1 inline-block">
            Start Project →
          </button>
        </div>

        <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-2">
          <div className="text-xs font-bold uppercase text-emerald-400">Step 3</div>
          <h4 className="font-bold text-white text-sm">Mint Skill Passport</h4>
          <p className="text-xs text-slate-400">Verify scores to unlock 92% match rating with top recruiters.</p>
          <button onClick={() => onNavigate('passport')} className="text-xs text-emerald-400 font-bold hover:underline pt-1 inline-block">
            View Skill Passport →
          </button>
        </div>
      </div>

    </div>
  );
};
