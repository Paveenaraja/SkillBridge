import React, { useState } from 'react';
import { Code2, Play, CheckCircle2, AlertCircle, HelpCircle, Zap, Award, Sparkles, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PRACTICE_CHALLENGES } from '../data/mockData';
import { PracticeChallenge } from '../types';

interface PracticePageProps {
  onNavigate: (tab: string) => void;
  onAddXp: (amount: number) => void;
}

export const PracticePage: React.FC<PracticePageProps> = ({ onNavigate, onAddXp }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeChallenge, setActiveChallenge] = useState<PracticeChallenge>(PRACTICE_CHALLENGES[0]);
  const [userCode, setUserCode] = useState<string>(PRACTICE_CHALLENGES[0].codeTemplate || '');
  const [mcqChoice, setMcqChoice] = useState<string>('');
  const [showHint, setShowHint] = useState<boolean>(false);
  const [evaluating, setEvaluating] = useState<boolean>(false);
  const [testResult, setTestResult] = useState<{ passed: boolean; message: string } | null>(null);

  const categories = ['All', 'SQL', 'Coding', 'Technical MCQ', 'Data Analysis', 'Aptitude'];

  const filteredChallenges = PRACTICE_CHALLENGES.filter(
    c => selectedCategory === 'All' || c.category === selectedCategory
  );

  const handleSelectChallenge = (chal: PracticeChallenge) => {
    setActiveChallenge(chal);
    setUserCode(chal.codeTemplate || '');
    setMcqChoice('');
    setShowHint(false);
    setTestResult(null);
  };

  const handleRunTest = () => {
    setEvaluating(true);
    setTestResult(null);

    setTimeout(() => {
      setEvaluating(false);

      if (activeChallenge.category === 'Technical MCQ') {
        if (mcqChoice === activeChallenge.correctAnswer) {
          setTestResult({ passed: true, message: `Correct! You earned +${activeChallenge.xp} XP and verified your competency!` });
          confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
          onAddXp(activeChallenge.xp);
        } else {
          setTestResult({ passed: false, message: 'Incorrect answer. Check the hint and try again.' });
        }
      } else {
        // SQL / Code evaluation logic simulation
        setTestResult({ passed: true, message: `Query execution verified! Passed 4/4 test cases. Earned +${activeChallenge.xp} XP!` });
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
        onAddXp(activeChallenge.xp);
      }
    }, 1000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn text-slate-100">
      
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 bg-indigo-950/80 border border-indigo-500/40 text-cyan-300 px-3 py-1 rounded-full text-xs font-semibold">
          <Code2 className="w-3.5 h-3.5 text-cyan-400" />
          <span>Interactive Skill Assessment & Practice Engine</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          Practice & Solve Challenges
        </h1>
        <p className="text-sm text-slate-300 max-w-2xl">
          Solve real SQL queries, Python data scripts, and technical MCQs to earn XP badges and build evidence for your Skill Passport.
        </p>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto py-1 no-scrollbar text-xs">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl font-bold transition whitespace-nowrap ${
              selectedCategory === cat
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Main Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Challenge Selector List */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-3 lg:col-span-1">
          <h3 className="font-bold text-xs uppercase tracking-wider text-indigo-400">
            Available Challenges
          </h3>

          <div className="space-y-2">
            {filteredChallenges.map((chal) => {
              const isSelected = activeChallenge.id === chal.id;

              return (
                <div
                  key={chal.id}
                  onClick={() => handleSelectChallenge(chal)}
                  className={`p-3.5 rounded-xl border cursor-pointer transition space-y-1.5 ${
                    isSelected
                      ? 'bg-indigo-950/80 border-cyan-400 text-white shadow-md'
                      : 'bg-slate-950/80 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold">{chal.title}</span>
                    <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/30">
                      +{chal.xp} XP
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span>{chal.category}</span>
                    <span className="text-cyan-300">{chal.difficulty}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Challenge Interactive Execution Workbench */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6 lg:col-span-2 shadow-xl">
          
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <span className="bg-indigo-950 text-cyan-300 border border-indigo-800 text-[10px] font-bold px-2.5 py-0.5 rounded-md uppercase">
                {activeChallenge.category} • {activeChallenge.difficulty}
              </span>
              <h2 className="text-xl font-extrabold text-white mt-1">{activeChallenge.title}</h2>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-amber-400 flex items-center gap-1 bg-amber-950/60 border border-amber-500/40 px-3 py-1 rounded-lg">
                <Zap className="w-3.5 h-3.5 fill-amber-400" /> +{activeChallenge.xp} XP
              </span>
            </div>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed bg-slate-950 p-3 rounded-xl border border-slate-800 font-mono">
            {activeChallenge.questionPrompt}
          </p>

          {/* Interactive Code / MCQ Input Area */}
          {activeChallenge.category === 'Technical MCQ' ? (
            <div className="space-y-3">
              <h4 className="font-bold text-xs uppercase text-slate-400 tracking-wider">Select the correct option:</h4>
              <div className="space-y-2">
                {activeChallenge.options?.map((opt, i) => (
                  <div
                    key={i}
                    onClick={() => setMcqChoice(opt)}
                    className={`p-3 rounded-xl border cursor-pointer text-xs font-semibold transition ${
                      mcqChoice === opt
                        ? 'bg-indigo-950 border-cyan-400 text-white shadow-md'
                        : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    {opt}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                <span>Code Editor</span>
                <span>Language: {activeChallenge.category === 'SQL' ? 'SQLite / PostgreSQL' : 'Python 3.11'}</span>
              </div>
              <textarea
                value={userCode}
                onChange={(e) => setUserCode(e.target.value)}
                rows={8}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 font-mono text-xs text-emerald-400 focus:outline-none focus:border-cyan-400 leading-relaxed shadow-inner"
              />
            </div>
          )}

          {/* Evaluation Result */}
          {testResult && (
            <div
              className={`p-4 rounded-xl border text-xs flex items-center justify-between animate-fadeIn ${
                testResult.passed
                  ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                  : 'bg-rose-950/60 border-rose-500/40 text-rose-300'
              }`}
            >
              <div className="flex items-center gap-2 font-bold">
                {testResult.passed ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                <span>{testResult.message}</span>
              </div>
            </div>
          )}

          {/* Hint Toggle */}
          {showHint && (
            <div className="p-3 bg-indigo-950/60 border border-indigo-500/40 rounded-xl text-xs text-cyan-300 space-y-1">
              <span className="font-bold flex items-center gap-1"><HelpCircle className="w-3.5 h-3.5" /> Hint:</span>
              <ul className="list-disc list-inside text-[11px] text-slate-300">
                {activeChallenge.hints.map((h, i) => <li key={i}>{h}</li>)}
              </ul>
            </div>
          )}

          {/* Action Bar */}
          <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
            <button
              onClick={() => setShowHint(!showHint)}
              className="text-xs text-indigo-400 hover:underline font-bold flex items-center gap-1"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
            </button>

            <button
              onClick={handleRunTest}
              disabled={evaluating}
              className="flex items-center gap-2 bg-gradient-to-r from-cyan-400 to-blue-600 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-xs transition shadow-lg shadow-cyan-500/20 disabled:opacity-50"
            >
              {evaluating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Executing Test Cases...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-slate-950" />
                  <span>Run Code & Verify Test Cases</span>
                </>
              )}
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
