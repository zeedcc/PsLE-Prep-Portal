import React, { useState } from 'react';
import { Book, ShieldAlert, Award, FileText, Search, BookOpen, Star, RefreshCw, Layers, Scale, CheckCircle2, Circle } from 'lucide-react';
import BookCover from './BookCover';
import { useFirebaseSync } from '../contexts/FirebaseSyncContext';

interface DashboardProps {
  stats: {
    quizzesTaken: number;
    avgScore: number;
    plansGenerated: number;
  };
  onNavigate: (tab: any) => void;
  onSelectSubject: (subject: 'all' | 'abnormal' | 'assessment' | 'counseling' | 'clinical' | 'ethics') => void;
}

export default function Dashboard({ stats, onNavigate, onSelectSubject }: DashboardProps) {
  const { announcements } = useFirebaseSync();
  const [searchQuery, setSearchQuery] = useState('');

  // Complete Interactive 30 Ethics & Laws topics requested by user
  const ethicsAndLawsTopics = [
    "PAP Code of Ethics",
    "APA Ethical Principles and Code of Conduct",
    "RA 10029 - Philippine Psychology Act of 2009",
    "RA 11036 - Mental Health Law",
    "RA 11469 - Bayanihan to Heal as One Act",
    "RA 11313 - Safe Spaces Act",
    "RA 9262 - Anti-VAWC",
    "RA 7610 - Special Protection of Children",
    "RA 9165 - Comprehensive Dangerous Drug Act of 2002",
    "RA 7277 - Magna Carta for Disabled Persons",
    "RA 9258 - Guidance and Counseling Act",
    "RA 11210 - Expanded Maternity Leave Law",
    "RA 11650 - Inclusive Education Law",
    "RA 10173 - Data Privacy Act",
    "RA 10911 - Anti-Age Discrimination in Employment Act",
    "HB 4982 - SOGIE Bill",
    "RA 7877 - Philippine Anti-Sexual Harrassment",
    "RA 8187 - Paternity Leave Act",
    "RA 8972 - Solo Parents Welfare Act",
    "RA 6727 - Wage Rationalization Act",
    "PD 442 - Labor Code",
    "EO 209 - Family Code",
    "RA 12080 - Basic Education Mental Health and Well-being Promotion Act",
    "RA 11058 - OSH Standards",
    "RA 11165 - Telecommuting Act",
    "CIR 2024-5 - Upgrading Psychologist Positions",
    "RA 11525 - COVID-19 Vaccination Program Act",
    "PROC 297 - Lifting of State Public Health Emergency",
    "RA 8282 - Social Security Act",
    "RA 8188 - Wage Rates Adjustments Act"
  ];

  const email = localStorage.getItem('yuki_user_email') || 'niszelmariedizondelacruz@gmail.com';

  const [checkedLaws, setCheckedLaws] = useState<string[]>(() => {
    try {
      const userKey = `yuki_${email}_mastered_laws`;
      const saved = localStorage.getItem(userKey) || localStorage.getItem('psle_mastered_laws');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isEthicsModalOpen, setIsEthicsModalOpen] = useState(false);
  const [lawsSearch, setLawsSearch] = useState('');

  const handleToggleLaw = (law: string) => {
    const updated = checkedLaws.includes(law)
      ? checkedLaws.filter(l => l !== law)
      : [...checkedLaws, law];
    setCheckedLaws(updated);
    const userKey = `yuki_${email}_mastered_laws`;
    localStorage.setItem(userKey, JSON.stringify(updated));
  };

  // Daily psychologists motivational quote standard to domestic prep
  const studyQuotes = [
    { text: "Ang pag-unawa sa isip ay hakbang tungo sa paggaling ng lipunan. Sparkle on!", author: "Pinoy Clinician Axiom" },
    { text: "The good life is a process, not a state of being. It is a direction, not a destination.", author: "Carl Rogers" },
    { text: "Where id is, there shall ego be. Keep designing with love!", author: "Sigmund Freud" },
    { text: "In all of human history, the psychologist is the guide to our shared humanity.", author: "PRC Board Guideline" }
  ];

  const randomQuoteIndex = Math.floor((new Date().getDate()) % studyQuotes.length);
  const dailyQuote = studyQuotes[randomQuoteIndex];

  // Core book volumes to render in the custom library bookshelf
  const subjects = [
    {
      id: 'abnormal',
      title: 'Advanced Abnormal Psychology',
      subtitle: 'DSM-5-TR Guidebook 📖',
      subjectCode: 'abnormal',
      color: 'red' as const,
      desc: 'Symptom categories, diagnostic criteria, etiology, and exclusions of psychiatric indices.',
    },
    {
      id: 'assessment',
      title: 'Advanced Psychological Assessment',
      subtitle: 'Practical Psychometrics 📐',
      subjectCode: 'assessment',
      color: 'sky' as const,
      desc: 'Test administration, scale analysis, and psychometrics for WAIS, MMPI-2, TAT, and Bender.',
    },
    {
      id: 'counseling',
      title: 'Counseling & Psychotherapy',
      subtitle: 'Clinical Interventions ☕',
      subjectCode: 'counseling',
      color: 'violet' as const,
      desc: 'Therapeutic paradigms, Rogers’ person-centered, Beck’s CBT, DBT, and local counseling styles.',
    },
    {
      id: 'clinical',
      title: 'Advanced Theories of Personality',
      subtitle: 'Syllabus & Theorists 🎭',
      subjectCode: 'clinical',
      color: 'sage' as const,
      desc: 'Psychoanalytic, Neofreudian, Humanistic, Cognitive, and Behaviorist frameworks of major personality systems.',
    },
    {
      id: 'ethics',
      title: 'Ethics & Laws',
      subtitle: 'Board Regulations & Codes ⚖️',
      subjectCode: 'ethics',
      color: 'gold' as const,
      desc: 'PAP Code of Ethics, APA principles, and 30 high-yield codes & regulatory statutory provisions.',
    }
  ];

  const filteredSubjects = subjects.filter(
    (subj) =>
      subj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      subj.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      subj.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );



  return (
    <div className="space-y-8 animate-fade-in">
      {/* Search and Welcome Area style with sweet sticker header */}
      <div className="bg-gradient-to-br from-[#FFF5F7] to-[#FFE3E8] p-6 sm:p-8 rounded-3xl border-2 border-[#FFD1DC] shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative">
        <div className="absolute right-4 top-2 text-2xl select-none opacity-40">🌸</div>
        <div className="z-10">
          <span className="text-[#FF4D6D] uppercase tracking-widest text-[10px] font-bold py-1 px-2.5 rounded-full bg-white/70 inline-block">
            Kamusta, Future Psychologist! 👩‍⚕️💖
          </span>
          <h1 className="text-2xl font-display font-semibold text-[#2C1E43] mt-2.5">
            Mental Health Prep Room
          </h1>
          <p className="text-gray-700 mt-2 text-xs max-w-xl leading-relaxed">
            Welcome to your master preparation center for the Professional Regulation Commission (PRC) Psychologist Licensure Exam. Set up your plan and ace your board papers!
          </p>
        </div>

        {/* Real-time search inside subjects */}
        <div className="relative w-full md:w-80 z-10 shrink-0">
          <input
            type="text"
            placeholder="Search subjects or test specs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border-2 border-[#FFD1DC] rounded-2xl px-4 py-2.5 pl-11 text-xs text-[#2F1F2F] placeholder-pink-300 focus:outline-none focus:ring-2 focus:ring-[#FF5D8F] focus:border-transparent transition-all shadow-xs"
          />
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-pink-300" />
        </div>
      </div>

      {/* Announcements Board */}
      {announcements.length > 0 && (
        <div className="bg-[#FFF9EE] border-2 border-[#FCDCB4] rounded-3xl p-5 shadow-xs relative overflow-hidden space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-xl">📢</span>
            <h3 className="font-display font-black text-xs text-[#2C1E43] uppercase tracking-wider">
              PRC Board Coordinator Announcements & Alerts
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {announcements.map((ann: any) => (
              <div key={ann.id} className="bg-white p-3.5 rounded-2xl border border-[#FCDCB4]/60 space-y-1.5 shadow-2xs relative">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold text-amber-805 bg-amber-100/70 px-2 py-0.5 rounded-full uppercase tracking-wide">
                    {ann.tag}
                  </span>
                  <span className="text-[9px] font-mono text-gray-400 font-bold">
                    {new Date(ann.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <h4 className="text-xs font-display font-semibold text-gray-900">{ann.title}</h4>
                <p className="text-[10.5px] text-gray-600 leading-relaxed font-sans">{ann.content}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Cute Colorful Progress Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Avg quiz style */}
        <div className="bg-[#FFF5F7] p-4 rounded-2xl border-2 border-[#FFD1DC] hover:shadow-md transition-all flex items-center gap-4 relative">
          <div className="p-2.5 rounded-2xl bg-white text-[#FF4D6D] shrink-0 border border-pink-100">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] text-pink-700 font-bold">Avg Quiz Grade</div>
            <div className="text-base font-display font-bold text-[#2C1E43] mt-0.5">
              {stats.avgScore > 0 ? `${stats.avgScore.toFixed(0)}% 💕` : 'No test yet'}
            </div>
          </div>
        </div>

        {/* Practice exam style */}
        <div className="bg-[#EEF7F2] p-4 rounded-2xl border-2 border-[#C1E3D6] hover:shadow-md transition-all flex items-center gap-4">
          <div className="p-2.5 rounded-2xl bg-white text-[#52876D] shrink-0 border border-emerald-100">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] text-[#407B5E] font-bold">Practice Exams</div>
            <div className="text-base font-display font-bold text-[#2C1E43] mt-0.5">
              {stats.quizzesTaken} completed
            </div>
          </div>
        </div>

        {/* Mastered Board Regulations style */}
        <div className="bg-[#F2EFFC] p-4 rounded-2xl border-2 border-[#E1D6ED] hover:shadow-md transition-all flex items-center gap-4">
          <div className="p-2.5 rounded-2xl bg-white text-[#6D5D90] shrink-0 border border-violet-100">
            <Scale className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] text-[#5C4D7D] font-bold">Board Regulations Mastered</div>
            <div className="text-base font-display font-bold text-[#2C1E43] mt-0.5">
              {checkedLaws.length} / {ethicsAndLawsTopics.length} Done ⚖️
            </div>
          </div>
        </div>

        {/* Active plan style */}
        <div className="bg-[#FFF9EE] p-4 rounded-2xl border-2 border-[#FCDCB4] hover:shadow-md transition-all flex items-center gap-4">
          <div className="p-2.5 rounded-2xl bg-white text-[#E99D50] shrink-0 border border-amber-100">
            <RefreshCw className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] text-amber-700 font-bold">Study Plans</div>
            <div className="text-base font-display font-bold text-[#2C1E43] mt-0.5">
              {stats.plansGenerated > 0 ? 'Active Plan 🐾' : 'Not built yet'}
            </div>
          </div>
        </div>
      </div>

      {/* PRC Table of Specifications (TOS) Tracker Highlight banner */}
      <div className="bg-gradient-to-r from-[#FFF5F7] to-[#F2EFFC] p-5 rounded-3xl border-2 border-[#FFD1DC] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:shadow-xs transition-colors">
        <div className="flex items-center gap-3.5">
          <div className="text-3xl select-none">📋</div>
          <div>
            <h3 className="font-display font-bold text-xs text-[#2C1E43] flex items-center gap-2">
              PRC Table of Specifications (TOS) Tracker 🎯
              <span className="text-[8px] bg-[#EEF7F2] text-[#52876D] border border-[#C1E3D6] px-2 py-0.5 rounded-full font-bold uppercase">Ready</span>
            </h3>
            <p className="text-[11px] text-gray-600 mt-1 max-w-xl">
              Check off and track your review progress item-by-item across Advanced Theories, Counseling, Psych Assessment, and Abnormal Psychology.
            </p>
          </div>
        </div>
        <button
          onClick={() => onNavigate('tos')}
          className="bg-[#FF5D8F] hover:bg-[#FF4D6D] border-b-2 border-[#D94C72] text-white text-[10px] font-display font-bold px-4 py-2.5 rounded-2xl transition-all cursor-pointer whitespace-nowrap"
        >
          Open Syllabi Tracker →
        </button>
      </div>

      {/* Quick Nav Tools Grid */}
      <div className="space-y-3">
        <h3 className="text-xs font-display font-bold text-[#2C1E43] tracking-wider uppercase px-1">
          🌸 PSYnc Study Suites & Features
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <button
            onClick={() => onNavigate('copilot')}
            className="p-3.5 bg-white border-2 border-[#FFD1DC] hover:border-pink-300 rounded-2xl text-left transition-all cursor-pointer group"
          >
            <span className="text-xl">🤖</span>
            <h4 className="font-display font-bold text-[#2C1E43] text-xs mt-1.5 group-hover:text-pink-600">AI Co-Pilot</h4>
            <p className="text-[9.5px] text-gray-400 line-clamp-1">Tutor, weakspots & recall</p>
          </button>

          <button
            onClick={() => onNavigate('dsm5')}
            className="p-3.5 bg-white border-2 border-[#FFD1DC] hover:border-pink-300 rounded-2xl text-left transition-all cursor-pointer group"
          >
            <span className="text-xl">📖</span>
            <h4 className="font-display font-bold text-[#2C1E43] text-xs mt-1.5 group-hover:text-pink-600">DSM-5 Portal</h4>
            <p className="text-[9.5px] text-gray-400 line-clamp-1">Searchable criteria & gems</p>
          </button>

          <button
            onClick={() => onNavigate('referrals')}
            className="p-3.5 bg-white border-2 border-[#FFD1DC] hover:border-pink-300 rounded-2xl text-left transition-all cursor-pointer group"
          >
            <span className="text-xl">🤝</span>
            <h4 className="font-display font-bold text-[#2C1E43] text-xs mt-1.5 group-hover:text-pink-600">Referral Board</h4>
            <p className="text-[9.5px] text-gray-400 line-clamp-1">Peer reviews & ethics</p>
          </button>

          <button
            onClick={() => onNavigate('metrics')}
            className="p-3.5 bg-white border-2 border-[#FFD1DC] hover:border-pink-300 rounded-2xl text-left transition-all cursor-pointer group"
          >
            <span className="text-xl">🏆</span>
            <h4 className="font-display font-bold text-[#2C1E43] text-xs mt-1.5 group-hover:text-pink-600">Achievements</h4>
            <p className="text-[9.5px] text-gray-400 line-clamp-1">Mock statistics & badges</p>
          </button>

          <button
            onClick={() => onNavigate('focus')}
            className="p-3.5 bg-white border-2 border-[#FFD1DC] hover:border-pink-300 rounded-2xl text-left transition-all cursor-pointer group"
          >
            <span className="text-xl">⏲️</span>
            <h4 className="font-display font-bold text-[#2C1E43] text-xs mt-1.5 group-hover:text-pink-600">Pomodoro</h4>
            <p className="text-[9.5px] text-gray-400 line-clamp-1">Focus shield & rain noise</p>
          </button>

          <button
            onClick={() => onNavigate('gwa')}
            className="p-3.5 bg-white border-2 border-[#FFD1DC] hover:border-pink-300 rounded-2xl text-left transition-all cursor-pointer group"
          >
            <span className="text-xl">🧮</span>
            <h4 className="font-display font-bold text-[#2C1E43] text-xs mt-1.5 group-hover:text-pink-600">GWA Predictor</h4>
            <p className="text-[9.5px] text-gray-400 line-clamp-1">PRC weight simulations</p>
          </button>

          <button
            onClick={() => onNavigate('help')}
            className="p-3.5 bg-white border-2 border-[#FFD1DC] hover:border-pink-300 rounded-2xl text-left transition-all cursor-pointer group"
          >
            <span className="text-xl">📲</span>
            <h4 className="font-display font-bold text-[#2C1E43] text-xs mt-1.5 group-hover:text-pink-600">Help / GCash</h4>
            <p className="text-[9.5px] text-gray-400 line-clamp-1">Simulate donations & tickets</p>
          </button>

          <button
            onClick={() => onNavigate('preferences')}
            className="p-3.5 bg-white border-2 border-[#FFD1DC] hover:border-pink-300 rounded-2xl text-left transition-all cursor-pointer group"
          >
            <span className="text-xl">⚙️</span>
            <h4 className="font-display font-bold text-[#2C1E43] text-xs mt-1.5 group-hover:text-pink-600">Preferences</h4>
            <p className="text-[9.5px] text-gray-400 line-clamp-1">Bypass profiles & timers</p>
          </button>
        </div>
      </div>

      {/* Primary Bookshelf / Subject Selection matching image */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1">
          <div>
            <h2 className="text-lg font-display font-semibold text-[#2C1E43]">
              Core Syllabus Subject Volumes 📚
            </h2>
            <p className="text-[11px] text-gray-500 mt-0.5">
              Click a cute journal cover below to jump directly into custom review practice.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsEthicsModalOpen(true)}
              className="text-xs font-bold text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200 px-3 py-1.5 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs whitespace-nowrap"
            >
              <span>⚖️ Study Checklist</span>
            </button>
            <button
              onClick={() => onNavigate('exams')}
              className="text-xs font-bold text-[#FF5D8F] bg-[#FFF5F7] hover:bg-pink-100 border border-[#FFD1DC] px-3 py-1.5 rounded-xl transition-colors flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              <span>View Study Board</span>
              <span>&rarr;</span>
            </button>
          </div>
        </div>
      
      {filteredSubjects.length === 0 ? (
        <div className="bg-[#FFF5F7] p-12 text-center rounded-3xl border-2 border-dashed border-[#FFD1DC]">
          <Book className="w-10 h-10 text-pink-300 mx-auto stroke-1 mb-2" />
          <p className="text-gray-500 text-xs font-bold">No textbook volumes match your search queries.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-sans">
          {filteredSubjects.map((subj) => (
            <div
              key={subj.id}
              onClick={() => {
                onSelectSubject(subj.subjectCode as any);
                onNavigate('exams');
              }}
              className="group bg-gradient-to-br from-white to-[#FFF5F7] p-5 rounded-3xl border-2 border-[#FFD1DC] hover:border-[#FF5D8F] hover:shadow-md transition-all flex flex-col sm:flex-row gap-5 items-center cursor-pointer"
            >
                <div className="shrink-0 scale-95 transition-transform duration-300 group-hover:scale-100">
                  <BookCover
                    title={subj.title}
                    subtitle={subj.subtitle}
                    colorTheme={subj.color}
                    size="md"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-between h-full py-1 text-center sm:text-left">
                  <div>
                    <h4 className="font-display font-semibold text-sm text-[#2C1E43] group-hover:text-[#FF4D6D] transition-colors leading-snug">
                      {subj.title}
                    </h4>
                    <span className="text-[10px] font-bold text-[#FF4D6D] bg-[#FFEBF0] px-2.5 py-0.5 rounded-full inline-block mt-1.5 border border-[#FFD1DC]/40">
                      {subj.subtitle}
                    </span>
                    <p className="text-[11px] text-gray-600 mt-2.5 leading-relaxed">
                      {subj.desc}
                    </p>
                  </div>
                  <div className="mt-4 pt-3.5 border-t border-dashed border-[#FFE3E8] flex items-center justify-between text-[10px] font-bold text-gray-400">
                    <span>100% Comprehensive Syllabus</span>
                    <span className="text-[#FF5D8F] group-hover:underline">Start Mode &rarr;</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quote banner */}
      <div className="bg-gradient-to-r from-[#FFF5F7] to-[#FFE3E8] p-4 rounded-2xl border border-[#FFD1DC] flex items-center gap-3.5 relative overflow-hidden">
        <div className="absolute right-0 top-0 text-3xl select-none opacity-10">💭</div>
        <Star className="w-4.5 h-4.5 text-[#FF5D8F] fill-[#FF5D8F] shrink-0 animate-spin" style={{ animationDuration: '6s' }} />
        <div className="text-[11px] font-sans text-pink-700 leading-relaxed font-semibold">
          &ldquo;{dailyQuote.text}&rdquo;
        </div>
      </div>

      {/* Ethics & Laws Modal overlay */}
      {isEthicsModalOpen && (
        <div 
          className="fixed inset-0 bg-[#2C1E43]/50 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto animate-fade-in"
          onClick={() => setIsEthicsModalOpen(false)}
        >
          <div 
            className="bg-white w-full max-w-4xl rounded-3xl border-4 border-[#FFD1DC] shadow-2xl relative max-h-[92vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-[#FFF5F7] to-[#FFE3E8] p-5 border-b-2 border-[#FFD1DC] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-xl">⚖️</span>
                <h3 className="font-display font-bold text-[#2C1E43] text-sm sm:text-base">
                  Ethics & Laws Interactive Syllabus
                </h3>
              </div>
              <button 
                onClick={() => setIsEthicsModalOpen(false)}
                className="px-3 py-1.5 bg-white hover:bg-pink-50 border border-[#FFD1DC] rounded-xl text-xs font-bold text-gray-500 hover:text-pink-600 transition cursor-pointer"
              >
                Close Checklist
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="flex flex-col md:flex-row gap-6 items-center md:items-start text-center md:text-left pb-5 border-b border-dashed border-[#FFE3E8]">
                <div className="shrink-0">
                  <BookCover
                    title="Ethics & Laws"
                    subtitle="Board Regulations ⚖️"
                    colorTheme="gold"
                    size="md"
                  />
                </div>
                <div className="flex-1 space-y-3.5">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-amber-700 bg-amber-100 px-3 py-1 rounded-full border border-amber-200">
                      Syllabus Volume V
                    </span>
                    <h4 className="font-display font-bold text-lg text-[#2C1E43] mt-2">
                      Ethics & Laws Master Journal
                    </h4>
                    <p className="text-xs text-gray-500 leading-relaxed max-w-xl">
                      This volume covers essential codes of conduct, licensing boards regulations, child rights, work conditions, maternity benefits, inclusive education protocols, and remote mental health standards. Mark items of the 30 regulations checklist to calculate your overall Board Readiness!
                    </p>
                  </div>

                  {/* Progress Gauge */}
                  <div className="bg-amber-50/50 p-4 rounded-2xl border border-amber-100 space-y-2">
                    <div className="flex justify-between items-center text-xs font-bold">
                      <span className="text-amber-800">Mastery Progress Gauge</span>
                      <span className="text-amber-700">{Math.round((checkedLaws.length / ethicsAndLawsTopics.length) * 100)}% ({checkedLaws.length} / {ethicsAndLawsTopics.length} Done)</span>
                    </div>
                    <div className="w-full bg-white rounded-full h-2.5 overflow-hidden border border-amber-100">
                      <div
                        className="bg-gradient-to-r from-amber-500 to-amber-600 h-full transition-all duration-500 ease-out"
                        style={{ width: `${(checkedLaws.length / ethicsAndLawsTopics.length) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Real-time search inside laws */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gray-50 p-3.5 rounded-2xl border border-gray-100">
                <div className="text-[11px] font-sans font-medium text-gray-500">
                  🎯 Click cards to check off topics as you finish studying them
                </div>
                <div className="relative w-full sm:max-w-xs">
                  <input
                    type="text"
                    value={lawsSearch}
                    onChange={(e) => setLawsSearch(e.target.value)}
                    placeholder="Search RAs, codes or keywords..."
                    className="w-full text-xs bg-white border border-[#FFD1DC] rounded-xl pl-8 pr-3 py-2 focus:outline-none focus:border-[#FF5D8F] transition text-gray-700 placeholder-gray-400"
                  />
                  <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-2.5" />
                </div>
              </div>

              {/* Topics Grid - strictly 1 block per row on mobile */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {ethicsAndLawsTopics
                  .filter((law) => law.toLowerCase().includes(lawsSearch.toLowerCase()))
                  .map((law, idx) => {
                    const isMastered = checkedLaws.includes(law);
                    return (
                      <div
                        key={idx}
                        onClick={() => handleToggleLaw(law)}
                        className={`p-3.5 rounded-2xl border-2 transition-all cursor-pointer flex items-start gap-3 select-none text-left group ${
                          isMastered
                            ? 'bg-[#F2FAF6] border-[#A3E635] text-[#14532D] shadow-2xs'
                            : 'bg-white border-gray-100 hover:border-amber-200 text-[#2C1E43]'
                        }`}
                      >
                        <button
                          type="button"
                          className="mt-0.5 shrink-0 transition duration-200 focus:outline-none"
                          aria-label={`Mark ${law} as mastered`}
                        >
                          {isMastered ? (
                            <CheckCircle2 className="w-4.5 h-4.5 text-[#52876D] fill-[#EEF7F2]" />
                          ) : (
                            <Circle className="w-4.5 h-4.5 text-amber-300 group-hover:text-amber-400" />
                          )}
                        </button>
                        <div className="space-y-0.5">
                          <span className={`text-[11px] font-sans font-semibold leading-relaxed tracking-tight ${isMastered ? 'line-through text-gray-500' : ''}`}>
                            {law}
                          </span>
                          <span className={`block text-[9px] font-mono tracking-wider ${isMastered ? 'text-[#52876D]' : 'text-amber-600'}`}>
                            {isMastered ? '✓ STUDY DONE' : '◯ UNCHECKED'}
                          </span>
                        </div>
                      </div>
                    );
                  })}
              </div>

              {ethicsAndLawsTopics.filter((law) => law.toLowerCase().includes(lawsSearch.toLowerCase())).length === 0 && (
                <div className="py-12 text-center bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                  <p className="text-xs text-gray-400 font-semibold">No ethics topics or republic acts match "{lawsSearch}"</p>
                </div>
              )}
            </div>

            {/* Modal footer */}
            <div className="bg-gray-50 px-6 py-4 border-t border-gray-100 flex justify-between items-center text-[10px] text-gray-400 font-bold font-mono">
              <span>PRC PROFESSIONAL REGULATION STANDARDS</span>
              <button 
                onClick={() => setIsEthicsModalOpen(false)}
                className="px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-sans font-bold rounded-xl shadow-xs transition cursor-pointer"
              >
                Got It, Save Progress
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
