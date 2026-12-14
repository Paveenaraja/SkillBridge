import React from 'react';
import { Cpu, ChevronRight, Play, Award, CheckCircle2, RefreshCw } from 'lucide-react';

interface HackathonDemoBarProps {
  currentStep: number;
  onSelectStep: (step: number) => void;
  onResetDemo: () => void;
}

export const DEMO_STEPS = [
  { step: 1, title: '1. Landing', page: 'home', desc: 'Hero & Architecture' },
  { step: 2, title: '2. Assessment', page: 'assessment', desc: 'Take 15-Q Quiz' },
  { step: 3, title: '3. VEGA Edge AI', page: 'edge-modal', desc: 'TinyML Local Inference' },
  { step: 4, title: '4. Interest Result', page: 'result', desc: 'Tech & Computing 87%' },
  { step: 5, title: '5. Recommended Courses', page: 'courses', desc: 'Explore AI & DS Degrees' },
  { step: 6, title: '6. Selected Course', page: 'courses-detail', desc: 'B.Tech AI & DS Roadmap' },
  { step: 7, title: '7. Required Skills', page: 'skills', desc: 'Skill Requirements' },
  { step: 8, title: '8. Skill Gap Analysis', page: 'skills', desc: 'You vs Industry Requirements' },
  { step: 9, title: '9. Learning Roadmap', page: 'learn', desc: 'Personalized Modules' },
  { step: 10, title: '10. Practice Challenge', page: 'practice', desc: 'Solve SQL / Coding' },
  { step: 11, title: '11. Industry Project', page: 'projects', desc: 'Real-world Milestones' },
  { step: 12, title: '12. Project Evidence', page: 'projects-detail', desc: 'Verified Code Evidence' },
  { step: 13, title: '13. Skill Passport', page: 'passport', desc: 'Digital Verified Proof' },
  { step: 14, title: '14. Job Matching', page: 'jobs', desc: '92% Compatibility Match' },
  { step: 15, title: '15. Why You Match', page: 'job-detail', desc: 'Explainable AI Match' }
];

export const HackathonDemoBar: React.FC<HackathonDemoBarProps> = ({
  currentStep,
  onSelectStep,
  onResetDemo
}) => {
  return (
    <div className="bg-zinc-900 border-b border-zinc-800 text-white text-xs px-3 py-2 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-2 shrink-0">
          <span className="inline-flex items-center gap-1 bg-white text-zinc-900 font-bold px-2 py-0.5 text-[10px] uppercase tracking-wider font-mono">
            <Award className="w-3.5 h-3.5 text-zinc-900" /> SIH Hackathon Demo Flow
          </span>
          <span className="text-zinc-400 font-mono text-xs hidden sm:inline">
            Step <strong className="text-white">{currentStep}</strong> of 15
          </span>
        </div>

        {/* Scrollable Step Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto py-1 no-scrollbar">
          {DEMO_STEPS.map((s) => {
            const isActive = s.step === currentStep;
            const isPassed = s.step < currentStep;

            return (
              <button
                key={s.step}
                onClick={() => onSelectStep(s.step)}
                title={s.desc}
                className={`flex items-center gap-1 px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-white text-zinc-900 font-bold'
                    : isPassed
                    ? 'bg-zinc-800 text-emerald-400 hover:bg-zinc-700'
                    : 'bg-zinc-800/80 text-zinc-400 hover:bg-zinc-700 hover:text-zinc-200'
                }`}
              >
                {isPassed ? (
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                ) : isActive ? (
                  <Play className="w-3 h-3 fill-zinc-900 text-zinc-900" />
                ) : (
                  <span className="w-3 h-3 text-[10px] text-center font-mono text-zinc-500">{s.step}</span>
                )}
                <span>{s.title.split('. ')[1]}</span>
              </button>
            );
          })}
        </div>

        {/* Next & Reset */}
        <div className="flex items-center gap-2 shrink-0 font-mono">
          <button
            onClick={() => onSelectStep(currentStep < 15 ? currentStep + 1 : 1)}
            className="flex items-center gap-1 bg-white hover:bg-zinc-100 text-zinc-900 font-bold px-2.5 py-1 text-xs uppercase transition"
          >
            <span>{currentStep < 15 ? 'Next' : 'Restart'}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={onResetDemo}
            title="Reset Demo Data"
            className="p-1 text-zinc-400 hover:text-white transition"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
