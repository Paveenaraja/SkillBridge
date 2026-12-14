import React, { useState } from 'react';
import { X, GraduationCap, Briefcase, Building2, Sparkles, User, Key, ArrowRight } from 'lucide-react';
import { UserRole, UserProfile } from '../types';
import { DEMO_USER } from '../data/mockData';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (user: UserProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLogin }) => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [selectedRole, setSelectedRole] = useState<UserRole>('student');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [education, setEducation] = useState('12th Grade Student');
  const [careerGoal, setCareerGoal] = useState('Data Analyst');

  if (!isOpen) return null;

  const handleQuickPresetLogin = (role: UserRole) => {
    if (role === 'student') {
      onLogin(DEMO_USER);
    } else if (role === 'recruiter') {
      onLogin({
        ...DEMO_USER,
        id: 'rec-101',
        name: 'TechNova HR Lead',
        email: 'recruiter@technova.com',
        role: 'recruiter',
        careerGoal: 'Hiring Data & AI Talent'
      });
    } else if (role === 'institution') {
      onLogin({
        ...DEMO_USER,
        id: 'inst-101',
        name: 'Dean of Academic Placements',
        email: 'placements@iitm.ac.in',
        role: 'institution',
        careerGoal: 'Student Employability Growth'
      });
    } else {
      onLogin({
        ...DEMO_USER,
        id: 'adm-101',
        name: 'SkillBridge Admin',
        email: 'admin@skillbridge.edu.in',
        role: 'admin',
        careerGoal: 'Platform Governance'
      });
    }
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newUser: UserProfile = {
      id: `usr-${Date.now().toString().slice(-5)}`,
      name: name || 'Demo Aspirant',
      email: email || 'aspirant@skillbridge.edu.in',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
      role: selectedRole,
      education: education,
      careerGoal: careerGoal,
      xp: 100,
      level: 1,
      skillScore: 50,
      badges: ['New Explorer']
    };
    onLogin(newUser);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl max-w-md w-full p-6 text-slate-100 shadow-2xl relative overflow-hidden">
        
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <h3 className="font-bold text-base text-white">
            {mode === 'login' ? 'Sign In to SkillBridge Edge' : 'Create Your Account'}
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Demo Presets */}
        <div className="my-4">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
            Instant Demo Logins (SIH Hackathon)
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              onClick={() => handleQuickPresetLogin('student')}
              className="p-2 bg-indigo-950/60 hover:bg-indigo-900 border border-indigo-500/40 rounded-xl text-cyan-300 font-semibold flex items-center gap-2 transition"
            >
              <GraduationCap className="w-4 h-4 text-cyan-400" />
              <span>Student / Aspirant</span>
            </button>
            <button
              onClick={() => handleQuickPresetLogin('recruiter')}
              className="p-2 bg-emerald-950/60 hover:bg-emerald-900 border border-emerald-500/40 rounded-xl text-emerald-300 font-semibold flex items-center gap-2 transition"
            >
              <Briefcase className="w-4 h-4 text-emerald-400" />
              <span>Recruiter Portal</span>
            </button>
            <button
              onClick={() => handleQuickPresetLogin('institution')}
              className="p-2 bg-amber-950/60 hover:bg-amber-900 border border-amber-500/40 rounded-xl text-amber-300 font-semibold flex items-center gap-2 transition"
            >
              <Building2 className="w-4 h-4 text-amber-400" />
              <span>College Portal</span>
            </button>
            <button
              onClick={() => handleQuickPresetLogin('admin')}
              className="p-2 bg-purple-950/60 hover:bg-purple-900 border border-purple-500/40 rounded-xl text-purple-300 font-semibold flex items-center gap-2 transition"
            >
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>Admin Analytics</span>
            </button>
          </div>
        </div>

        <div className="relative my-4">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-800" /></div>
          <div className="relative flex justify-center text-[10px] uppercase"><span className="bg-slate-900 px-2 text-slate-500 font-bold">Or Custom Account</span></div>
        </div>

        {/* Custom Form */}
        <form onSubmit={handleSubmit} className="space-y-3 text-xs">
          {mode === 'signup' && (
            <div>
              <label className="block text-slate-300 font-medium mb-1">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Praveen Kumar"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
              />
            </div>
          )}

          <div>
            <label className="block text-slate-300 font-medium mb-1">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. praveen@skillbridge.edu.in"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="block text-slate-300 font-medium mb-1">Password</label>
            <input
              type="password"
              required
              defaultValue="••••••••"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
            />
          </div>

          {mode === 'signup' && (
            <>
              <div>
                <label className="block text-slate-300 font-medium mb-1">Education Level</label>
                <select
                  value={education}
                  onChange={(e) => setEducation(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-cyan-400"
                >
                  <option>12th Grade Student</option>
                  <option>B.Tech / Degree Student</option>
                  <option>Recent Graduate / Job Seeker</option>
                  <option>Working Professional</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Target Career Goal</label>
                <input
                  type="text"
                  value={careerGoal}
                  onChange={(e) => setCareerGoal(e.target.value)}
                  placeholder="e.g. Data Analyst / ML Engineer"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                />
              </div>
            </>
          )}

          <button
            type="submit"
            className="w-full py-2.5 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-bold rounded-xl transition mt-2 flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
          >
            <span>{mode === 'login' ? 'Sign In' : 'Create Account'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-4 pt-3 border-t border-slate-800 text-center text-xs text-slate-400">
          {mode === 'login' ? (
            <p>
              Don't have an account?{' '}
              <button onClick={() => setMode('signup')} className="text-cyan-400 font-bold hover:underline">
                Sign Up
              </button>
            </p>
          ) : (
            <p>
              Already registered?{' '}
              <button onClick={() => setMode('login')} className="text-cyan-400 font-bold hover:underline">
                Sign In
              </button>
            </p>
          )}
        </div>

      </div>
    </div>
  );
};
