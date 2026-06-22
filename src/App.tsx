import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  Trophy,
  FileText,
  Calendar,
  Sparkles,
  Bookmark,
  Play,
  Pause,
  Volume2,
  Settings,
  HelpCircle,
  Menu,
  Heart,
  ChevronRight,
  Info,
  ClipboardCheck,
  Brain,
  Users,
  Award,
  Layers,
  Clock,
  Coins,
  Shield,
  ShieldAlert,
  Sliders,
  Sparkle,
  LogOut
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import MockExamEngine from './components/MockExamEngine';
import TestLibrary from './components/TestLibrary';
import StudyPlanBuilder from './components/StudyPlanBuilder';
import BookCover from './components/BookCover';
import TOSTracker from './components/TOSTracker';

// New specialized review portal components
import PSYncCoPilot from './components/PSYncCoPilot';
import ColleagueReferrals from './components/ColleagueReferrals';
import DSM5Portal from './components/DSM5Portal';
import AchievementsMetrics from './components/AchievementsMetrics';
import PomodoroShield from './components/PomodoroShield';
import GWACalculator from './components/GWACalculator';
import CashHelpDesk from './components/CashHelpDesk';
import Preferences from './components/Preferences';
import CurriculumAdmin from './components/CurriculumAdmin';
import AuthGate from './components/AuthGate';
import { useFirebaseSync } from './contexts/FirebaseSyncContext';

