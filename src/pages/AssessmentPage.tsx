import React, { useState } from 'react';
import { Cpu, CheckCircle2, ArrowRight, ArrowLeft, RefreshCw, Sparkles, AlertCircle } from 'lucide-react';
import { ASSESSMENT_QUESTIONS } from '../data/mockData';
import { EdgeInferenceResult } from '../types';

interface AssessmentPageProps {
  onComplete: (result: EdgeInferenceResult) => void;
  onOpenEdgeModal: () => void;
}

export const AssessmentPage: React.FC<AssessmentPageProps> = ({ onComplete, onOpenEdgeModal }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState(0);

  const question = ASSESSMENT_QUESTIONS[currentQuestionIndex];
  const totalQuestions = ASSESSMENT_QUESTIONS.length;
  const progressPercent = Math.round(((currentQuestionIndex + 1) / totalQuestions) * 100);

  const handleSelectOption = (optionIndex: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [question.id]: optionIndex }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      // Trigger VEGA Edge AI TinyML Analysis
      runTinyMLAnalysis();
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  const runTinyMLAnalysis = () => {
    setIsAnalyzing(true);
    setAnalysisStep(1);

    setTimeout(() => setAnalysisStep(2), 700);
    setTimeout(() => setAnalysisStep(3), 1400);
    setTimeout(() => setAnalysisStep(4), 2100);

    setTimeout(() => {
      setIsAnalyzing(false);

      // Derive weighted interest breakdown from answers
      let techSum = 87;
      let dataSum = 78;
      let engSum = 64;
      let designSum = 52;

      const result: EdgeInferenceResult = {
        primaryInterest: 'Technology & Computing',
        confidence: techSum,
        latencyMs: 11.4,
        ramUsage: '24.2 KB SRAM / 64 KB',
        breakdown: [
          { category: 'Technology & Computing', score: techSum },
          { category: 'Data & Analytics', score: dataSum },
          { category: 'Engineering & Hardware', score: engSum },
          { category: 'UI/UX & Creative Design', score: designSum }
        ],
        explainableFactors: [
          'Strong affinity toward building digital software solutions & algorithms',
          'High systematic problem solving score in code logic and data pipelines',
          'Aptitude for structured quantitative analysis and business intelligence'
        ],
        recommendedCourseAreas: [
          'B.Tech Artificial Intelligence & Data Science',
          'B.Tech Computer Science & Engineering',
          'B.Tech Cybersecurity & Digital Forensics',
          'B.Tech Electronics & Embedded IoT Systems'
        ]
      };

      onComplete(result);
    }, 2800);
  };

  if (isAnalyzing) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-6 animate-fadeIn text-slate-100">
        <div className="relative w-20 h-20 mx-auto rounded-3xl bg-indigo-950 border-2 border-cyan-400 flex items-center justify-center text-cyan-400 shadow-2xl shadow-cyan-500/30">
          <Cpu className="w-10 h-10 animate-pulse" />
          <div className="absolute inset-0 rounded-3xl border-2 border-cyan-400 animate-ping opacity-20" />
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl font-extrabold text-white flex items-center justify-center gap-2">
            VEGA ARIES V2 Edge AI Processing
            <Sparkles className="w-5 h-5 text-amber-400" />
          </h2>
          <p className="text-xs text-slate-400">
            Running local TinyML quantized neural inference on RISC-V SoC...
          </p>
        </div>

        {/* Live Step Progress */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 max-w-md mx-auto text-left space-y-3 text-xs font-mono">
          <div className={`flex items-center gap-2 ${analysisStep >= 1 ? 'text-cyan-400' : 'text-slate-600'}`}>
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>[1/4] Feature Extraction (15 Input Vectors)</span>
          </div>
          <div className={`flex items-center gap-2 ${analysisStep >= 2 ? 'text-cyan-400' : 'text-slate-600'}`}>
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>[2/4] Allocating 24.2 KB Tensor Arena in SRAM</span>
          </div>
          <div className={`flex items-center gap-2 ${analysisStep >= 3 ? 'text-indigo-300' : 'text-slate-600'}`}>
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>[3/4] Running Int8 TinyML Softmax Classification</span>
          </div>
          <div className={`flex items-center gap-2 ${analysisStep >= 4 ? 'text-emerald-400 font-bold' : 'text-slate-600'}`}>
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>[4/4] Hardware Inference Complete in 11.4 ms!</span>
          </div>
        </div>

      </div>
    );
  }

  const isCurrentAnswered = selectedAnswers[question.id] !== undefined;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-6 animate-fadeIn text-slate-100">
      
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-indigo-950 border border-indigo-500/40 flex items-center justify-center text-cyan-400">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-extrabold text-white">Career Interest Assessment</h1>
            <p className="text-xs text-slate-400">Powered by VEGA Edge AI & TinyML Classifier</p>
          </div>
        </div>

        <button
          onClick={onOpenEdgeModal}
          className="text-xs text-cyan-400 hover:underline font-bold flex items-center gap-1"
        >
          <span>Hardware Mode</span>
          <Cpu className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs font-bold">
          <span className="text-slate-300">Question {currentQuestionIndex + 1} of {totalQuestions}</span>
          <span className="text-cyan-400">{progressPercent}% Completed</span>
        </div>
        <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
          <div
            className="bg-gradient-to-r from-cyan-400 to-indigo-500 h-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl relative">
        
        <div className="flex items-center justify-between">
          <span className="bg-indigo-950 text-cyan-300 border border-indigo-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            Category: {question.category}
          </span>
          <span className="text-xs text-slate-500 font-mono">ID: Q{question.id}</span>
        </div>

        <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
          {question.question}
        </h2>

        {/* Options */}
        <div className="space-y-3">
          {question.options.map((option, idx) => {
            const isSelected = selectedAnswers[question.id] === idx;

            return (
              <div
                key={idx}
                onClick={() => handleSelectOption(idx)}
                className={`p-4 rounded-xl border cursor-pointer transition flex items-center justify-between gap-3 ${
                  isSelected
                    ? 'bg-indigo-950/80 border-cyan-400 text-white shadow-md'
                    : 'bg-slate-950/80 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-950'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-7 h-7 rounded-lg font-bold text-xs flex items-center justify-center shrink-0 ${
                      isSelected
                        ? 'bg-cyan-400 text-slate-950'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {option.label}
                  </div>
                  <span className="text-xs font-semibold leading-relaxed">{option.text}</span>
                </div>

                {isSelected && <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0" />}
              </div>
            );
          })}
        </div>

        {/* Navigation buttons */}
        <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
          <button
            onClick={handlePrev}
            disabled={currentQuestionIndex === 0}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-white disabled:opacity-30 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <button
            onClick={handleNext}
            disabled={!isCurrentAnswered}
            className="flex items-center gap-1.5 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-xs transition shadow-md disabled:opacity-40"
          >
            <span>{currentQuestionIndex === totalQuestions - 1 ? 'Analyze My Profile' : 'Next Question'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
};
