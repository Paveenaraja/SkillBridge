import React, { useState, useEffect } from 'react';
import {
  Cpu,
  X,
  Play,
  CheckCircle2,
  Zap,
  ShieldCheck,
  WifiOff,
  Activity,
  Terminal,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { EdgeInferenceResult } from '../types';

interface EdgeAISimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onViewResult?: (result: EdgeInferenceResult) => void;
}

export const EdgeAISimulatorModal: React.FC<EdgeAISimulatorModalProps> = ({
  isOpen,
  onClose,
  onViewResult
}) => {
  const [isRunning, setIsRunning] = useState(false);
  const [step, setStep] = useState(0);
  const [inferenceResult, setInferenceResult] = useState<EdgeInferenceResult | null>(null);

  const logs = [
    "[HW_INIT] VEGA ARIES V2 RISC-V Microcontroller initialized at 160MHz",
    "[TINYML] Loading quantized int8 model weights from Flash (128 KB)...",
    "[TINYML] Allocated 24.2 KB SRAM tensor arena",
    "[SENSOR_IN] Reading 15-question feature vector: [0.88, 0.92, 0.65, 0.40, 0.78, 0.82]",
    "[INFERENCE] Executing local TinyML neural layer 1 -> layer 2 -> Softmax",
    "[RESULT] Hardware Inference complete in 11.4 ms | Power: 1.8 mW",
    "[OUTPUT] Primary Cluster: Technology & Computing (Confidence: 87.4%)"
  ];

  const handleRunInference = () => {
    setIsRunning(true);
    setStep(1);
    setInferenceResult(null);

    setTimeout(() => setStep(2), 600);
    setTimeout(() => setStep(3), 1200);
    setTimeout(() => setStep(4), 1800);
    setTimeout(() => {
      setStep(5);
      setIsRunning(false);
      const res: EdgeInferenceResult = {
        primaryInterest: 'Technology & Computing',
        confidence: 87,
        latencyMs: 12,
        ramUsage: '24.2 KB / 64 KB SRAM',
        breakdown: [
          { category: 'Technology & Computing', score: 87 },
          { category: 'Data & Analytics', score: 78 },
          { category: 'Engineering & Hardware', score: 64 },
          { category: 'UI/UX & Creative Design', score: 52 }
        ],
        explainableFactors: [
          'High systematic problem solving score in software and code logic',
          'Aptitude for structured data and quantitative reasoning',
          'Curiosity toward AI, Machine Learning, and Cloud Systems'
        ],
        recommendedCourseAreas: [
          'B.Tech Artificial Intelligence & Data Science',
          'B.Tech Computer Science & Engineering',
          'B.Tech Cybersecurity & Digital Forensics',
          'B.Tech Electronics & Embedded IoT Systems'
        ]
      };
      setInferenceResult(res);
    }, 2400);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/80 backdrop-blur-sm">
      <div className="bg-white border border-zinc-200 max-w-2xl w-full p-6 text-zinc-900 shadow-2xl relative">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-200">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-zinc-900 text-white font-mono flex items-center justify-center font-bold">
              <Cpu className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-base text-zinc-900 flex items-center gap-2">
                VEGA ARIES V2 TinyML Edge AI Simulator
                <span className="bg-zinc-900 text-white font-mono text-[9px] uppercase px-2 py-0.5">
                  RISC-V Hardware
                </span>
              </h3>
              <p className="text-xs text-zinc-500 font-mono">
                On-device lightweight career-interest classification (C/C++ runtime)
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-zinc-500 hover:text-zinc-900 p-1 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Hardware Specs Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 my-4 font-mono text-xs">
          <div className="bg-zinc-50 border border-zinc-200 p-2.5 text-center">
            <div className="text-[10px] text-zinc-400 uppercase tracking-wider font-bold">Latency</div>
            <div className="text-xs font-bold text-zinc-900 flex items-center justify-center gap-1 mt-0.5">
              <Zap className="w-3.5 h-3.5 text-amber-500" /> ~11.4 ms
            </div>
          </div>
          <div className="bg-zinc-50 border border-zinc-200 p-2.5 text-center">
            <div className="text-[10px] text-zinc-400 uppercase tracking-wider font-bold">SRAM RAM</div>
            <div className="text-xs font-bold text-zinc-900 flex items-center justify-center gap-1 mt-0.5">
              <Activity className="w-3.5 h-3.5 text-zinc-700" /> 24.2 KB
            </div>
          </div>
          <div className="bg-zinc-50 border border-zinc-200 p-2.5 text-center">
            <div className="text-[10px] text-zinc-400 uppercase tracking-wider font-bold">Privacy</div>
            <div className="text-xs font-bold text-emerald-600 flex items-center justify-center gap-1 mt-0.5">
              <ShieldCheck className="w-3.5 h-3.5" /> 100% On-Device
            </div>
          </div>
          <div className="bg-zinc-50 border border-zinc-200 p-2.5 text-center">
            <div className="text-[10px] text-zinc-400 uppercase tracking-wider font-bold">Connectivity</div>
            <div className="text-xs font-bold text-zinc-900 flex items-center justify-center gap-1 mt-0.5">
              <WifiOff className="w-3.5 h-3.5" /> Offline Mode
            </div>
          </div>
        </div>

        {/* Terminal Logs Simulation */}
        <div className="bg-zinc-900 border border-zinc-800 p-3 font-mono text-[11px] text-emerald-400 h-44 overflow-y-auto space-y-1 relative">
          <div className="flex items-center justify-between text-[10px] text-zinc-500 border-b border-zinc-800 pb-1 mb-1 font-mono">
            <span className="flex items-center gap-1">
              <Terminal className="w-3 h-3 text-white" /> Firmware Telemetry Console
            </span>
            <span>Target: VEGA-ARIES-V2-RISCV</span>
          </div>

          {step >= 1 && <div className="text-zinc-300">{logs[0]}</div>}
          {step >= 2 && <div className="text-zinc-300">{logs[1]}</div>}
          {step >= 2 && <div className="text-cyan-300">{logs[2]}</div>}
          {step >= 3 && <div className="text-amber-300">{logs[3]}</div>}
          {step >= 4 && <div className="text-indigo-300 animate-pulse">{logs[4]}</div>}
          {step >= 5 && <div className="text-emerald-400 font-bold">{logs[5]}</div>}
          {step >= 5 && <div className="text-white font-extrabold">{logs[6]}</div>}

          {step === 0 && (
            <div className="h-full flex items-center justify-center text-zinc-500 font-sans italic">
              Click "Run Edge Assessment" below to trigger VEGA TinyML Hardware classification...
            </div>
          )}
        </div>

        {/* Inference Result Box */}
        {inferenceResult && (
          <div className="mt-4 p-4 bg-zinc-900 text-white border border-zinc-800">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] text-zinc-400 font-mono uppercase tracking-widest">
                  TinyML Classification Result
                </span>
                <h4 className="text-base font-bold text-white flex items-center gap-2 mt-0.5">
                  {inferenceResult.primaryInterest}
                  <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-mono px-2 py-0.5">
                    {inferenceResult.confidence}% Confidence
                  </span>
                </h4>
              </div>
              <Sparkles className="w-5 h-5 text-amber-400" />
            </div>

            <div className="mt-3 pt-3 border-t border-zinc-800 flex flex-wrap gap-2 text-xs font-mono">
              <span className="text-zinc-400 font-semibold">Recommended Courses:</span>
              {inferenceResult.recommendedCourseAreas.slice(0, 2).map((c, i) => (
                <span key={i} className="bg-zinc-800 text-white px-2 py-0.5 border border-zinc-700">
                  {c}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Footer buttons */}
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-zinc-100 pt-3">
          <p className="text-[10px] text-zinc-500 font-mono">
            *Simulates actual C/C++ TinyML array classification on VEGA RISC-V SoC.
          </p>

          <div className="flex items-center gap-2">
            {!inferenceResult ? (
              <button
                onClick={handleRunInference}
                disabled={isRunning}
                className="flex items-center gap-2 bg-zinc-900 hover:bg-black text-white font-bold uppercase tracking-wider px-4 py-2 text-xs transition disabled:opacity-50"
              >
                <Play className="w-3.5 h-3.5 fill-white" />
                <span>{isRunning ? 'Processing...' : 'Run Edge Assessment'}</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  onClose();
                  if (onViewResult) onViewResult(inferenceResult);
                }}
                className="flex items-center gap-2 bg-zinc-900 hover:bg-black text-white font-bold uppercase tracking-wider px-4 py-2 text-xs transition"
              >
                <span>View Full Roadmap</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
