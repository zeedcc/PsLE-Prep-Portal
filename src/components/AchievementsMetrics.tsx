import React, { useState } from 'react';
import { Trophy, Star, ShieldCheck, Flame, BookOpen, Clock, BarChart3, HelpCircle } from 'lucide-react';

interface AchievementBadge {
  id: string;
  icon: string;
  title: string;
  description: string;
  difficulty: 'Bronze' | 'Silver' | 'Gold' | 'Epic';
  unlocked: boolean;
}

interface PerformanceMetric {
  subject: string;
  score: number;
  questionsChecked: number;
  status: 'Mastered' | 'Passing' | 'Needs Review';
}

interface AchievementsMetricsProps {
  stats: {
    quizzesTaken: number;
    avgScore: number;
    plansGenerated: number;
  };
}

export default function AchievementsMetrics({ stats }: AchievementsMetricsProps) {
  const email = localStorage.getItem('yuki_user_email') || 'niszelmariedizondelacruz@gmail.com';

  const [completedTopicIds] = useState<string[]>(() => {
    try {
      const userKey = `yuki_${email}_completed_tos_topics`;
      const stored = localStorage.getItem(userKey) || localStorage.getItem('yuki_completed_tos_topics');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const quizzesCount = stats.quizzesTaken;
  const averageScore = Math.round(stats.avgScore);

  // Calculate stats
  const totalCompletedTopics = completedTopicIds.length;

  const BADGES: AchievementBadge[] = [
    {
      id: 'badge-1',
      icon: '🛡️',
      title: 'RA 10029 Guardian',
      description: 'Mastered legal ethics and Filipino practitioner bounds.',
      difficulty: 'Bronze',
      unlocked: totalCompletedTopics >= 2
    },
    {
      id: 'badge-2',
      icon: '🎯',
      title: 'Sikolohiyang Pilipino Hero',
      description: 'Mapped indigenous Filipino concepts and theories of Kapwa.',
      difficulty: 'Silver',
      unlocked: totalCompletedTopics >= 3
    },
    {
      id: 'badge-3',
      icon: '🧠',
      title: 'DSM-5 Diagnostic Sage',
      description: 'Logged 5 clinical vignettes with perfect treatment targets.',
      difficulty: 'Gold',
      unlocked: totalCompletedTopics >= 5
    },
    {
      id: 'badge-4',
      icon: '👑',
      title: 'Summa Cum Laude Status',
      description: 'Aimed for and reached an overall pass score of 80% on simulated tasks.',
      difficulty: 'Epic',
      unlocked: averageScore >= 80
    }
  ];

  const PERFORMANCE_DATA: PerformanceMetric[] = [
    { subject: 'Advanced Theories of Personality', score: 86, questionsChecked: 20, status: 'Mastered' },
    { subject: 'Counseling & Psychotherapy', score: 81, questionsChecked: 25, status: 'Passing' },
    { subject: 'Advanced Psychological Assessment', score: 79, questionsChecked: 30, status: 'Passing' },
    { subject: 'Advanced Abnormal Psychology', score: 68, questionsChecked: 25, status: 'Needs Review' }
  ];

  return (
    <div className="space-y-6">
      {/* Intro Header */}
      <div className="bg-gradient-to-br from-[#FFF5F7] to-[#FFE3E8] p-6 rounded-3xl border-2 border-[#FFD1DC] flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative">
        <div className="absolute right-4 top-2 text-2xl select-none opacity-40">🏆🏅</div>
        <div>
          <span className="text-[#FF4D6D] uppercase tracking-widest text-[9px] font-bold py-1 px-2.5 rounded-full bg-white/70 inline-block">
            Milestones & Metrics
          </span>
          <h2 className="text-xl font-display font-semibold text-[#2C1E43] mt-2 flex items-center gap-2">
            Professional Board Certification Badges 👑🦉
          </h2>
          <p className="text-xs text-pink-950/80 mt-1 max-w-xl leading-relaxed">
            Review performance feedback indices, active progress metrics, and credentials unlocked across your Psychologist Licensure (PsLE) preparations.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Core numbers stack */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className="text-xs font-display font-bold text-[#2C1E43] px-1 uppercase tracking-wider">Metrics Snapshot</h3>

          <div className="bg-white p-5 rounded-3xl border-2 border-[#FFD1DC] space-y-4">
            {/* Average Simulated Score */}
            <div className="flex items-center gap-3.5 pb-3 border-b border-dashed border-[#FFE3E8]">
              <div className="p-2.5 rounded-2xl bg-amber-55 bg-amber-50 text-amber-600 border border-amber-100">
                <Trophy className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Simulated Pass Averages</span>
                <div className="text-lg font-display font-bold text-[#2C1E43] mt-0.5">
                  {averageScore}% GWA
                </div>
              </div>
            </div>

            {/* Total topics completed */}
            <div className="flex items-center gap-3.5 pb-3 border-b border-dashed border-[#FFE3E8]">
              <div className="p-2.5 rounded-2xl bg-[#EEF7F2] text-[#52876D] border border-emerald-100">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Syllabus Milestones Checked</span>
                <div className="text-lg font-display font-bold text-[#2C1E43] mt-0.5">
                  {totalCompletedTopics} Topics
                </div>
              </div>
            </div>

            {/* Simulated drills taken */}
            <div className="flex items-center gap-3.5">
              <div className="p-2.5 rounded-2xl bg-violet-50 text-violet-600 border border-violet-100">
                <BarChart3 className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Clinician Drills Taken</span>
                <div className="text-lg font-display font-bold text-[#2C1E43] mt-0.5">
                  {quizzesCount} simulated trials
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Board Badges Block */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-xs font-display font-bold text-[#2C1E43] px-1 uppercase tracking-wider">Credential Showcase</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {BADGES.map((badge) => (
              <div
                key={badge.id}
                className={`p-4 rounded-3xl border-2 transition-all flex items-start gap-4 relative overflow-hidden ${
                  badge.unlocked
                    ? 'bg-white border-[#C1E3D6] shadow-xs'
                    : 'bg-white/50 border-[#FFD1DC]/40 opacity-70'
                }`}
              >
                {/* Floating unlocked stamp */}
                {badge.unlocked && (
                  <span className="absolute top-2 right-2 text-[8px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">
                    UNLOCKED 🎉
                  </span>
                )}

                <div className="text-3xl select-none shrink-0 p-1 bg-gray-50 rounded-2xl border border-gray-100">
                  {badge.icon}
                </div>

                <div className="space-y-1 z-10">
                  <h4 className="text-xs font-display font-bold text-[#2C1E43] flex items-center gap-1.5">
                    {badge.title}
                  </h4>
                  <span className={`inline-block text-[8px] font-bold px-1.5 py-0.5 rounded-full tracking-wide ${
                    badge.difficulty === 'Bronze' ? 'bg-[#FFF2E0] text-amber-700 border border-[#F6E2CD]' :
                    badge.difficulty === 'Silver' ? 'bg-slate-100 text-slate-700 border border-slate-200' :
                    badge.difficulty === 'Gold' ? 'bg-[#FEF5D1] text-yellow-800 border border-[#E9DCA6]' :
                    'bg-[#FDE7EC] text-pink-700 border border-[#FAC7D2]'
                  }`}>
                    {badge.difficulty} Level
                  </span>
                  <p className="text-[10px] text-gray-500 font-sans leading-relaxed">
                    {badge.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Subject performance index bars */}
          <div className="bg-white p-5 rounded-3xl border-2 border-[#FFD1DC] space-y-4">
            <h4 className="text-xs font-display font-bold text-[#2C1E43] pb-2 border-b border-dashed border-pink-100">Subject Competency Levels</h4>

            <div className="space-y-3">
              {PERFORMANCE_DATA.map((perf, pIdx) => (
                <div key={pIdx} className="space-y-1">
                  <div className="flex justify-between items-center text-[11px] font-medium text-[#2C1E43]">
                    <span className="font-display font-semibold">{perf.subject}</span>
                    <span className="font-bold">{perf.score}% score</span>
                  </div>

                  <div className="w-full bg-pink-150 bg-pink-50 rounded-full h-1.5 border border-pink-100/10">
                    <div
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        perf.score >= 80 ? 'bg-[#52876D]' : perf.score >= 75 ? 'bg-amber-500' : 'bg-[#FF5D8F]'
                      }`}
                      style={{ width: `${perf.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
