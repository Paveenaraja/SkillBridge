import React from 'react';
import { motion } from 'motion/react';
import {
  Cpu,
  Compass,
  Zap,
  ShieldCheck,
  WifiOff,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  XCircle,
  Play,
  Layers,
  GraduationCap,
  Briefcase,
  Activity,
  ChevronRight
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (tab: string) => void;
  onOpenEdgeModal: () => void;
}

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onOpenEdgeModal }) => {
  return (
    <div className="space-y-24 pb-20 pt-8 relative z-10">
      
      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
        >
          {/* Left Hero Main Block */}
          <motion.div 
            variants={fadeUp}
            className="lg:col-span-7 glass-card rounded-3xl p-8 sm:p-12 flex flex-col justify-between space-y-10 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl group-hover:bg-indigo-500/20 transition-all duration-700" />
            
            <div className="space-y-6 relative z-10">
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-white/5 border border-white/10 text-emerald-300 px-4 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-widest font-bold shadow-[0_0_15px_rgba(52,211,153,0.1)]">
                <Cpu className="w-3.5 h-3.5" />
                <span>VEGA ARIES V2 + TinyML On-Device Intelligence</span>
              </motion.div>

              <motion.h1 variants={fadeUp} className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                FIND YOUR PATH.<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-emerald-400">BUILD YOUR SKILLS.</span><br />
                PROVE YOUR TALENT.
              </motion.h1>

              <motion.p variants={fadeUp} className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-xl">
                AI-powered career discovery and skill intelligence that guides learners from course exploration to industry-ready employment.
              </motion.p>
            </div>

            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4 relative z-10">
              <button
                onClick={() => onNavigate('assessment')}
                className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-emerald-500 hover:from-indigo-400 hover:to-emerald-400 text-white font-bold uppercase tracking-wider px-8 py-4 rounded-xl text-xs transition-all duration-300 shadow-[0_0_20px_rgba(99,102,241,0.4)] hover:shadow-[0_0_30px_rgba(52,211,153,0.6)] hover:scale-105 active:scale-95"
              >
                <Cpu className="w-4 h-4" />
                <span>Take Career Assessment</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('discover')}
                className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 font-bold uppercase tracking-wider px-8 py-4 rounded-xl text-xs transition-all hover:border-white/30"
              >
                <Compass className="w-4 h-4" />
                <span>Explore Careers</span>
              </button>
            </motion.div>
          </motion.div>

          {/* Right Contrast Block - Hardware Visualizer */}
          <motion.div 
            variants={fadeUp}
            className="lg:col-span-5 glass-card rounded-3xl p-8 flex flex-col justify-between space-y-8 border-t-2 border-t-emerald-500/50 relative overflow-hidden group"
          >
            <div className="absolute bottom-0 right-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000" />
            
            <div className="space-y-6 relative z-10">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-400 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>VEGA ARIES V2 SOC</span>
                </div>
                <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[9px] font-mono uppercase px-2 py-1 rounded">
                  12ms Inference
                </span>
              </div>

              <h3 className="text-2xl font-bold tracking-tight text-white leading-tight">
                Zero-Cloud On-Device Classification
              </h3>

              <p className="text-sm text-slate-400 leading-relaxed">
                Lightweight neural classification evaluates career interests in 12 milliseconds without internet dependency, maintaining full privacy on-device.
              </p>

              <div className="space-y-3 pt-2 font-mono text-xs">
                <div className="p-3 bg-white/5 border border-white/5 rounded-xl flex justify-between items-center text-slate-300 backdrop-blur-sm">
                  <span className="text-slate-500">Memory:</span>
                  <span className="text-white font-semibold">24.2 KB SRAM / 64 KB</span>
                </div>
                <div className="p-3 bg-white/5 border border-white/5 rounded-xl flex justify-between items-center text-slate-300 backdrop-blur-sm">
                  <span className="text-slate-500">Board:</span>
                  <span className="text-white font-semibold">C-DAC VEGA RISC-V</span>
                </div>
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex justify-between items-center text-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.1)]">
                  <span className="text-emerald-500">Accuracy:</span>
                  <span className="font-bold">87% Confidence</span>
                </div>
              </div>
            </div>

            <button
              onClick={onOpenEdgeModal}
              className="w-full flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold uppercase tracking-wider text-xs py-4 rounded-xl transition-all border border-white/10 hover:border-white/30 backdrop-blur-md relative z-10 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]"
            >
              <Play className="w-4 h-4 text-emerald-400" />
              <span>Simulate Hardware</span>
            </button>
          </motion.div>
        </motion.div>

        {/* Platform Architecture Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-12 glass-card rounded-3xl p-8"
        >
          <div className="text-left text-xs font-mono font-bold uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2 border-b border-white/10 pb-3">
            <Layers className="w-4 h-4 text-indigo-400" />
            <span>SkillBridge Connected Journey</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { step: '01', name: 'INTEREST', icon: Compass, color: 'text-blue-400' },
              { step: '02', name: 'EDGE AI', icon: Cpu, color: 'text-indigo-400' },
              { step: '03', name: 'SKILLS', icon: Zap, color: 'text-emerald-400' },
              { step: '04', name: 'LEARNING', icon: GraduationCap, color: 'text-amber-400' },
              { step: '05', name: 'PROJECTS', icon: Activity, color: 'text-rose-400' },
              { step: '06', name: 'EMPLOYMENT', icon: Briefcase, color: 'text-purple-400' }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  whileHover={{ scale: 1.05, y: -5 }}
                  key={idx}
                  className="p-5 bg-white/5 border border-white/10 hover:border-white/30 rounded-2xl transition-all flex flex-col items-start justify-between gap-4 group cursor-pointer backdrop-blur-sm"
                  onClick={() => {
                    if (item.name === 'INTEREST' || item.name === 'EDGE AI') onNavigate('assessment');
                    else if (item.name === 'SKILLS') onNavigate('skills');
                    else if (item.name === 'LEARNING') onNavigate('learn');
                    else if (item.name === 'PROJECTS') onNavigate('projects');
                    else onNavigate('jobs');
                  }}
                >
                  <div className="w-full flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-slate-500">{item.step}</span>
                    <Icon className={`w-5 h-5 ${item.color} opacity-70 group-hover:opacity-100 transition-opacity`} />
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-200 tracking-wider group-hover:text-white transition-colors">{item.name}</span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* PROBLEM SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-10 border-b border-white/10 pb-6"
        >
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-indigo-400">CHALLENGE ANALYSIS</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-2">
              The Career Journey Is Broken
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-md mt-4 md:mt-0 font-sans">
            Traditional education portals create severe gaps between student interest, learning, and job readiness.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { id: '01', title: 'Confused Choices', desc: 'Many students struggle to understand which course matches their strengths.' },
            { id: '02', title: 'Hidden Skill Gaps', desc: 'Students don\'t know which specific practical skills they need for the industry.' },
            { id: '03', title: 'Theory Over Practice', desc: 'Completing theoretical courses does not always translate to engineering capability.' },
            { id: '04', title: 'Skill-Job Mismatch', desc: 'Recruiters struggle to identify quality candidates without verified evidence.' }
          ].map((prob, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              key={prob.id}
              className="p-8 bg-white/5 border border-white/10 rounded-3xl space-y-4 hover:bg-white/10 transition-colors backdrop-blur-md"
            >
              <span className="text-xs font-mono font-bold text-indigo-400 block border-b border-white/10 pb-2">PROBLEM {prob.id}</span>
              <h3 className="font-bold text-white text-lg">{prob.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed font-sans">{prob.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Broken Journey vs SkillBridge Edge Comparison */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 p-2 rounded-3xl glass-card overflow-hidden"
        >
          <div className="space-y-4 p-8 bg-slate-900/50 rounded-2xl border border-white/5">
            <h4 className="font-bold text-sm font-mono uppercase tracking-widest text-slate-300 flex items-center gap-2">
              <XCircle className="w-5 h-5 text-rose-500" /> Traditional Disconnected Model
            </h4>
            <div className="flex items-center justify-center gap-3 py-4 text-xs font-mono font-bold text-slate-400 bg-black/20 rounded-xl border border-white/5">
              <span>COURSE</span> <span className="text-rose-500/50">×</span>
              <span>SKILLS</span> <span className="text-rose-500/50">×</span>
              <span>PROJECTS</span> <span className="text-rose-500/50">×</span>
              <span>JOBS</span>
            </div>
            <p className="text-sm text-slate-500 font-sans leading-relaxed">
              Fragmented platforms, unverified certificates, guesswork career choices, and high hiring mismatch.
            </p>
          </div>

          <div className="space-y-4 p-8 bg-gradient-to-br from-indigo-900/40 to-emerald-900/40 rounded-2xl border border-emerald-500/20 relative overflow-hidden group">
            <div className="absolute inset-0 bg-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <h4 className="font-bold text-sm font-mono uppercase tracking-widest text-white flex items-center gap-2 relative z-10">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" /> SkillBridge Edge Model
            </h4>
            <div className="flex items-center justify-center flex-wrap gap-2 py-4 text-[11px] font-mono font-bold text-emerald-300 bg-black/40 rounded-xl border border-emerald-500/20 relative z-10 shadow-inner">
              <span>COURSE</span> <span className="text-slate-600">→</span>
              <span>SKILLS</span> <span className="text-slate-600">→</span>
              <span>PRACTICE</span> <span className="text-slate-600">→</span>
              <span>PROJECTS</span> <span className="text-slate-600">→</span>
              <span className="text-white font-black text-sm drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">JOBS</span>
            </div>
            <p className="text-sm text-slate-300 font-sans leading-relaxed relative z-10">
              End-to-end intelligence: On-device Edge AI, personalized roadmaps, verified project evidence, and seamless AI job matching.
            </p>
          </div>
        </motion.div>
      </section>

      {/* HOW IT WORKS Timeline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 border-b border-white/10 pb-6">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-400">THE WORKFLOW</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-2">
              6-Step Career Journey
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-md mt-4 md:mt-0 font-sans">
            From initial curiosity to verified employment with undeniable proof of competence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { step: '01', title: 'Discover', desc: 'Take an AI-powered interest assessment on Edge hardware or web.', action: 'Take Assessment', tab: 'assessment', color: 'from-blue-500/20 to-transparent' },
            { step: '02', title: 'Choose', desc: 'Explore career pathways and aligned college course programs.', action: 'Explore Careers', tab: 'discover', color: 'from-indigo-500/20 to-transparent' },
            { step: '03', title: 'Learn', desc: 'Follow a personalized skill development roadmap with curated resources.', action: 'View Roadmap', tab: 'learn', color: 'from-purple-500/20 to-transparent' },
            { step: '04', title: 'Practice', desc: 'Solve exercises, coding problems, and technical challenges.', action: 'Start Challenges', tab: 'practice', color: 'from-pink-500/20 to-transparent' },
            { step: '05', title: 'Prove', desc: 'Complete real-world industry projects and build your digital Passport.', action: 'View Projects', tab: 'projects', color: 'from-rose-500/20 to-transparent' },
            { step: '06', title: 'Get Hired', desc: 'Match your demonstrated, verified skills directly with hiring recruiters.', action: 'View Job Matches', tab: 'jobs', color: 'from-emerald-500/20 to-transparent' }
          ].map((item, i) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              key={item.step}
              className={`p-8 bg-gradient-to-br ${item.color} glass-card border border-white/10 rounded-3xl space-y-4 hover:border-white/30 transition-all duration-300 group flex flex-col justify-between`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="text-2xl font-mono font-bold text-white opacity-80">{item.step}</span>
                  <div className="w-2 h-2 rounded-full bg-white/50 group-hover:bg-white group-hover:scale-150 transition-all" />
                </div>
                <h3 className="font-bold text-xl text-white">{item.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed font-sans">{item.desc}</p>
              </div>
              <button
                onClick={() => onNavigate(item.tab)}
                className="pt-4 flex items-center gap-2 text-xs font-mono font-bold text-emerald-400 hover:text-emerald-300 uppercase tracking-wider group/btn"
              >
                <span>{item.action}</span>
                <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="max-w-4xl mx-auto px-4 text-center space-y-8 pt-10 pb-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-card rounded-3xl p-12 border border-emerald-500/30 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-emerald-500/10" />
          
          <div className="relative z-10 space-y-6">
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
              Your Future Shouldn't Depend on Guesswork.
            </h2>
            <p className="text-base text-slate-300 max-w-2xl mx-auto font-sans">
              Discover your direction. Build the right skills. Prove what you can do. Find where you belong.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-6">
              <button
                onClick={() => onNavigate('assessment')}
                className="bg-gradient-to-r from-indigo-500 to-emerald-500 hover:from-indigo-400 hover:to-emerald-400 text-white font-bold uppercase tracking-wider px-8 py-4 rounded-xl text-xs transition-all shadow-[0_0_20px_rgba(52,211,153,0.4)] hover:shadow-[0_0_30px_rgba(52,211,153,0.6)] hover:scale-105"
              >
                Start Your Journey
              </button>
              <button
                onClick={() => onNavigate('discover')}
                className="glass hover:bg-white/10 text-white font-bold uppercase tracking-wider px-8 py-4 rounded-xl text-xs border border-white/20 transition-all hover:scale-105"
              >
                Explore Platform
              </button>
            </div>
          </div>
        </motion.div>
      </section>

    </div>
  );
};
