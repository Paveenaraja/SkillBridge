import React, { useState } from 'react';
import { Briefcase, Search, ArrowRight, CheckCircle2, AlertTriangle, Sparkles, X, MapPin, Building2, BarChart3 } from 'lucide-react';
import { JOBS_LIST } from '../data/mockData';
import { JobMatch } from '../types';

interface JobMatchingPageProps {
  onNavigate: (tab: string) => void;
}

export const JobMatchingPage: React.FC<JobMatchingPageProps> = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeJobModal, setActiveJobModal] = useState<JobMatch | null>(null);

  const filteredJobs = JOBS_LIST.filter(
    (j) =>
      j.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.skillsMatchBreakdown.matchedSkills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn text-slate-100">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-slate-950 border border-indigo-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 bg-indigo-900/80 border border-indigo-500/40 text-cyan-300 px-3 py-1 rounded-full text-xs font-semibold">
            <Briefcase className="w-3.5 h-3.5 text-cyan-400" />
            <span>AI Skill-to-Job Matching Engine</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
            Find Jobs That Match Your Skills
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
            Our explainable AI algorithm calculates job compatibility based on your verified Skill Passport evidence.
          </p>
        </div>
      </div>

      {/* Search Input */}
      <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl flex items-center gap-3">
        <Search className="w-4 h-4 text-slate-400 shrink-0" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search jobs, skills, or companies (e.g. 'Data Analyst', 'TechNova')..."
          className="w-full bg-transparent text-xs text-white placeholder-slate-500 focus:outline-none"
        />
      </div>

      {/* Job Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredJobs.map((job) => (
          <div
            key={job.id}
            className="bg-slate-900/90 border border-slate-800 hover:border-emerald-500/60 rounded-2xl p-6 space-y-4 transition group shadow-xl flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">{job.company}</span>
                  <h3 className="font-extrabold text-lg text-white group-hover:text-emerald-300 transition">
                    {job.title}
                  </h3>
                </div>

                <div className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 p-2 rounded-2xl text-center shrink-0">
                  <div className="text-[9px] uppercase font-bold text-slate-300">Match</div>
                  <div className="text-xl font-black">{job.overallMatch}%</div>
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs text-slate-400">
                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-slate-500" /> {job.location}</span>
                <span>•</span>
                <span className="font-bold text-emerald-400">{job.salary}</span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                {job.description}
              </p>

              {/* Matched vs Missing Skills */}
              <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
                <div className="text-[11px] font-bold text-slate-400 uppercase">Skill Match Breakdown:</div>
                <div className="flex flex-wrap gap-1.5 text-xs">
                  {job.skillsMatchBreakdown.matchedSkills.map((s) => (
                    <span key={s} className="bg-emerald-950/80 text-emerald-300 border border-emerald-800/60 text-[11px] px-2.5 py-0.5 rounded-md font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" /> {s}
                    </span>
                  ))}
                  {job.skillsMatchBreakdown.missingSkills.map((s) => (
                    <span key={s} className="bg-rose-950/80 text-rose-300 border border-rose-800/60 text-[11px] px-2.5 py-0.5 rounded-md font-bold flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3 text-rose-400" /> {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-2">
              <span className="text-[11px] text-slate-400">{job.experienceLevel}</span>
              <button
                onClick={() => setActiveJobModal(job)}
                className="flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs transition shadow-md"
              >
                <span>View Match Breakdown</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Explainable Job Match Modal */}
      {activeJobModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-slate-900 border border-slate-700/80 rounded-2xl max-w-2xl w-full p-6 text-slate-100 shadow-2xl relative overflow-hidden space-y-6 max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <span className="text-xs font-bold text-emerald-400 uppercase">{activeJobModal.company}</span>
                <h3 className="font-extrabold text-xl text-white mt-0.5">{activeJobModal.title}</h3>
              </div>
              <button
                onClick={() => setActiveJobModal(null)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Overall Score */}
            <div className="p-4 bg-emerald-950/60 border border-emerald-500/40 rounded-2xl flex items-center justify-between">
              <div>
                <h4 className="font-extrabold text-lg text-white">Why You Match This Job</h4>
                <p className="text-xs text-emerald-300">Explainable AI compatibility score analysis</p>
              </div>
              <div className="text-3xl font-black text-emerald-400">{activeJobModal.overallMatch}%</div>
            </div>

            {/* Score Breakdown Bars */}
            <div className="space-y-3">
              <h4 className="font-bold text-xs uppercase text-slate-400 tracking-wider">Score Factor Weights</h4>

              <div className="space-y-2 text-xs font-semibold">
                <div>
                  <div className="flex justify-between mb-1">
                    <span>Required Core Skills (50% max)</span>
                    <span className="text-emerald-400">{activeJobModal.scoreBreakdown.requiredSkills} / 50</span>
                  </div>
                  <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                    <div className="bg-emerald-400 h-full" style={{ width: `${(activeJobModal.scoreBreakdown.requiredSkills / 50) * 100}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span>AI Assessment Score (20% max)</span>
                    <span className="text-cyan-400">{activeJobModal.scoreBreakdown.assessmentScore} / 20</span>
                  </div>
                  <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                    <div className="bg-cyan-400 h-full" style={{ width: `${(activeJobModal.scoreBreakdown.assessmentScore / 20) * 100}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span>Project Evidence Proof (15% max)</span>
                    <span className="text-amber-400">{activeJobModal.scoreBreakdown.projectsScore} / 15</span>
                  </div>
                  <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                    <div className="bg-amber-400 h-full" style={{ width: `${(activeJobModal.scoreBreakdown.projectsScore / 15) * 100}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span>Education & Experience (15% max)</span>
                    <span className="text-indigo-400">{activeJobModal.scoreBreakdown.experienceScore} / 15</span>
                  </div>
                  <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                    <div className="bg-indigo-400 h-full" style={{ width: `${(activeJobModal.scoreBreakdown.experienceScore / 15) * 100}%` }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Recommendation Box */}
            <div className="p-4 bg-indigo-950/60 border border-indigo-500/40 rounded-xl space-y-1 text-xs">
              <span className="font-bold text-cyan-300 uppercase tracking-wider text-[10px]">Recommended Before Applying:</span>
              <p className="text-slate-200">{activeJobModal.recommendedBeforeApplying}</p>
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-3">
              <button
                onClick={() => {
                  alert("Application submitted! Your verified Skill Passport has been transmitted to recruiter.");
                  setActiveJobModal(null);
                }}
                className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold py-3 rounded-xl text-xs transition shadow-lg shadow-emerald-500/20"
              >
                Apply With Verified Skill Passport
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
