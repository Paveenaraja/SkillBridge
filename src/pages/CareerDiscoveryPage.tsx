import React, { useState } from 'react';
import { Compass, Search, Filter, ArrowRight, Zap, TrendingUp, CheckCircle2, ChevronRight, X } from 'lucide-react';
import { CAREERS_LIST } from '../data/mockData';
import { Career } from '../types';

interface CareerDiscoveryPageProps {
  onNavigate: (tab: string, careerId?: string) => void;
}

export const CareerDiscoveryPage: React.FC<CareerDiscoveryPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCareerModal, setActiveCareerModal] = useState<Career | null>(null);

  const categories = [
    'All',
    'AI & Data',
    'Software Development',
    'Cybersecurity',
    'Electronics',
    'Design',
    'Business',
    'Healthcare',
    'Finance',
    'Engineering',
    'Emerging Technologies'
  ];

  const filteredCareers = CAREERS_LIST.filter((career) => {
    const matchesCategory = selectedCategory === 'All' || career.category === selectedCategory;
    const matchesQuery =
      career.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      career.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      career.requiredSkills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn text-slate-100">
      
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 bg-indigo-950/80 border border-indigo-500/40 text-cyan-300 px-3 py-1 rounded-full text-xs font-semibold">
          <Compass className="w-3.5 h-3.5 text-cyan-400" />
          <span>Career Pathways & Intelligence</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          Discover What Fits You
        </h1>
        <p className="text-sm text-slate-300 max-w-2xl">
          Explore high-demand careers based on your interests, strengths, skill requirements, and market trends.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-900/90 border border-slate-800 p-4 rounded-2xl">
        <div className="relative w-full sm:w-96">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search career, skill, or keywords (e.g. 'Data', 'Python')..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
          />
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto py-1 no-scrollbar text-xs">
          {categories.slice(0, 6).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl font-semibold transition whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Careers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCareers.map((career) => (
          <div
            key={career.id}
            className="bg-slate-900/90 border border-slate-800 hover:border-indigo-500/60 rounded-2xl p-6 space-y-4 transition group shadow-lg flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="bg-indigo-950/80 text-cyan-300 border border-indigo-800/60 text-[10px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-wider">
                  {career.category}
                </span>
                <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2.5 py-0.5 rounded-full">
                  <TrendingUp className="w-3 h-3" /> {career.demand} Demand
                </span>
              </div>

              <div>
                <h3 className="font-bold text-lg text-white group-hover:text-cyan-300 transition">
                  {career.title}
                </h3>
                <p className="text-xs text-slate-400 font-medium mt-1">
                  Avg Salary: <strong className="text-slate-200">{career.avgSalaryRange}</strong> • {career.growthRate}
                </p>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                {career.description}
              </p>

              <div>
                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                  Required Core Skills
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {career.requiredSkills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-slate-950 text-slate-300 border border-slate-800 text-[11px] px-2.5 py-0.5 rounded-md font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-2">
              <span className="text-[11px] text-slate-400 font-semibold">
                Difficulty: <span className="text-indigo-300">{career.difficulty}</span>
              </span>
              <button
                onClick={() => setActiveCareerModal(career)}
                className="flex items-center gap-1.5 bg-indigo-600/80 hover:bg-indigo-600 text-white font-bold px-3.5 py-1.5 rounded-xl text-xs transition"
              >
                <span>Explore Career</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Career Detail Modal */}
      {activeCareerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-slate-900 border border-slate-700/80 rounded-2xl max-w-2xl w-full p-6 text-slate-100 shadow-2xl relative overflow-hidden space-y-5 max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <span className="bg-indigo-950 text-cyan-300 border border-indigo-800 text-[10px] font-bold px-2.5 py-0.5 rounded-md uppercase">
                  {activeCareerModal.category}
                </span>
                <h3 className="font-extrabold text-xl text-white mt-1">{activeCareerModal.title}</h3>
              </div>
              <button
                onClick={() => setActiveCareerModal(null)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800 text-center text-xs">
              <div>
                <div className="text-slate-500 font-semibold">Salary Range</div>
                <div className="font-bold text-emerald-400 mt-0.5">{activeCareerModal.avgSalaryRange}</div>
              </div>
              <div>
                <div className="text-slate-500 font-semibold">Industry Growth</div>
                <div className="font-bold text-cyan-300 mt-0.5">{activeCareerModal.growthRate}</div>
              </div>
              <div>
                <div className="text-slate-500 font-semibold">Demand Level</div>
                <div className="font-bold text-amber-300 mt-0.5">{activeCareerModal.demand}</div>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              {activeCareerModal.description}
            </p>

            <div>
              <h4 className="font-bold text-xs uppercase text-indigo-400 tracking-wider mb-2">
                Recommended Degree & Course Programs
              </h4>
              <div className="space-y-1.5 text-xs">
                {activeCareerModal.recommendedCourseAreas.map((course, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between hover:border-cyan-500/50 cursor-pointer"
                    onClick={() => {
                      setActiveCareerModal(null);
                      onNavigate('courses');
                    }}
                  >
                    <span className="font-bold text-white">{course}</span>
                    <ChevronRight className="w-4 h-4 text-slate-500" />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-bold text-xs uppercase text-indigo-400 tracking-wider mb-2">
                Typical Career Progress Pathway
              </h4>
              <div className="flex items-center gap-2 overflow-x-auto text-xs py-1">
                {activeCareerModal.careerPathways.map((step, idx) => (
                  <React.Fragment key={idx}>
                    <span className="bg-slate-950 border border-slate-800 text-slate-200 px-3 py-1.5 rounded-xl font-bold whitespace-nowrap">
                      {step}
                    </span>
                    {idx < activeCareerModal.careerPathways.length - 1 && (
                      <span className="text-slate-500 font-bold">→</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-3">
              <button
                onClick={() => {
                  setActiveCareerModal(null);
                  onNavigate('assessment');
                }}
                className="w-full bg-gradient-to-r from-cyan-500 to-indigo-600 text-slate-950 font-bold py-2.5 rounded-xl text-xs transition shadow-md"
              >
                Take Assessment for This Career
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
