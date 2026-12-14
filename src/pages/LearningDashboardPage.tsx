import React, { useState } from 'react';
import { BookOpen, CheckCircle2, Play, Code2, FolderGit2, ArrowRight, Zap, Award, Sparkles, ExternalLink } from 'lucide-react';
import { LEARNING_MODULES } from '../data/mockData';

interface LearningDashboardPageProps {
  onNavigate: (tab: string) => void;
}

export const LearningDashboardPage: React.FC<LearningDashboardPageProps> = ({ onNavigate }) => {
  const [activeModuleId, setActiveModuleId] = useState(LEARNING_MODULES[1].id);
  const [resourceTab, setResourceTab] = useState<'learn' | 'practice' | 'apply'>('learn');

  const selectedModule = LEARNING_MODULES.find(m => m.id === activeModuleId) || LEARNING_MODULES[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn text-slate-100">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-slate-950 border border-indigo-500/40 rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 bg-indigo-900/80 border border-indigo-500/40 text-cyan-300 px-3 py-1 rounded-full text-xs font-semibold">
              <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
              <span>Personalized Skill Roadmap</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
              Your Learning Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-slate-300">
              Active Path: <strong className="text-cyan-300">AI & Data Science Intelligence</strong>
            </p>
          </div>

          <div className="bg-slate-950/90 border border-indigo-500/30 p-4 rounded-2xl text-center shrink-0 space-y-1">
            <div className="text-[10px] uppercase font-bold text-slate-400">Overall Path Completion</div>
            <div className="text-3xl font-black text-cyan-400">68%</div>
            <div className="w-32 bg-slate-800 h-2 rounded-full mx-auto overflow-hidden">
              <div className="bg-gradient-to-r from-cyan-400 to-indigo-500 h-full w-[68%]" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Modules Progress + Resource Viewer */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Module Progress Sidebar */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4 lg:col-span-1">
          <h3 className="font-bold text-sm uppercase tracking-wider text-indigo-400 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" /> Skill Progress Modules
          </h3>

          <div className="space-y-3">
            {[
              { id: 'mod-1', name: 'Python for Data Analysis', skill: 'Python', progress: 100, status: 'Completed' },
              { id: 'mod-2', name: 'SQL & Relational Queries', skill: 'SQL', progress: 80, status: 'In Progress' },
              { id: 'mod-3', name: 'Business Intelligence & Power BI', skill: 'Power BI', progress: 40, status: 'In Progress' },
              { id: 'mod-4', name: 'Inferential Statistics', skill: 'Statistics', progress: 65, status: 'In Progress' },
              { id: 'mod-5', name: 'Machine Learning Algorithms', skill: 'ML', progress: 25, status: 'Not Started' }
            ].map((m) => {
              const isSelected = activeModuleId === m.id;

              return (
                <div
                  key={m.id}
                  onClick={() => setActiveModuleId(m.id)}
                  className={`p-3.5 rounded-xl border cursor-pointer transition space-y-2 ${
                    isSelected
                      ? 'bg-indigo-950/80 border-cyan-400 text-white shadow-md'
                      : 'bg-slate-950/80 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold">{m.name}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      m.progress === 100 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
                    }`}>
                      {m.progress}%
                    </span>
                  </div>

                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${
                        m.progress === 100
                          ? 'bg-emerald-400'
                          : 'bg-gradient-to-r from-cyan-400 to-indigo-500'
                      }`}
                      style={{ width: `${m.progress}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Resource Viewer Tabs: Learn / Practice / Apply */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6 lg:col-span-2">
          
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <span className="text-[10px] uppercase font-bold text-cyan-400 tracking-wider">Active Module</span>
              <h2 className="text-xl font-extrabold text-white">{selectedModule.title}</h2>
            </div>

            {/* Learn / Practice / Apply Tabs */}
            <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
              <button
                onClick={() => setResourceTab('learn')}
                className={`px-3 py-1.5 rounded-lg font-bold transition ${
                  resourceTab === 'learn' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Learn
              </button>
              <button
                onClick={() => setResourceTab('practice')}
                className={`px-3 py-1.5 rounded-lg font-bold transition ${
                  resourceTab === 'practice' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Practice
              </button>
              <button
                onClick={() => setResourceTab('apply')}
                className={`px-3 py-1.5 rounded-lg font-bold transition ${
                  resourceTab === 'apply' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Apply
              </button>
            </div>
          </div>

          {/* Learn Tab */}
          {resourceTab === 'learn' && (
            <div className="space-y-3">
              <h4 className="font-bold text-xs uppercase text-slate-400 tracking-wider">
                Curated Documentation & Video Masterclasses
              </h4>
              {selectedModule.resources.learn.map((item, idx) => (
                <div key={idx} className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between gap-3 hover:border-indigo-500/50 transition">
                  <div>
                    <span className="text-[10px] font-bold text-cyan-400 uppercase">{item.type} • {item.duration}</span>
                    <h5 className="font-bold text-sm text-white mt-0.5">{item.title}</h5>
                  </div>
                  <a href="#" className="p-2 bg-indigo-950 text-cyan-300 rounded-lg hover:bg-indigo-900 transition">
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              ))}
            </div>
          )}

          {/* Practice Tab */}
          {resourceTab === 'practice' && (
            <div className="space-y-3">
              <h4 className="font-bold text-xs uppercase text-slate-400 tracking-wider">
                Interactive Coding & MCQ Exercises
              </h4>
              {selectedModule.resources.practice.map((item, idx) => (
                <div key={idx} className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between gap-3 hover:border-cyan-500/50 transition">
                  <div>
                    <span className="text-[10px] font-bold text-amber-400 uppercase">+{item.xp} XP • {item.difficulty}</span>
                    <h5 className="font-bold text-sm text-white mt-0.5">{item.title}</h5>
                  </div>
                  <button
                    onClick={() => onNavigate('practice')}
                    className="flex items-center gap-1.5 bg-cyan-400 text-slate-950 font-bold px-3.5 py-1.5 rounded-xl text-xs transition"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    <span>Solve Challenge</span>
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Apply Tab */}
          {resourceTab === 'apply' && (
            <div className="space-y-3">
              <h4 className="font-bold text-xs uppercase text-slate-400 tracking-wider">
                Industry Real-World Capstone Project
              </h4>
              {selectedModule.resources.apply.map((item, idx) => (
                <div key={idx} className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between gap-3 hover:border-amber-500/50 transition">
                  <div>
                    <span className="text-[10px] font-bold text-purple-400 uppercase">Real-World Case Study • {item.duration}</span>
                    <h5 className="font-bold text-sm text-white mt-0.5">{item.title}</h5>
                  </div>
                  <button
                    onClick={() => onNavigate('projects')}
                    className="flex items-center gap-1.5 bg-amber-400 text-slate-950 font-bold px-3.5 py-1.5 rounded-xl text-xs transition"
                  >
                    <FolderGit2 className="w-3.5 h-3.5" />
                    <span>Start Project</span>
                  </button>
                </div>
              ))}
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
