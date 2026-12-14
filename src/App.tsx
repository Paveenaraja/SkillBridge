import React, { useState } from 'react';
import { Bot, Sparkles } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HackathonDemoBar, DEMO_STEPS } from './components/HackathonDemoBar';
import { EdgeAISimulatorModal } from './components/EdgeAISimulatorModal';
import { AIChatDrawer } from './components/AIChatDrawer';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { NotificationModal } from './components/NotificationModal';
import { AuthModal } from './components/AuthModal';

import { HomePage } from './pages/HomePage';
import { CareerDiscoveryPage } from './pages/CareerDiscoveryPage';
import { AssessmentPage } from './pages/AssessmentPage';
import { AssessmentResultPage } from './pages/AssessmentResultPage';
import { CourseExplorerPage } from './pages/CourseExplorerPage';
import { LearningDashboardPage } from './pages/LearningDashboardPage';
import { SkillGapPage } from './pages/SkillGapPage';
import { PracticePage } from './pages/PracticePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { SkillPassportPage } from './pages/SkillPassportPage';
import { JobMatchingPage } from './pages/JobMatchingPage';
import { RecruiterDashboardPage } from './pages/RecruiterDashboardPage';
import { InstitutionDashboardPage } from './pages/InstitutionDashboardPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

import { DEMO_USER, NOTIFICATIONS_LIST } from './data/mockData';
import { UserProfile, UserRole, EdgeInferenceResult, NotificationItem } from './types';

