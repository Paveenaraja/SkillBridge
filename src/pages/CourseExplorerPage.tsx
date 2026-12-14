import React, { useState } from 'react';
import { BookOpen, Search, ArrowRight, CheckCircle2, ChevronRight, X, Sparkles, Layers } from 'lucide-react';
import { COURSES_LIST } from '../data/mockData';
import { Course } from '../types';

interface CourseExplorerPageProps {
  onNavigate: (tab: string) => void;
}

export const CourseExplorerPage: React.FC<CourseExplorerPageProps> = ({ onNavigate }) => {
  const [selectedDomain, setSelectedDomain] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCourseModal, setActiveCourseModal] = useState<Course | null>(null);

  const domains = ['All', 'AI & Data Science', 'Software Engineering', 'Electronics & Hardware'];

  const filteredCourses = COURSES_LIST.filter((c) => {
    const matchesDomain = selectedDomain === 'All' || c.domain === selectedDomain;
    const matchesQuery =
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.coreSubjects.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesDomain && matchesQuery;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn text-slate-100">
      
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 bg-indigo-950/80 border border-indigo-500/40 text-cyan-300 px-3 py-1 rounded-full text-xs font-semibold">
          <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
          <span>Curriculum & Degree Intelligence</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          Course & Degree Explorer
        </h1>
        <p className="text-sm text-slate-300 max-w-2xl">
          Explore industry-aligned undergraduate engineering and computer science programs with 4-year learning roadmaps.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-900/90 border border-slate-800 p-4 rounded-2xl">
        <div className="relative w-full sm:w-96">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search courses or subjects (e.g. 'Data Science', 'SQL')..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto py-1 no-scrollbar text-xs">
          {domains.map((dom) => (
            <button
              key={dom}
              onClick={() => setSelectedDomain(dom)}
              className={`px-3 py-1.5 rounded-xl font-semibold transition whitespace-nowrap ${
                selectedDomain === dom
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {dom}
            </button>
          ))}
        </div>
      </div>

      {/* Course Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <div
            key={course.id}
            className="bg-slate-900/90 border border-slate-800 hover:border-indigo-500/60 rounded-2xl p-6 space-y-4 transition group shadow-lg flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="bg-indigo-950/80 text-cyan-300 border border-indigo-800/60 text-[10px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-wider">
                  {course.code}
                </span>
                <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                  {course.industryDemandScore}% Industry Demand
                </span>
              </div>

              <div>
                <h3 className="font-bold text-lg text-white group-hover:text-cyan-300 transition">
                  {course.title}
                </h3>
                <p className="text-xs text-slate-400 font-medium mt-1">
                  Domain: {course.domain} • Duration: {course.durationYears} Years
                </p>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                {course.overview}
              </p>

              <div>
                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                  Core Subjects Covered
                </div>
                <div className="flex flex-wrap gap-1">
                  {course.coreSubjects.slice(0, 4).map((sub, i) => (
                    <span key={i} className="bg-slate-950 text-slate-300 border border-slate-800 text-[10px] px-2 py-0.5 rounded-md">
                      {sub}
                    </span>
                  ))}
                  {course.coreSubjects.length > 4 && (
                    <span className="text-[10px] text-cyan-400 font-bold self-center">
                      +{course.coreSubjects.length - 4} more
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-2">
              <span className="text-[11px] text-slate-400 font-semibold">
                Difficulty: <span className="text-indigo-300">{course.difficulty}</span>
              </span>
              <button
                onClick={() => setActiveCourseModal(course)}
                className="flex items-center gap-1.5 bg-indigo-600/80 hover:bg-indigo-600 text-white font-bold px-3.5 py-1.5 rounded-xl text-xs transition"
              >
                <span>View Roadmap</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Course Detail Roadmap Modal */}
      {activeCourseModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-slate-900 border border-slate-700/80 rounded-2xl max-w-3xl w-full p-6 text-slate-100 shadow-2xl relative overflow-hidden space-y-6 max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <span className="bg-indigo-950 text-cyan-300 border border-indigo-800 text-[10px] font-bold px-2.5 py-0.5 rounded-md uppercase">
                  {activeCourseModal.code}
                </span>
                <h3 className="font-extrabold text-xl text-white mt-1">{activeCourseModal.title}</h3>
              </div>
              <button
                onClick={() => setActiveCourseModal(null)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              {activeCourseModal.overview}
            </p>

            {/* 4-Year Visual Roadmap Timeline */}
            <div>
              <h4 className="font-bold text-xs uppercase text-cyan-400 tracking-wider mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4" /> 4-Year Academic Learning Roadmap
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeCourseModal.roadmap.map((yearObj, idx) => (
                  <div key={idx} className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-indigo-400">{yearObj.year}</span>
                      <span className="text-[11px] font-bold text-white">{yearObj.title}</span>
                    </div>
                    <div className="space-y-1 pt-1 border-t border-slate-900">
                      {yearObj.subjects.map((s, i) => (
                        <div key={i} className="text-[11px] text-slate-300 flex items-center gap-1.5">
                          <CheckCircle2 className="w-3 h-3 text-cyan-400 shrink-0" />
                          <span>{s}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-3">
              <button
                onClick={() => {
                  setActiveCourseModal(null);
                  onNavigate('skills');
                }}
                className="w-full bg-gradient-to-r from-cyan-500 to-indigo-600 text-slate-950 font-bold py-2.5 rounded-xl text-xs transition shadow-md"
              >
                Compare Your Skills Against This Degree
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
