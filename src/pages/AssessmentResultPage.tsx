import React from 'react';
import {
  Cpu,
  Sparkles,
  Award,
  ArrowRight,
  BookOpen,
  Zap,
  CheckCircle2,
  AlertCircle,
  BarChart3,
  Compass
} from 'lucide-react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer
} from 'recharts';
import { EdgeInferenceResult } from '../types';

interface AssessmentResultPageProps {
  result: EdgeInferenceResult;
  onNavigate: (tab: string) => void;
}

export const AssessmentResultPage: React.FC<AssessmentResultPageProps> = ({ result, onNavigate }) => {
  const radarData = result.breakdown.map((item) => ({
    subject: item.category,
    A: item.score,
    fullMark: 100
  }));

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn text-slate-100">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-slate-950 border border-indigo-500/40 rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 bg-indigo-900/80 border border-indigo-500/40 text-cyan-300 px-3 py-1 rounded-full text-xs font-semibold">
              <Cpu className="w-3.5 h-3.5 text-cyan-400" />
              <span>VEGA TinyML Edge Inference Result</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
              Your Interest Profile
            </h1>
            <p className="text-xs sm:text-sm text-slate-300">
              Evaluated on-device in {result.latencyMs}ms using lightweight neural tensor classification.
            </p>
          </div>

          <div className="bg-slate-950/90 border border-indigo-500/30 p-4 rounded-2xl text-center shrink-0 space-y-1">
            <div className="text-[10px] uppercase font-bold text-slate-400">Primary Match</div>
            <div className="text-xl font-extrabold text-white">{result.primaryInterest}</div>
            <div className="inline-block bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-extrabold px-3 py-0.5 rounded-full">
              {result.confidence}% Confidence
            </div>
          </div>
        </div>
      </div>

      {/* Grid Section: Breakdown Radar + Explainable Factors */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Radar Chart */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-white flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-cyan-400" /> Domain Affinity Breakdown
            </h3>
            <span className="text-xs text-slate-400 font-medium">100-pt Scale</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="subject" stroke="#94a3b8" tick={{ fill: '#cbd5e1', fontSize: 11 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#475569" />
                <Radar name="Interest Score" dataKey="A" stroke="#22d3ee" fill="#0284c7" fillOpacity={0.6} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Explainable Factors */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-base text-white flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-amber-400" /> Why This Recommendation?
            </h3>
            <div className="space-y-3">
              {result.explainableFactors.map((factor, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 bg-slate-950/80 border border-slate-800 rounded-xl text-xs">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span className="text-slate-200 leading-relaxed font-medium">{factor}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Disclaimer Note */}
          <div className="p-3 bg-amber-950/30 border border-amber-500/30 rounded-xl text-[11px] text-amber-300 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
            <span>
              <strong>Disclaimer:</strong> This assessment provides exploratory guidance and should not be treated as a definitive career decision.
            </span>
          </div>
        </div>

      </div>

      {/* Recommended Course Areas */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4">
        <h3 className="font-bold text-lg text-white flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-indigo-400" /> Recommended Course Areas
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {result.recommendedCourseAreas.map((courseTitle, idx) => (
            <div
              key={idx}
              className="p-4 bg-slate-950 border border-slate-800 hover:border-indigo-500/60 rounded-xl flex items-center justify-between transition cursor-pointer group"
              onClick={() => onNavigate('courses')}
            >
              <div>
                <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider">Degree Option {idx + 1}</span>
                <h4 className="font-bold text-sm text-white group-hover:text-cyan-300 transition">{courseTitle}</h4>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition" />
            </div>
          ))}
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-indigo-950/60 border border-indigo-500/30 rounded-2xl">
        <div>
          <h4 className="font-bold text-sm text-white">Ready for your Skill Roadmap?</h4>
          <p className="text-xs text-slate-300">Compare your skills against industry standards or start practicing challenges.</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('skills')}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-4 py-2 rounded-xl text-xs transition"
          >
            View Skill Gap Analysis
          </button>
          <button
            onClick={() => onNavigate('learn')}
            className="bg-gradient-to-r from-cyan-400 to-blue-600 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs transition shadow-md"
          >
            Start Skill Roadmap
          </button>
        </div>
      </div>

    </div>
  );
};