export default function App() {
  const [user, setUser] = useState<UserProfile>(DEMO_USER);
  const [activeTab, setActiveTab] = useState<string>('home');
  const [demoStep, setDemoStep] = useState<number>(1);

  // Modals
  const [isEdgeModalOpen, setIsEdgeModalOpen] = useState(false);
  const [isAIChatOpen, setIsAIChatOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  // Notifications
  const [notifications, setNotifications] = useState<NotificationItem[]>(NOTIFICATIONS_LIST);

  // Assessment Result State
  const [assessmentResult, setAssessmentResult] = useState<EdgeInferenceResult>({
    primaryInterest: 'Technology & Computing',
    confidence: 87,
    latencyMs: 11.4,
    ramUsage: '24.2 KB SRAM / 64 KB',
    breakdown: [
      { category: 'Technology & Computing', score: 87 },
      { category: 'Data & Analytics', score: 78 },
      { category: 'Engineering & Hardware', score: 64 },
      { category: 'UI/UX & Creative Design', score: 52 }
    ],
    explainableFactors: [
      'High systematic problem solving score in code logic and algorithms',
      'Aptitude for structured data and quantitative reasoning',
      'Curiosity toward AI, Machine Learning, and Cloud Systems'
    ],
    recommendedCourseAreas: [
      'B.Tech Artificial Intelligence & Data Science',
      'B.Tech Computer Science & Engineering',
      'B.Tech Cybersecurity & Digital Forensics',
      'B.Tech Electronics & Embedded IoT Systems'
    ]
  });

  // Handle XP addition
  const handleAddXp = (amount: number) => {
    setUser((prev) => {
      const newXp = prev.xp + amount;
      const newLevel = Math.floor(newXp / 400) + 1;
      return { ...prev, xp: newXp, level: newLevel };
    });
  };

  // Handle Role Switch
  const handleSetRole = (role: UserRole) => {
    setUser((prev) => ({ ...prev, role }));
  };

  // Handle Hackathon Demo Step Jump
  const handleSelectDemoStep = (stepNum: number) => {
    setDemoStep(stepNum);
    const stepConfig = DEMO_STEPS.find((s) => s.step === stepNum);
    if (!stepConfig) return;

    if (stepConfig.page === 'edge-modal') {
      setIsEdgeModalOpen(true);
    } else {
      setIsEdgeModalOpen(false);
      setActiveTab(stepConfig.page.replace('-detail', ''));
    }
  };

  const handleResetDemo = () => {
    setUser(DEMO_USER);
    setDemoStep(1);
    setActiveTab('home');
    setIsEdgeModalOpen(false);
  };

  const unreadNotificationsCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col font-sans selection:bg-emerald-500/30 selection:text-emerald-200 relative overflow-x-hidden">
      {/* Ambient Background Gradient Mesh */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-900/20 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-emerald-900/10 blur-[150px]" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
      
      {/* Top Hackathon Demo Bar for Judges */}
      <HackathonDemoBar
        currentStep={demoStep}
        onSelectStep={handleSelectDemoStep}
        onResetDemo={handleResetDemo}
      />

      {/* Global Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        user={user}
        setUserRole={handleSetRole}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        onRunEdgeModal={() => setIsEdgeModalOpen(true)}
        unreadCount={unreadNotificationsCount}
      />

      {/* Main View Router Container */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <HomePage
            onNavigate={setActiveTab}
            onOpenEdgeModal={() => setIsEdgeModalOpen(true)}
          />
        )}

        {activeTab === 'discover' && (
          <CareerDiscoveryPage onNavigate={setActiveTab} />
        )}

        {activeTab === 'assessment' && (
          <AssessmentPage
            onComplete={(res) => {
              setAssessmentResult(res);
              setActiveTab('result');
              setDemoStep(4);
            }}
            onOpenEdgeModal={() => setIsEdgeModalOpen(true)}
          />
        )}

        {activeTab === 'result' && (
          <AssessmentResultPage
            result={assessmentResult}
            onNavigate={setActiveTab}
          />
        )}

        {activeTab === 'courses' && (
          <CourseExplorerPage onNavigate={setActiveTab} />
        )}

        {activeTab === 'learn' && (
          <LearningDashboardPage onNavigate={setActiveTab} />
        )}

        {activeTab === 'skills' && (
          <SkillGapPage onNavigate={setActiveTab} />
        )}

        {activeTab === 'practice' && (
          <PracticePage onNavigate={setActiveTab} onAddXp={handleAddXp} />
        )}

        {activeTab === 'projects' && (
          <ProjectsPage onNavigate={setActiveTab} onAddXp={handleAddXp} />
        )}

        {activeTab === 'passport' && (
          <SkillPassportPage onNavigate={setActiveTab} />
        )}

        {activeTab === 'jobs' && (
          <JobMatchingPage onNavigate={setActiveTab} />
        )}

        {activeTab === 'recruiter' && (
          <RecruiterDashboardPage onNavigate={setActiveTab} />
        )}

        {activeTab === 'institution' && (
          <InstitutionDashboardPage onNavigate={setActiveTab} />
        )}

        {activeTab === 'admin' && (
          <AdminDashboardPage onNavigate={setActiveTab} />
        )}
      </main>

      {/* Global Footer */}
      <Footer onNavigate={setActiveTab} />

      {/* Floating AI Assistant Trigger - Glassmorphic */}
      <button
        onClick={() => setIsAIChatOpen(true)}
        className="fixed bottom-6 right-6 z-40 glass hover:bg-white/10 text-white font-bold px-4 py-3 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.3)] flex items-center gap-2.5 group transition-all duration-300 transform hover:scale-105 active:scale-95 border border-white/10"
        title="Open SkillBridge AI Assistant"
      >
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-emerald-400 flex items-center justify-center shadow-inner">
          <Sparkles className="w-4 h-4 text-white" />
        </div>
        <span className="hidden sm:inline text-sm font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-200 to-emerald-200">SkillBridge AI</span>
        <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
      </button>

      {/* Floating Modals */}
      <EdgeAISimulatorModal
        isOpen={isEdgeModalOpen}
        onClose={() => setIsEdgeModalOpen(false)}
        onViewResult={(res) => {
          setAssessmentResult(res);
          setActiveTab('result');
          setDemoStep(4);
        }}
      />

      <AIChatDrawer
        isOpen={isAIChatOpen}
        onClose={() => setIsAIChatOpen(false)}
        user={user}
      />

      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={setActiveTab}
      />

      <NotificationModal
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        notifications={notifications}
        onMarkAllAsRead={() => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLogin={(loggedUser) => setUser(loggedUser)}
      />

      </div>
    </div>
  );
}
