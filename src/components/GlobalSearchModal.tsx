import React, { useState } from 'react';
import { Search, X, Compass, BookOpen, Code2, FolderGit2, Briefcase, ArrowRight } from 'lucide-react';
import { CAREERS_LIST, COURSES_LIST, REAL_WORLD_PROJECTS, JOBS_LIST } from '../data/mockData';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (tab: string) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({ isOpen, onClose, onNavigate }) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const filteredCareers = CAREERS_LIST.filter(c =>
    c.title.toLowerCase().includes(query.toLowerCase()) ||
    c.requiredSkills.some(s => s.toLowerCase().includes(query.toLowerCase()))
  );

  const filteredCourses = COURSES_LIST.filter(c =>
    c.title.toLowerCase().includes(query.toLowerCase()) ||
    c.domain.toLowerCase().includes(query.toLowerCase())
  );

  const filteredProjects = REAL_WORLD_PROJECTS.filter(p =>
    p.title.toLowerCase().includes(query.toLowerCase()) ||
    p.skills.some(s => s.toLowerCase().includes(query.toLowerCase()))
  );

  const filteredJobs = JOBS_LIST.filter(j =>
    j.title.toLowerCase().includes(query.toLowerCase()) ||
    j.company.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl max-w-2xl w-full text-slate-100 shadow-2xl overflow-hidden">
        
        {/* Search Bar Input */}
        <div className="p-4 border-b border-slate-800 flex items-center gap-3">
          <Search className="w-5 h-5 text-cyan-400 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search careers, courses, skills, projects, jobs (e.g. 'Python', 'Data Analyst')..."
            className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
          />
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Suggested Quick Tags */}
        <div className="p-3 bg-slate-950/60 border-b border-slate-800 flex items-center gap-2 overflow-x-auto text-xs no-scrollbar">
          <span className="text-slate-400 font-semibold text-[11px]">Popular:</span>
          {['Python', 'SQL', 'Data Analyst', 'Power BI', 'TinyML', 'Full Stack'].map(tag => (
            <button
              key={tag}
              onClick={() => setQuery(tag)}
              className="bg-slate-800 hover:bg-slate-700 text-cyan-300 px-2.5 py-1 rounded-md transition text-xs"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Search Results Container */}
        <div className="p-4 max-h-[420px] overflow-y-auto space-y-4 text-xs">
          
          {/* Careers */}
          {filteredCareers.length > 0 && (
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-400 mb-2 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" /> Careers ({filteredCareers.length})
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {filteredCareers.map(c => (
                  <div
                    key={c.id}
                    onClick={() => {
                      onNavigate('discover');
                      onClose();
                    }}
                    className="p-2.5 bg-slate-950 border border-slate-800 hover:border-indigo-500 rounded-xl cursor-pointer transition flex items-center justify-between"
                  >
                    <div>
                      <div className="font-bold text-white text-xs">{c.title}</div>
                      <div className="text-[10px] text-slate-400">{c.avgSalaryRange}</div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Courses */}
          {filteredCourses.length > 0 && (
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 mb-2 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" /> Course Programs ({filteredCourses.length})
              </div>
              <div className="grid grid-cols-1 gap-2">
                {filteredCourses.map(c => (
                  <div
                    key={c.id}
                    onClick={() => {
                      onNavigate('courses');
                      onClose();
                    }}
                    className="p-2.5 bg-slate-950 border border-slate-800 hover:border-cyan-500 rounded-xl cursor-pointer transition flex items-center justify-between"
                  >
                    <div>
                      <div className="font-bold text-white text-xs">{c.title}</div>
                      <div className="text-[10px] text-slate-400">{c.domain} • {c.durationYears} Years</div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {filteredProjects.length > 0 && (
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-amber-400 mb-2 flex items-center gap-1.5">
                <FolderGit2 className="w-3.5 h-3.5" /> Real-World Projects ({filteredProjects.length})
              </div>
              <div className="grid grid-cols-1 gap-2">
                {filteredProjects.map(p => (
                  <div
                    key={p.id}
                    onClick={() => {
                      onNavigate('projects');
                      onClose();
                    }}
                    className="p-2.5 bg-slate-950 border border-slate-800 hover:border-amber-500 rounded-xl cursor-pointer transition flex items-center justify-between"
                  >
                    <div>
                      <div className="font-bold text-white text-xs">{p.title}</div>
                      <div className="text-[10px] text-slate-400">{p.industry} • +{p.xp} XP</div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Jobs */}
          {filteredJobs.length > 0 && (
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 mb-2 flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5" /> Matched Job Openings ({filteredJobs.length})
              </div>
              <div className="grid grid-cols-1 gap-2">
                {filteredJobs.map(j => (
                  <div
                    key={j.id}
                    onClick={() => {
                      onNavigate('jobs');
                      onClose();
                    }}
                    className="p-2.5 bg-slate-950 border border-slate-800 hover:border-emerald-500 rounded-xl cursor-pointer transition flex items-center justify-between"
                  >
                    <div>
                      <div className="font-bold text-white text-xs">{j.title}</div>
                      <div className="text-[10px] text-slate-400">{j.company} • {j.location} • {j.overallMatch}% Match</div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
