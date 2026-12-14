import React, { useState } from 'react';
import {
  Cpu,
  Compass,
  BookOpen,
  Code2,
  FolderGit2,
  Briefcase,
  Award,
  Search,
  Bell,
  User,
  Menu,
  X,
  Zap,
  Sparkles,
  Building2,
  GraduationCap,
  ChevronDown
} from 'lucide-react';
import { UserRole, UserProfile } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  user: UserProfile;
  setUserRole: (role: UserRole) => void;
  onOpenSearch: () => void;
  onOpenNotifications: () => void;
  onOpenAuth: () => void;
  onRunEdgeModal: () => void;
  unreadCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  user,
  setUserRole,
  onOpenSearch,
  onOpenNotifications,
  onOpenAuth,
  onRunEdgeModal,
  unreadCount
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: Compass },
    { id: 'discover', label: 'Discover', icon: Compass },
    { id: 'courses', label: 'Courses', icon: BookOpen },
    { id: 'learn', label: 'Learn', icon: BookOpen },
    { id: 'skills', label: 'Skill Gap', icon: Zap },
    { id: 'practice', label: 'Practice', icon: Code2 },
    { id: 'projects', label: 'Projects', icon: FolderGit2 },
    { id: 'passport', label: 'Passport', icon: Award },
    { id: 'jobs', label: 'Jobs', icon: Briefcase }
  ];

  const handleRoleChange = (role: UserRole) => {
    setUserRole(role);
    setRoleDropdownOpen(false);
    if (role === 'recruiter') setActiveTab('recruiter');
    else if (role === 'institution') setActiveTab('institution');
    else if (role === 'admin') setActiveTab('admin');
    else setActiveTab('home');
  };

  return (
    <header className="sticky top-0 z-40 glass border-b border-white/10 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3">
          
          {/* Logo - Geometric Balance */}
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setActiveTab('home')}>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-emerald-400 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(52,211,153,0.5)] group-hover:scale-105 transition-transform duration-300">
              <div className="w-4 h-4 border-2 border-white rotate-45 flex items-center justify-center rounded-sm">
                <div className="w-1 h-1 bg-white rounded-full" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5 font-bold text-base tracking-tight text-white">
                <span>SKILLBRIDGE</span>
                <span className="bg-white/10 text-emerald-300 border border-emerald-400/30 text-[10px] font-mono px-1.5 py-0.5 rounded uppercase tracking-widest font-normal">
                  EDGE
                </span>
              </div>
              <p className="text-[10px] text-slate-400 -mt-0.5 hidden sm:block font-mono">
                TinyML Edge AI Career Platform
              </p>
            </div>
          </div>

          {/* Desktop Nav Links - Clean Geometric Tabs */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-300 rounded-lg ${
                    isActive
                      ? 'bg-white/10 text-emerald-300 shadow-[0_0_10px_rgba(255,255,255,0.05)]'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-emerald-300' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Actions & Profile */}
          <div className="flex items-center gap-2">
            
            {/* Global Search Button */}
            <button
              onClick={onOpenSearch}
              className="p-2 bg-white/5 hover:bg-white/10 text-slate-300 transition text-xs flex items-center gap-1.5 border border-white/10 rounded-lg"
              title="Search Careers, Skills, Jobs"
            >
              <Search className="w-4 h-4 text-slate-300" />
              <span className="hidden md:inline font-mono text-[11px] text-slate-400 uppercase">Search</span>
            </button>

            {/* Notifications */}
            <button
              onClick={onOpenNotifications}
              className="relative p-2 bg-white/5 hover:bg-white/10 text-slate-300 transition border border-white/10 rounded-lg"
              title="Notifications"
            >
              <Bell className="w-4 h-4 text-slate-300" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 text-slate-900 rounded-full font-mono text-[9px] font-bold flex items-center justify-center shadow-[0_0_8px_rgba(52,211,153,0.8)]">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* User XP Badge */}
            <div className="hidden sm:flex items-center gap-1.5 bg-white/5 border border-white/10 text-white px-2.5 py-1 text-xs font-mono rounded-lg shadow-inner">
              <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span>{user.xp.toLocaleString()} XP</span>
              <span className="text-slate-600">•</span>
              <span className="text-emerald-300">Lvl {user.level}</span>
            </div>

            {/* Role Switcher Dropdown */}
            <div className="relative">
              <button
                onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 bg-white/5 hover:bg-white/10 text-slate-200 text-xs font-bold uppercase tracking-wider border border-white/10 transition rounded-lg"
              >
                {user.role === 'student' && <GraduationCap className="w-3.5 h-3.5 text-slate-300" />}
                {user.role === 'recruiter' && <Briefcase className="w-3.5 h-3.5 text-slate-300" />}
                {user.role === 'institution' && <Building2 className="w-3.5 h-3.5 text-slate-300" />}
                {user.role === 'admin' && <Sparkles className="w-3.5 h-3.5 text-slate-300" />}
                <span>{user.role}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {roleDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 glass border-white/10 shadow-2xl rounded-xl py-2 z-50 text-xs overflow-hidden">
                  <div className="px-3 py-1.5 border-b border-white/5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    Switch View Role
                  </div>
                  <button
                    onClick={() => handleRoleChange('student')}
                    className={`w-full text-left px-3 py-2 flex items-center gap-2 hover:bg-white/10 transition ${user.role === 'student' ? 'text-emerald-300 font-bold bg-white/5' : 'text-slate-300'}`}
                  >
                    <GraduationCap className="w-4 h-4" />
                    <span>Student / Aspirant</span>
                  </button>
                  <button
                    onClick={() => handleRoleChange('recruiter')}
                    className={`w-full text-left px-3 py-2 flex items-center gap-2 hover:bg-white/10 transition ${user.role === 'recruiter' ? 'text-emerald-300 font-bold bg-white/5' : 'text-slate-300'}`}
                  >
                    <Briefcase className="w-4 h-4" />
                    <span>Recruiter Portal</span>
                  </button>
                  <button
                    onClick={() => handleRoleChange('institution')}
                    className={`w-full text-left px-3 py-2 flex items-center gap-2 hover:bg-white/10 transition ${user.role === 'institution' ? 'text-emerald-300 font-bold bg-white/5' : 'text-slate-300'}`}
                  >
                    <Building2 className="w-4 h-4" />
                    <span>College Institution</span>
                  </button>
                  <button
                    onClick={() => handleRoleChange('admin')}
                    className={`w-full text-left px-3 py-2 flex items-center gap-2 hover:bg-white/10 transition ${user.role === 'admin' ? 'text-emerald-300 font-bold bg-white/5' : 'text-slate-300'}`}
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Admin Analytics</span>
                  </button>
                </div>
              )}
            </div>

            {/* Assessment CTA */}
            <button
              onClick={() => setActiveTab('assessment')}
              className="hidden sm:flex items-center gap-1.5 bg-gradient-to-r from-indigo-500 to-emerald-500 hover:from-indigo-400 hover:to-emerald-400 text-white font-bold uppercase tracking-wider px-3.5 py-1.5 text-xs transition-all duration-300 shadow-[0_0_15px_rgba(52,211,153,0.4)] rounded-lg hover:shadow-[0_0_20px_rgba(52,211,153,0.6)] active:scale-95"
            >
              <Cpu className="w-3.5 h-3.5 text-white" />
              <span>Assessment</span>
            </button>

            {/* User Profile Avatar */}
            <button
              onClick={onOpenAuth}
              className="w-8 h-8 rounded-full border-2 border-slate-700 overflow-hidden hover:border-emerald-400 transition-colors shadow-lg"
              title="User Account"
            >
              <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-zinc-700 hover:text-zinc-900"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden glass border-b border-white/10 px-4 py-4 space-y-2 text-xs">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-2 p-2.5 text-left font-bold uppercase tracking-wider rounded-lg transition-colors ${
                    isActive
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-2 flex items-center justify-between border-t border-white/10">
            <button
              onClick={() => {
                setActiveTab('assessment');
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-emerald-500 text-white font-bold uppercase tracking-wider py-2 rounded-lg"
            >
              <Cpu className="w-4 h-4" />
              <span>Take Assessment</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