export default function App() {
  const { users } = useFirebaseSync();
  const [activeTab, setActiveTab] = useState<
    'home' | 'exams' | 'library' | 'plan' | 'tos' | 'copilot' | 'referrals' | 'dsm5' | 'metrics' | 'focus' | 'gwa' | 'help' | 'preferences' | 'admin'
  >('home');
  const [selectedSubject, setSelectedSubject] = useState<'all' | 'abnormal' | 'assessment' | 'counseling' | 'clinical' | 'ethics'>('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Stored values
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('yuki_is_logged_in') === 'true';
  });

  const [userEmail, setUserEmail] = useState(() => {
    return localStorage.getItem('yuki_user_email') || 'niszelmariedizondelacruz@gmail.com';
  });

  const [companionName, setCompanionName] = useState(() => {
    return localStorage.getItem('yuki_companion_name') || 'Yuki 🐾';
  });

  const handleLoginSuccess = (email: string) => {
    localStorage.setItem('yuki_is_logged_in', 'true');
    localStorage.setItem('yuki_user_email', email);
    setUserEmail(email);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('yuki_is_logged_in');
    setIsLoggedIn(false);
    setActiveTab('home');
  };

  // Stats states kept across review activity
  const [stats, setStats] = useState(() => {
    try {
      const email = localStorage.getItem('yuki_user_email') || 'niszelmariedizondelacruz@gmail.com';
      const stored = localStorage.getItem(`yuki_stats_${email}`);
      if (stored) return JSON.parse(stored);
      if (email === 'niszelmariedizondelacruz@gmail.com') {
        return { quizzesTaken: 3, avgScore: 84.5, plansGenerated: 1 };
      }
      return { quizzesTaken: 0, avgScore: 0, plansGenerated: 0 };
    } catch {
      return { quizzesTaken: 0, avgScore: 0, plansGenerated: 0 };
    }
  });

  // Keep stats in sync when email coordinates change
  useEffect(() => {
    try {
      const stored = localStorage.getItem(`yuki_stats_${userEmail}`);
      if (stored) {
        setStats(JSON.parse(stored));
      } else {
        if (userEmail === 'niszelmariedizondelacruz@gmail.com') {
          setStats({ quizzesTaken: 3, avgScore: 84.5, plansGenerated: 1 });
        } else {
          setStats({ quizzesTaken: 0, avgScore: 0, plansGenerated: 0 });
        }
      }
    } catch (e) {
      console.error('Error syncing user stats state:', e);
    }
  }, [userEmail]);

  // Keep localStorage updated when stats change
  useEffect(() => {
    localStorage.setItem(`yuki_stats_${userEmail}`, JSON.stringify(stats));
  }, [stats, userEmail]);

  const handleAddQuizScore = (score: number) => {
    setStats((prev) => {
      const totalScore = prev.avgScore * prev.quizzesTaken + score;
      const nextQuizzes = prev.quizzesTaken + 1;
      return {
        ...prev,
        quizzesTaken: nextQuizzes,
        avgScore: totalScore / nextQuizzes,
      };
    });
  };

  const handlePlanGenerated = () => {
    setStats((prev) => ({
      ...prev,
      plansGenerated: prev.plansGenerated + 1,
    }));
  };

  const userSuite = (() => {
    const normalized = userEmail.trim().toLowerCase();
    if (users && users[normalized] && users[normalized].suite) {
      return users[normalized].suite;
    }
    return 'Free Tier';
  })();

  if (!isLoggedIn) {
    return <AuthGate onSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-[#FFF0F2] text-[#2F1F2F] flex flex-col selection:bg-[#FFE3E8] selection:text-[#FF4D6D] relative overflow-hidden">
      
      {/* Decorative Pastel Background Accent Blurs & Floating Whimsical Symbols */}
      <div className="absolute top-1/12 -left-32 w-80 h-80 bg-[#FF8DA1]/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/5 -right-32 w-96 h-96 bg-[#9F8CB6]/8 rounded-full blur-3xl pointer-events-none" />
      
      {/* Floating Sparkles & Hearts Deco */}
      <div className="absolute top-10 right-[15%] text-pink-300 animate-bounce text-xl pointer-events-none select-none opacity-40">✨</div>
      <div className="absolute bottom-12 left-[10%] text-purple-300 animate-pulse text-2xl pointer-events-none select-none opacity-40">💖</div>
      <div className="absolute top-[60%] left-6 text-pink-300 text-lg pointer-events-none select-none opacity-30">⭐️</div>

      {/* Mobile Header Bar */}
      <div className="lg:hidden bg-[#2C1E43] p-4 flex items-center justify-between text-white border-b border-[#3E2E5B] z-40 sticky top-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#FF8DA1] to-[#FF4D6D] flex items-center justify-center text-white font-display font-semibold text-base">
            ψ
          </div>
          <span className="font-display font-semibold text-xs tracking-wide">BoardPassPH for PsLE 🐾</span>
        </div>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-1.5 rounded-lg bg-[#3E2E5B] hover:bg-[#4A3B68] text-[#FFBACF]"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      {/* Main Structural Layout */}
      <div className="w-full max-w-7xl mx-auto flex-1 flex flex-col lg:flex-row gap-6 p-4 md:p-6 lg:p-8 z-10">
        
        {/* Left Side: Companion + Sidebar Navigation Panel */}
        <div className={`w-full lg:w-80 shrink-0 space-y-6 lg:block ${mobileMenuOpen ? 'block' : 'hidden'}`}>
          
          {/* Main Workspace Brand */}
          <div className="bg-[#2C1E43] p-5 rounded-3xl border border-[#3E2E5B] shadow-md flex items-center justify-between text-white relative overflow-hidden">
            <div className="absolute right-0 bottom-0 opacity-10 translate-x-3 translate-y-3 pointer-events-none text-8xl">🐈</div>
            
            <div className="flex items-center gap-3 z-10">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#FF8DA1] to-[#FF4D6D] flex items-center justify-center text-white font-display font-bold text-xl shadow-md animate-heart-pulse">
                ψ
              </div>
              <div>
                <h1 className="font-display font-semibold text-sm text-[#FFF0F2] flex items-center gap-1">
                  {companionName} <span className="text-[10px]">🌸</span>
                </h1>
                <span className="text-[9px] font-bold text-[#FFBACF] tracking-widest uppercase block">PsLE Prep Portal</span>
                <span className="text-[8.5px] font-mono mt-0.5 font-bold text-[#A8FFA1] bg-emerald-950/40 px-2 py-0.5 rounded-full inline-block">
                  ⚖ {userSuite}
                </span>
              </div>
            </div>
            
            <div className="flex items-center gap-1.5 z-10">
              <button
                onClick={() => {
                  setActiveTab('preferences');
                  setMobileMenuOpen(false);
                }}
                className="p-2.5 bg-[#4A3B68] text-[#FFBACF] hover:bg-[#FF5D8F] hover:text-white rounded-xl transition-colors cursor-pointer border-0"
                title="Preferences & Settings"
              >
                <Settings className="w-4 h-4" />
              </button>
              <button
                onClick={handleLogout}
                className="p-2.5 bg-[#4A3B68] text-rose-300 hover:bg-rose-600 hover:text-white rounded-xl transition-colors cursor-pointer border-0"
                title="Sign Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Navigation Menu Grid */}
          <div className="bg-[#2C1E43] p-4 rounded-3xl border border-[#3E2E5B] shadow-md space-y-4">
            
            {/* Group 1: Core Review Spaces */}
            <div className="space-y-1">
              <div className="flex items-center justify-between px-3 mb-1.5">
                <span className="text-[9px] font-sans font-bold uppercase tracking-wider text-[#FFBACF]/70">
                  Core Syllabus Spaces
                </span>
              </div>

              <button
                onClick={() => { setActiveTab('home'); setMobileMenuOpen(false); }}
                className={`w-full text-left px-3.5 py-2.5 rounded-2xl text-[11px] font-semibold flex items-center justify-between transition-all ${
                  activeTab === 'home'
                    ? 'bg-[#FF5D8F] text-white shadow-md font-bold'
                    : 'text-[#D5C2E7] hover:bg-[#3E2E5B] hover:text-[#FFF0F2]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-xs">⊞</span>
                  <span>Student Dashboard</span>
                </div>
                <ChevronRight className={`w-3 h-3 opacity-80 ${activeTab === 'home' ? 'text-white' : 'text-[#D5C2E7]'}`} />
              </button>

              <button
                onClick={() => { setSelectedSubject('all'); setActiveTab('exams'); setMobileMenuOpen(false); }}
                className={`w-full text-left px-3.5 py-2.5 rounded-2xl text-[11px] font-semibold flex items-center justify-between transition-all ${
                  activeTab === 'exams'
                    ? 'bg-[#FF5D8F] text-white shadow-md font-bold'
                    : 'text-[#D5C2E7] hover:bg-[#3E2E5B] hover:text-[#FFF0F2]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <BookOpen className="w-3.5 h-3.5 shrink-0" />
                  <span>Simulated board exam</span>
                </div>
                <ChevronRight className={`w-3 h-3 opacity-80 ${activeTab === 'exams' ? 'text-white' : 'text-[#D5C2E7]'}`} />
              </button>

              <button
                onClick={() => { setActiveTab('library'); setMobileMenuOpen(false); }}
                className={`w-full text-left px-3.5 py-2.5 rounded-2xl text-[11px] font-semibold flex items-center justify-between transition-all ${
                  activeTab === 'library'
                    ? 'bg-[#FF5D8F] text-white shadow-md font-bold'
                    : 'text-[#D5C2E7] hover:bg-[#3E2E5B] hover:text-[#FFF0F2]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>Test Encyclopedia</span>
                </div>
                <ChevronRight className={`w-3 h-3 opacity-80 ${activeTab === 'library' ? 'text-white' : 'text-[#D5C2E7]'}`} />
              </button>

              <button
                onClick={() => { setActiveTab('plan'); setMobileMenuOpen(false); }}
                className={`w-full text-left px-3.5 py-2.5 rounded-2xl text-[11px] font-semibold flex items-center justify-between transition-all ${
                  activeTab === 'plan'
                    ? 'bg-[#FF5D8F] text-white shadow-md font-bold'
                    : 'text-[#D5C2E7] hover:bg-[#3E2E5B] hover:text-[#FFF0F2]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Calendar className="w-3.5 h-3.5 shrink-0" />
                  <span>Study Planner Calendar</span>
                </div>
                <ChevronRight className={`w-3 h-3 opacity-80 ${activeTab === 'plan' ? 'text-white' : 'text-[#D5C2E7]'}`} />
              </button>

              <button
                onClick={() => { setActiveTab('tos'); setMobileMenuOpen(false); }}
                className={`w-full text-left px-3.5 py-2.5 rounded-2xl text-[11px] font-semibold flex items-center justify-between transition-all ${
                  activeTab === 'tos'
                    ? 'bg-[#FF5D8F] text-white shadow-md font-bold'
                    : 'text-[#D5C2E7] hover:bg-[#3E2E5B] hover:text-[#FFF0F2]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <ClipboardCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>PRC Syllabi TOS Tracker</span>
                </div>
                <ChevronRight className={`w-3 h-3 opacity-80 ${activeTab === 'tos' ? 'text-white' : 'text-[#D5C2E7]'}`} />
              </button>
            </div>

            {/* Group 2: PSYnc Co-pilot Tools */}
            <div className="space-y-1">
              <div className="flex items-center justify-between px-3 mb-1.5 pt-1">
                <span className="text-[9px] font-sans font-bold uppercase tracking-wider text-[#FFBACF]/70">
                  PSYnc AI Assistants
                </span>
              </div>

              <button
                onClick={() => { setActiveTab('copilot'); setMobileMenuOpen(false); }}
                className={`w-full text-left px-3.5 py-2.5 rounded-2xl text-[11px] font-semibold flex items-center justify-between transition-all ${
                  activeTab === 'copilot'
                    ? 'bg-[#FF5D8F] text-white shadow-md font-bold font-bold'
                    : 'text-[#D5C2E7] hover:bg-[#3E2E5B] hover:text-[#FFF0F2]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Brain className="w-3.5 h-3.5 shrink-0" />
                  <span>PSYnc AI Co-Pilot</span>
                </div>
                <ChevronRight className={`w-3 h-3 opacity-80 ${activeTab === 'copilot' ? 'text-white' : 'text-[#D5C2E7]'}`} />
              </button>

              <button
                onClick={() => { setActiveTab('dsm5'); setMobileMenuOpen(false); }}
                className={`w-full text-left px-3.5 py-2.5 rounded-2xl text-[11px] font-semibold flex items-center justify-between transition-all ${
                  activeTab === 'dsm5'
                    ? 'bg-[#FF5D8F] text-white shadow-md font-bold'
                    : 'text-[#D5C2E7] hover:bg-[#3E2E5B] hover:text-[#FFF0F2]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Layers className="w-3.5 h-3.5 shrink-0" />
                  <span>DSM-5 Disorders Portal</span>
                </div>
                <ChevronRight className={`w-3 h-3 opacity-80 ${activeTab === 'dsm5' ? 'text-white' : 'text-[#D5C2E7]'}`} />
              </button>

              <button
                onClick={() => { setActiveTab('referrals'); setMobileMenuOpen(false); }}
                className={`w-full text-left px-3.5 py-2.5 rounded-2xl text-[11px] font-semibold flex items-center justify-between transition-all ${
                  activeTab === 'referrals'
                    ? 'bg-[#FF5D8F] text-white shadow-md font-bold'
                    : 'text-[#D5C2E7] hover:bg-[#3E2E5B] hover:text-[#FFF0F2]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Users className="w-3.5 h-3.5 shrink-0" />
                  <span>Peer Bulletin Board</span>
                </div>
                <ChevronRight className={`w-3 h-3 opacity-80 ${activeTab === 'referrals' ? 'text-white' : 'text-[#D5C2E7]'}`} />
              </button>

              <button
                onClick={() => { setActiveTab('metrics'); setMobileMenuOpen(false); }}
                className={`w-full text-left px-3.5 py-2.5 rounded-2xl text-[11px] font-semibold flex items-center justify-between transition-all ${
                  activeTab === 'metrics'
                    ? 'bg-[#FF5D8F] text-white shadow-md font-bold'
                    : 'text-[#D5C2E7] hover:bg-[#3E2E5B] hover:text-[#FFF0F2]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Award className="w-3.5 h-3.5 shrink-0" />
                  <span>Achievements & Metrics</span>
                </div>
                <ChevronRight className={`w-3 h-3 opacity-80 ${activeTab === 'metrics' ? 'text-white' : 'text-[#D5C2E7]'}`} />
              </button>
            </div>

            {/* Group 3: Core Utilities */}
            <div className="space-y-1">
              <div className="flex items-center justify-between px-3 mb-1.5 pt-1">
                <span className="text-[9px] font-sans font-bold uppercase tracking-wider text-[#FFBACF]/70">
                  Review Utilities
                </span>
              </div>

              <button
                onClick={() => { setActiveTab('focus'); setMobileMenuOpen(false); }}
                className={`w-full text-left px-3.5 py-2.5 rounded-2xl text-[11px] font-semibold flex items-center justify-between transition-all ${
                  activeTab === 'focus'
                    ? 'bg-[#FF5D8F] text-white shadow-md font-bold'
                    : 'text-[#D5C2E7] hover:bg-[#3E2E5B] hover:text-[#FFF0F2]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  <span>Pomodoro Focus shield</span>
                </div>
                <ChevronRight className={`w-3 h-3 opacity-80 ${activeTab === 'focus' ? 'text-white' : 'text-[#D5C2E7]'}`} />
              </button>

              <button
                onClick={() => { setActiveTab('gwa'); setMobileMenuOpen(false); }}
                className={`w-full text-left px-3.5 py-2.5 rounded-2xl text-[11px] font-semibold flex items-center justify-between transition-all ${
                  activeTab === 'gwa'
                    ? 'bg-[#FF5D8F] text-white shadow-md font-bold'
                    : 'text-[#D5C2E7] hover:bg-[#3E2E5B] hover:text-[#FFF0F2]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Sliders className="w-3.5 h-3.5 shrink-0" />
                  <span>Weighted GWA Calculator</span>
                </div>
                <ChevronRight className={`w-3 h-3 opacity-80 ${activeTab === 'gwa' ? 'text-white' : 'text-[#D5C2E7]'}`} />
              </button>

              <button
                onClick={() => { setActiveTab('help'); setMobileMenuOpen(false); }}
                className={`w-full text-left px-3.5 py-2.5 rounded-2xl text-[11px] font-semibold flex items-center justify-between transition-all ${
                  activeTab === 'help'
                    ? 'bg-[#FF5D8F] text-white shadow-md font-bold'
                    : 'text-[#D5C2E7] hover:bg-[#3E2E5B] hover:text-[#FFF0F2]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Coins className="w-3.5 h-3.5 shrink-0" />
                  <span>Upgrade & send tickets</span>
                </div>
                <ChevronRight className={`w-3 h-3 opacity-80 ${activeTab === 'help' ? 'text-white' : 'text-[#D5C2E7]'}`} />
              </button>

              <button
                onClick={() => { setActiveTab('admin'); setMobileMenuOpen(false); }}
                className={`w-full text-left px-3.5 py-2.5 rounded-2xl text-[11px] font-semibold flex items-center justify-between transition-all ${
                  activeTab === 'admin'
                    ? 'bg-[#FF5D8F] text-white shadow-md font-bold'
                    : 'text-[#D5C2E7] hover:bg-[#3E2E5B] hover:text-[#FFF0F2]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                  <span>Curriculum Admin</span>
                  {userEmail === 'studyfilesbyz@gmail.com' && (
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  )}
                </div>
                <ChevronRight className={`w-3 h-3 opacity-80 ${activeTab === 'admin' ? 'text-white' : 'text-[#D5C2E7]'}`} />
              </button>
            </div>

          </div>
        </div>

        {/* Right Side: Active Workspace Card View styled after delightful sticker notebook */}
        <div className="flex-1 bg-white rounded-3xl border-2 border-[#FFD1DC] shadow-lg p-5 md:p-8 overflow-hidden min-h-[44rem] flex flex-col justify-between relative">
          
          {/* Subtle Pink Sticky Note Deco Tack in the Corner */}
          <div className="absolute top-0 right-10 w-8 h-4 bg-[#FF8DA1]/30 rounded-b-md transform rotate-2 pointer-events-none" />

          <div className="flex-1">
            {activeTab === 'home' && (
              <Dashboard
                stats={stats}
                onNavigate={(tab) => {
                  setActiveTab(tab);
                  setMobileMenuOpen(false);
                }}
                onSelectSubject={(subj) => setSelectedSubject(subj)}
              />
            )}

            {activeTab === 'exams' && (
              <MockExamEngine
                selectedSubject={selectedSubject}
                onAddScore={handleAddQuizScore}
                onSelectSubject={(subj) => setSelectedSubject(subj)}
              />
            )}

            {activeTab === 'library' && (
              <TestLibrary />
            )}

            {activeTab === 'plan' && (
              <StudyPlanBuilder
                onPlanGenerated={handlePlanGenerated}
              />
            )}

            {activeTab === 'tos' && (
              <TOSTracker />
            )}

            {activeTab === 'copilot' && (
              <PSYncCoPilot />
            )}

            {activeTab === 'dsm5' && (
              <DSM5Portal />
            )}

            {activeTab === 'referrals' && (
              <ColleagueReferrals />
            )}

            {activeTab === 'metrics' && (
              <AchievementsMetrics stats={stats} />
            )}

            {activeTab === 'focus' && (
              <PomodoroShield />
            )}

            {activeTab === 'gwa' && (
              <GWACalculator />
            )}

            {activeTab === 'help' && (
              <CashHelpDesk />
            )}

            {activeTab === 'preferences' && (
              <Preferences
                onSave={(email, companion) => {
                  setUserEmail(email);
                  setCompanionName(companion);
                }}
                onLogout={handleLogout}
              />
            )}

            {activeTab === 'admin' && (
              <CurriculumAdmin
                currentUserEmail={userEmail}
                onResetUserStats={(emailToReset) => {
                  if (emailToReset.toLowerCase() === userEmail.toLowerCase()) {
                    setStats({ quizzesTaken: 0, avgScore: 0, plansGenerated: 0 });
                  }
                }}
              />
            )}
          </div>

          {/* Footer containing credits and legal context */}
          <div className="border-t border-[#FFE3E8] pt-6 mt-12 text-[10px] text-pink-700/60 flex flex-col sm:flex-row justify-between items-center gap-4 select-none">
            <span className="font-bold flex items-center gap-1">
              PsLE Prep Portal
            </span>
            <div className="flex gap-4 font-bold text-pink-600/80">
              <span className="hover:underline cursor-pointer">Ethical Guidelines ♡</span>
              <span>&bull;</span>
              <span className="hover:underline cursor-pointer font-display">DSM-5-TR Board Study</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
