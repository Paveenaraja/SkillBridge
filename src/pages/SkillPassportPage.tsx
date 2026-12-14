import React, { useState } from 'react';
import { Award, CheckCircle2, ShieldCheck, Download, Share2, QrCode, Sparkles, ExternalLink, User } from 'lucide-react';
import { SKILL_PASSPORT_DATA, DEMO_USER } from '../data/mockData';

interface SkillPassportPageProps {
  onNavigate: (tab: string) => void;
}

export const SkillPassportPage: React.FC<SkillPassportPageProps> = ({ onNavigate }) => {
  const [showQrModal, setShowQrModal] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(SKILL_PASSPORT_DATA.qrCodeValue);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn text-slate-100">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-slate-950 border border-indigo-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 bg-indigo-900/80 border border-indigo-500/40 text-cyan-300 px-3 py-1 rounded-full text-xs font-semibold">
              <Award className="w-3.5 h-3.5 text-cyan-400" />
              <span>Verifiable Digital Skill Passport</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
              Your Skills. Your Proof.
            </h1>
            <p className="text-xs sm:text-sm text-slate-300">
              Passport ID: <strong className="text-cyan-300 font-mono">{SKILL_PASSPORT_DATA.passportId}</strong> • Verified 12 Aug 2026
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setShowQrModal(true)}
              className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-white font-bold px-3.5 py-2 rounded-xl text-xs border border-slate-700 transition"
            >
              <QrCode className="w-4 h-4 text-cyan-400" />
              <span>Show QR</span>
            </button>
            <button
              onClick={handleCopyLink}
              className="flex items-center gap-1.5 bg-gradient-to-r from-cyan-400 to-blue-600 text-slate-950 font-extrabold px-4 py-2 rounded-xl text-xs transition shadow-md"
            >
              <Share2 className="w-4 h-4" />
              <span>{copied ? 'Link Copied!' : 'Share Passport'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Passport Card */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative">
        
        {/* User Badge Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div className="flex items-center gap-4">
            <img
              src={DEMO_USER.avatar}
              alt={DEMO_USER.name}
              className="w-16 h-16 rounded-2xl ring-2 ring-cyan-400/60 object-cover shadow-lg"
            />
            <div>
              <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
                {DEMO_USER.name}
                <ShieldCheck className="w-5 h-5 text-cyan-400" />
              </h2>
              <p className="text-xs text-slate-300">{DEMO_USER.education}</p>
              <p className="text-[11px] text-cyan-400 font-semibold mt-0.5">Target: {DEMO_USER.careerGoal}</p>
            </div>
          </div>

          <div className="bg-slate-950 border border-indigo-500/30 p-4 rounded-2xl text-center space-y-1">
            <div className="text-[10px] uppercase font-bold text-slate-400">Verified Skill Score</div>
            <div className="text-3xl font-black text-emerald-400">78 / 100</div>
            <div className="text-[10px] text-slate-400 font-semibold">Tier: Advanced Explorer</div>
          </div>
        </div>

        {/* Verified Skills Grid */}
        <div className="space-y-3">
          <h3 className="font-bold text-sm uppercase text-indigo-400 tracking-wider flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-cyan-400" /> Verified Competency Ledger
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {SKILL_PASSPORT_DATA.verifiedSkills.map((sk, idx) => (
              <div key={idx} className="p-3.5 bg-slate-950 border border-slate-800 rounded-xl space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-white">{sk.name}</span>
                  <span className="text-xs font-bold text-emerald-400">{sk.proficiency}%</span>
                </div>

                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-emerald-400 to-cyan-400 h-full" style={{ width: `${sk.proficiency}%` }} />
                </div>

                <div className="text-[10px] text-slate-400 flex items-center justify-between pt-1">
                  <span>Verified by {sk.verifiedBy}</span>
                  <span className="text-slate-500">{sk.verifiedDate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Evidence Portfolio */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-950/80 p-4 rounded-2xl border border-slate-800 text-center text-xs">
          <div>
            <div className="text-2xl font-black text-cyan-400">{SKILL_PASSPORT_DATA.completedProjectsCount}</div>
            <div className="text-[10px] text-slate-400 font-bold uppercase mt-1">Real Projects</div>
          </div>
          <div>
            <div className="text-2xl font-black text-amber-400">{SKILL_PASSPORT_DATA.challengesSolvedCount}</div>
            <div className="text-[10px] text-slate-400 font-bold uppercase mt-1">Solved Challenges</div>
          </div>
          <div>
            <div className="text-2xl font-black text-indigo-400">{SKILL_PASSPORT_DATA.assessmentsCompletedCount}</div>
            <div className="text-[10px] text-slate-400 font-bold uppercase mt-1">AI Assessments</div>
          </div>
          <div>
            <div className="text-2xl font-black text-purple-400">{SKILL_PASSPORT_DATA.certificatesCount}</div>
            <div className="text-[10px] text-slate-400 font-bold uppercase mt-1">Certifications</div>
          </div>
        </div>

        {/* Certifications List */}
        <div className="space-y-3">
          <h3 className="font-bold text-sm uppercase text-indigo-400 tracking-wider">
            Verified Certifications & Credentials
          </h3>
          <div className="space-y-2">
            {SKILL_PASSPORT_DATA.certificationsList.map((c, i) => (
              <div key={i} className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-white">{c.title}</div>
                  <div className="text-[10px] text-slate-400">Issuer: {c.issuer} • Issued {c.date}</div>
                </div>
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              </div>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
          <button
            onClick={() => onNavigate('jobs')}
            className="w-full bg-gradient-to-r from-emerald-400 to-cyan-500 text-slate-950 font-extrabold py-3 rounded-xl text-xs transition shadow-lg shadow-emerald-500/20"
          >
            Match Verified Skill Passport With Recruiter Job Openings →
          </button>
        </div>

      </div>

      {/* QR Code Modal */}
      {showQrModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 text-center text-slate-100 max-w-sm w-full space-y-4 shadow-2xl">
            <h3 className="font-bold text-base text-white">Digital Skill Passport QR</h3>
            <div className="p-4 bg-white rounded-2xl inline-block mx-auto shadow-inner">
              <QrCode className="w-36 h-36 text-slate-950" />
            </div>
            <p className="text-xs text-slate-400 font-mono break-all">{SKILL_PASSPORT_DATA.passportId}</p>
            <button
              onClick={() => setShowQrModal(false)}
              className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl text-xs"
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
