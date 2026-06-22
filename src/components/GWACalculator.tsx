import React, { useState } from 'react';
import { Landmark, Award, AlertTriangle, ShieldCheck, Sparkles, RefreshCw, BarChart2 } from 'lucide-react';

interface SubjectGrade {
  name: string;
  weight: number;
  grade: number;
}

export default function GWACalculator() {
  const [grades, setGrades] = useState<SubjectGrade[]>([
    { name: 'Advanced Theories of Personality', weight: 20, grade: 80 },
    { name: 'Counseling & Psychotherapy', weight: 25, grade: 82 },
    { name: 'Advanced Psychological Assessment', weight: 30, grade: 78 },
    { name: 'Advanced Abnormal Psychology', weight: 25, grade: 76 }
  ]);

  const handleGradeChange = (index: number, val: number) => {
    const clampedVal = Math.max(0, Math.min(100, val || 0));
    setGrades((prev) => {
      const next = [...prev];
      next[index].grade = clampedVal;
      return next;
    });
  };

  // Compute metrics
  const weightedAverage = grades.reduce((sum, subj) => {
    return sum + (subj.grade * (subj.weight / 100));
  }, 0);

  // Check sub-grade failures (automatic PRC fail if any individual paper drops below 50%)
  const hasSubGradeFail = grades.some((subj) => subj.grade < 50);
  const isPassing = weightedAverage >= 75 && !hasSubGradeFail;

  return (
    <div className="space-y-6">
      {/* Intro Header */}
      <div className="bg-gradient-to-br from-[#FFF5F7] to-[#FFE3E8] p-6 rounded-3xl border-2 border-[#FFD1DC] flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative">
        <div className="absolute right-4 top-2 text-2xl select-none opacity-40">🧮🗳️</div>
        <div>
          <span className="text-[#FF4D6D] uppercase tracking-widest text-[9px] font-bold py-1 px-2.5 rounded-full bg-white/70 inline-block">
            PRC Grading Engine
          </span>
          <h2 className="text-xl font-display font-semibold text-[#2C1E43] mt-2 flex items-center gap-2">
            Weighted GWA & Exam Predictor 💡🔬
          </h2>
          <p className="text-xs text-pink-950/80 mt-1 max-w-xl leading-relaxed">
            Input your simulated examination grades (0-100) to predict your General Weighted Average. Factored strictly on Board of Psychology weighting models.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Input Grades Panel */}
        <div className="lg:col-span-2 bg-white p-5 rounded-3xl border-2 border-[#FFD1DC] shadow-xs space-y-5">
          <div className="flex justify-between items-center pb-2 border-b-2 border-dashed border-[#FFE3E8]">
            <span className="text-xs font-display font-semibold text-[#2C1E43] flex items-center gap-1.5">
              <span>Syllabus Papers Weighting Simulation</span>
            </span>
            <span className="text-[10px] text-gray-400 font-bold">Sum of weights: 100%</span>
          </div>

          <div className="space-y-4">
            {grades.map((subj, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-[#FFFDFB] border border-pink-100 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div className="space-y-0.5">
                  <h4 className="text-xs font-display font-bold text-[#2C1E43]">{subj.name}</h4>
                  <p className="text-[10px] text-pink-700 font-bold uppercase tracking-wider">
                    Weight: {subj.weight}% of exam
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-full sm:w-32">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={subj.grade}
                      onChange={(e) => handleGradeChange(idx, Number(e.target.value))}
                      className="w-full h-1.5 bg-pink-150 bg-pink-100 rounded-lg appearance-none cursor-pointer accent-[#FF5D8F]"
                    />
                  </div>

                  <div className="flex items-center gap-1">
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={subj.grade === 0 ? '' : subj.grade}
                      onChange={(e) => handleGradeChange(idx, Number(e.target.value))}
                      className="w-14 bg-white border-2 border-[#FFD1DC] rounded-xl py-1 text-center font-mono font-bold text-xs focus:outline-none focus:ring-2 focus:ring-[#FF5D8F]"
                    />
                    <span className="text-xs text-gray-450">%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Predictive Results Board */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-5 rounded-3xl border-2 border-[#FFD1DC] shadow-xs space-y-4 text-center">
            <h3 className="font-display font-semibold text-xs text-[#2C1E43] pb-2 border-b-2 border-dashed border-[#FFE3E8] flex justify-center items-center gap-1.5 w-full">
              <span>🎯 Predicted Board Status</span>
            </h3>

            {/* Simulated Score Gauge info */}
            <div className="space-y-1 py-1.5">
              <span className="text-[9px] uppercase tracking-widest text-[#FF4D6D] font-bold bg-[#FFEBF0] px-3 py-1 rounded-full">
                General Weighted Average
              </span>
              <div className="text-4xl font-display font-bold text-[#2C1E43] mt-2">
                {weightedAverage.toFixed(2)}%
              </div>
            </div>

            {/* Verdict Display */}
            {isPassing ? (
              <div className="p-4 bg-[#EEF7F2] border border-[#C1E3D6] rounded-2xl text-emerald-800 space-y-1 text-xs">
                <div className="flex items-center justify-center gap-1.5 font-bold">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Licensed Psychologist 🎉</span>
                </div>
                <p className="text-[10px] text-emerald-990 font-sans leading-normal">
                  Your simulated index points reach the passing benchmark. Maintain active recall and seek moral boundaries!
                </p>
              </div>
            ) : (
              <div className="p-4 bg-pink-50 border border-pink-200 rounded-2xl text-pink-700 space-y-1 text-xs">
                <div className="flex items-center justify-center gap-1.5 font-bold">
                  <AlertTriangle className="w-4 h-4 text-pink-600" />
                  <span>Target Unmet</span>
                </div>
                {hasSubGradeFail ? (
                  <p className="text-[10px] text-pink-900 font-sans leading-normal">
                    PRC rules dictate that no single board paper shall drop below 50% score. Improve your weak subjects!
                  </p>
                ) : (
                  <p className="text-[10px] text-pink-900 font-sans leading-normal">
                    Weighted average is below the 75% target threshold. Take mock exams to reinforce missing recall components.
                  </p>
                )}
              </div>
            )}

            {/* Quick summary lists */}
            <div className="border-t border-dashed border-[#FFE3E8] pt-3 text-[10px] space-y-1.5 text-left text-gray-500 font-sans">
              <div className="flex justify-between">
                <span>PRC Required Average:</span>
                <span className="font-bold text-gray-900">75.00%</span>
              </div>
              <div className="flex justify-between">
                <span>Minimum Individual Paper:</span>
                <span className="font-bold text-gray-900">50.00%</span>
              </div>
              <div className="flex justify-between">
                <span>Your lowest paper grade:</span>
                <span className={`font-bold ${Math.min(...grades.map((g) => g.grade)) < 50 ? 'text-pink-600' : 'text-gray-900'}`}>
                  {Math.min(...grades.map((g) => g.grade))}%
                </span>
              </div>
            </div>
          </div>

          {/* Ethics warning footer */}
          <div className="p-4 rounded-2xl bg-violet-50 border border-violet-100 flex items-start gap-2.5 text-[10px] text-violet-900">
            <span>📘</span>
            <p className="leading-relaxed font-sans font-medium">
              Passing predictions are estimations based on uniform scoring grids. Actual board exams factor curve-weighting based on overall national batch statistics. Keep studying!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
