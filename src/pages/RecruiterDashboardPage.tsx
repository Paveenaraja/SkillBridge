import React, { useState } from 'react';
import { Briefcase, Search, CheckCircle2, ShieldCheck, Award, Users, Filter, ArrowRight } from 'lucide-react';
import { RECRUITER_CANDIDATES } from '../data/mockData';

interface RecruiterDashboardPageProps {
  onNavigate: (tab: string) => void;
}

export const RecruiterDashboardPage: React.FC<RecruiterDashboardPageProps> = ({ onNavigate }) => {
  const [skillFilter, setSkillFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const skillsList = ['All', 'Python', 'SQL', 'TinyML', 'React', 'PostgreSQL'];

  const filteredCandidates = RECRUITER_CANDIDATES.filter((c) => {
    const matchesSkill = skillFilter === 'All' || c.verifiedSkills.includes(skillFilter);
    const matchesQuery =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.role.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSkill && matchesQuery;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn text-slate-100">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-950 border border-emerald-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 bg-emerald-900/80 border border-emerald-500/40 text-emerald-300 px-3 py-1 rounded-full text-xs font-semibold">
              <Briefcase className="w-3.5 h-3.5 text-emerald-400" />
              <span>Recruiter Talent Intelligence Portal</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
              Verified Candidate Talent Pipeline
            </h1>
            <p className="text-xs sm:text-sm text-slate-300">
              Discover skill-verified candidates with digital evidence logs and project code proof.
            </p>
          </div>

          <div className="bg-slate-950 border border-emerald-500/30 p-4 rounded-2xl text-center shrink-0 space-y-1">
            <div className="text-[10px] uppercase font-bold text-slate-400">Total Talent Pool</div>
            <div className="text-3xl font-black text-emerald-400">1,284</div>
            <div className="text-[10px] text-slate-400 font-semibold">742 Skill-Ready</div>
          </div>
        </div>
      </div>

      {/* Candidate Filters */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-900/90 border border-slate-800 p-4 rounded-2xl">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search candidate name or role..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto py-1 no-scrollbar text-xs">
          <span className="text-slate-400 font-semibold text-[11px] shrink-0">Verified Skill:</span>
          {skillsList.map((sk) => (
            <button
              key={sk}
              onClick={() => setSkillFilter(sk)}
              className={`px-3 py-1.5 rounded-xl font-semibold transition whitespace-nowrap ${
                skillFilter === sk
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {sk}
            </button>
          ))}
        </div>
      </div>

      {/* Candidates List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredCandidates.map((cand) => (
          <div
            key={cand.id}
            className="bg-slate-900/90 border border-slate-800 hover:border-emerald-500/60 rounded-2xl p-6 space-y-4 transition shadow-xl"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-indigo-950 border border-indigo-500/40 flex items-center justify-center font-black text-cyan-400 text-lg">
                  {cand.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-white flex items-center gap-1.5">
                    {cand.name}
                    {cand.passportVerified && <ShieldCheck className="w-4 h-4 text-cyan-400" />}
                  </h3>
                  <p className="text-xs text-slate-300 font-medium">{cand.role}</p>
                  <p className="text-[10px] text-slate-400">{cand.education} • {cand.location}</p>
                </div>
              </div>

              <div className="bg-emerald-950/80 border border-emerald-500/40 p-2.5 rounded-xl text-center">
                <div className="text-[9px] uppercase font-bold text-slate-300">Match Rating</div>
                <div className="text-lg font-black text-emerald-400">{cand.matchPercentage}%</div>
              </div>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
              <div className="text-[10px] font-bold text-slate-400 uppercase">Verified Skill Ledger:</div>
              <div className="flex flex-wrap gap-1.5 text-xs">
                {cand.verifiedSkills.map((s) => (
                  <span key={s} className="bg-slate-950 text-cyan-300 border border-slate-800 text-[11px] px-2.5 py-0.5 rounded-md font-medium flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-cyan-400" /> {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium">Projects Built: <strong className="text-white">{cand.projectsCompleted} Verified</strong></span>
              <button
                onClick={() => onNavigate('passport')}
                className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold px-3.5 py-1.5 rounded-xl transition shadow-md"
              >
                Inspect Passport Evidence
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
