import React, { useState } from 'react';
import { FolderGit2, CheckCircle2, Circle, ArrowRight, Zap, X, Award, ExternalLink, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { REAL_WORLD_PROJECTS } from '../data/mockData';
import { RealWorldProject } from '../types';

interface ProjectsPageProps {
  onNavigate: (tab: string) => void;
  onAddXp: (amount: number) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onNavigate, onAddXp }) => {
  const [activeProject, setActiveProject] = useState<RealWorldProject | null>(null);
  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>({
    'm1-t1': true,
    'm1-t2': true,
    'm2-t1': true
  });

  const handleToggleTask = (taskId: string) => {
    setCompletedTasks((prev) => ({ ...prev, [taskId]: !prev[taskId] }));
  };

  const handleFinishProject = () => {
    confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
    if (activeProject) onAddXp(activeProject.xp);
    setActiveProject(null);
    onNavigate('passport');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn text-slate-100">
      
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 bg-indigo-950/80 border border-indigo-500/40 text-cyan-300 px-3 py-1 rounded-full text-xs font-semibold">
          <FolderGit2 className="w-3.5 h-3.5 text-cyan-400" />
          <span>Industry Real-World Projects & Capstones</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          Build Skills by Solving Real Problems
        </h1>
        <p className="text-sm text-slate-300 max-w-2xl">
          Complete sponsored industry projects with real-world datasets, structured milestone checklists, and automated code review evidence.
        </p>
      </div>

      {/* Projects List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {REAL_WORLD_PROJECTS.map((proj) => (
          <div
            key={proj.id}
            className="bg-slate-900/90 border border-slate-800 hover:border-amber-500/60 rounded-2xl p-6 space-y-4 transition group shadow-xl flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="bg-indigo-950/80 text-cyan-300 border border-indigo-800/60 text-[10px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-wider">
                  {proj.industry}
                </span>
                <span className="bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                  <Zap className="w-3 h-3 fill-amber-300" /> +{proj.xp} XP
                </span>
              </div>

              <div>
                <h3 className="font-bold text-lg text-white group-hover:text-amber-300 transition">
                  {proj.title}
                </h3>
                <p className="text-xs text-slate-400 font-medium mt-1">
                  Sponsor: <span className="text-slate-200">{proj.companySponsor}</span>
                </p>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                {proj.summary}
              </p>

              <div>
                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                  Skills Verified
                </div>
                <div className="flex flex-wrap gap-1">
                  {proj.skills.map((s) => (
                    <span key={s} className="bg-slate-950 text-slate-300 border border-slate-800 text-[10px] px-2 py-0.5 rounded-md">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-2">
              <span className="text-[11px] text-slate-400 font-semibold">
                Est. Time: <span className="text-cyan-300">{proj.estimatedHours} Hours</span>
              </span>
              <button
                onClick={() => setActiveProject(proj)}
                className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs transition shadow-md"
              >
                <span>Start Project</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Project Detail & Milestones Modal */}
      {activeProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-slate-900 border border-slate-700/80 rounded-2xl max-w-3xl w-full p-6 text-slate-100 shadow-2xl relative overflow-hidden space-y-6 max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <span className="bg-amber-950 text-amber-300 border border-amber-800 text-[10px] font-bold px-2.5 py-0.5 rounded-md uppercase">
                  Sponsor: {activeProject.companySponsor}
                </span>
                <h3 className="font-extrabold text-xl text-white mt-1">{activeProject.title}</h3>
              </div>
              <button
                onClick={() => setActiveProject(null)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2">
              <h4 className="font-bold text-xs uppercase text-indigo-400 tracking-wider">Problem Statement</h4>
              <p className="text-xs text-slate-300 bg-slate-950 p-3 rounded-xl border border-slate-800 leading-relaxed">
                {activeProject.problemStatement}
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="font-bold text-xs uppercase text-cyan-400 tracking-wider">Dataset Information</h4>
              <p className="text-xs text-slate-300 bg-slate-950 p-3 rounded-xl border border-slate-800 font-mono">
                {activeProject.datasetInfo}
              </p>
            </div>

            {/* Milestones Checklist */}
            <div className="space-y-3">
              <h4 className="font-bold text-xs uppercase text-amber-400 tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" /> Project Milestones & Checklist
              </h4>

              <div className="space-y-3">
                {activeProject.milestones.map((ms) => (
                  <div key={ms.id} className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-white">Milestone {ms.id}: {ms.title}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        ms.status === 'Completed' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-400'
                      }`}>
                        {ms.status}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400">{ms.description}</p>

                    <div className="pt-2 border-t border-slate-900 space-y-1.5">
                      {ms.taskChecklist.map((task, idx) => {
                        const taskId = `m${ms.id}-t${idx}`;
                        const isChecked = !!completedTasks[taskId];

                        return (
                          <div
                            key={idx}
                            onClick={() => handleToggleTask(taskId)}
                            className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer hover:text-white"
                          >
                            {isChecked ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                            ) : (
                              <Circle className="w-4 h-4 text-slate-600 shrink-0" />
                            )}
                            <span className={isChecked ? 'line-through text-slate-500' : ''}>{task}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-3">
              <button
                onClick={handleFinishProject}
                className="w-full bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-bold py-2.5 rounded-xl text-xs transition shadow-lg shadow-amber-500/20"
              >
                Submit Project & Mint Skill Passport Evidence (+{activeProject.xp} XP)
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
