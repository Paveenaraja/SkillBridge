import React from 'react';
import { Cpu, Heart, Shield, Globe, Github, Linkedin, Instagram, ArrowUp } from 'lucide-react';

interface FooterProps {
  onNavigate: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-zinc-900 border-t border-zinc-800 text-zinc-400 text-xs mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-white text-zinc-900 font-bold flex items-center justify-center font-mono">
                S
              </div>
              <span className="font-bold text-white text-base tracking-tight">SkillBridge <span className="text-zinc-400 font-normal">Edge</span></span>
            </div>
            <p className="text-zinc-400 leading-relaxed text-[11px] font-sans">
              Edge AI Career Discovery & Skill-to-Employment Intelligence Platform powered by VEGA ARIES V2 RISC-V SoC & TinyML.
            </p>
            <div className="flex items-center gap-2 pt-1 text-zinc-300 font-mono text-[11px]">
              <a href="#" className="px-2 py-1 bg-zinc-800 hover:bg-zinc-700 hover:text-white transition uppercase">LinkedIn</a>
              <a href="#" className="px-2 py-1 bg-zinc-800 hover:bg-zinc-700 hover:text-white transition uppercase">GitHub</a>
            </div>
          </div>

          {/* Core Journey Links */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-widest font-mono text-[10px] mb-3">Platform Journey</h4>
            <ul className="space-y-2 text-[11px]">
              <li><button onClick={() => onNavigate('discover')} className="hover:text-white transition font-mono">01. Discover Careers</button></li>
              <li><button onClick={() => onNavigate('assessment')} className="hover:text-white transition font-mono">02. TinyML Assessment</button></li>
              <li><button onClick={() => onNavigate('courses')} className="hover:text-white transition font-mono">03. Course Roadmaps</button></li>
              <li><button onClick={() => onNavigate('skills')} className="hover:text-white transition font-mono">04. Skill Gap Analysis</button></li>
              <li><button onClick={() => onNavigate('learn')} className="hover:text-white transition font-mono">05. Personalized Learning</button></li>
            </ul>
          </div>

          {/* Proof & Placement */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-widest font-mono text-[10px] mb-3">Proof & Placement</h4>
            <ul className="space-y-2 text-[11px]">
              <li><button onClick={() => onNavigate('practice')} className="hover:text-white transition font-mono">06. Practice Challenges</button></li>
              <li><button onClick={() => onNavigate('projects')} className="hover:text-white transition font-mono">07. Real-World Projects</button></li>
              <li><button onClick={() => onNavigate('passport')} className="hover:text-white transition font-mono">08. Digital Skill Passport</button></li>
              <li><button onClick={() => onNavigate('jobs')} className="hover:text-white transition font-mono">09. AI Job Matching</button></li>
              <li><button onClick={() => onNavigate('recruiter')} className="hover:text-white transition font-mono">10. Recruiter Dashboard</button></li>
            </ul>
          </div>

          {/* Architecture & Compliance */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-widest font-mono text-[10px] mb-3">Technology Stack</h4>
            <div className="space-y-2 text-[11px] text-zinc-400 font-mono">
              <p>• VEGA ARIES V2 RISC-V SoC</p>
              <p>• TinyML Int8 Quantized Model</p>
              <p>• Explainable AI Engine</p>
              <p>• Verification Skill Passport</p>
              <div className="pt-2 border-t border-zinc-800 flex items-center justify-between">
                <span className="text-[10px] text-zinc-500 uppercase">SIH Hackathon Build</span>
                <button onClick={scrollToTop} className="p-1 bg-zinc-800 hover:bg-zinc-700 text-white transition">
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

        </div>

        <div className="mt-8 pt-6 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between text-[11px] text-zinc-500 gap-2 font-mono">
          <p>© 2026 SkillBridge Edge. All rights reserved.</p>
          <p className="flex items-center gap-1 font-medium">
            <span>Edge AI + TinyML + Geometric Balance UI</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
