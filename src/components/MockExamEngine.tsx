import React, { useState, useEffect } from 'react';
import { MOCK_QUESTIONS } from '../data';
import { Question } from '../types';
import { Play, RotateCcw, AlertTriangle, CheckCircle, HelpCircle, ArrowRight, Eye, Trophy, Sparkles, Cpu, Loader2, StickyNote, X, Plus, Trash2 } from 'lucide-react';

interface MockExamEngineProps {
  selectedSubject: 'all' | 'abnormal' | 'assessment' | 'counseling' | 'clinical' | 'ethics';
  onAddScore: (score: number) => void;
  onSelectSubject: (subject: 'all' | 'abnormal' | 'assessment' | 'counseling' | 'clinical' | 'ethics') => void;
}

export default function MockExamEngine({
  selectedSubject,
  onAddScore,
  onSelectSubject,
}: MockExamEngineProps) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [isSubmitted, setIsSubmitted] = useState<Record<string, boolean>>({});
  const [examMode, setExamMode] = useState<'review' | 'exam' | 'setup'>('setup');
  const [timer, setTimer] = useState(600); // 10 minutes in seconds for simulated pressure
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [isExamCompleted, setIsExamCompleted] = useState(false);

  const [isGenerating, setIsGenerating] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiCount, setAiCount] = useState(5);
  const [reviewSize, setReviewSize] = useState<number>(30);

  const getSimulatedBoardConfig = (subj: string) => {
    switch (subj) {
      case 'clinical':
        return { items: 100, hours: 3 };
      case 'assessment':
        return { items: 150, hours: 3 };
      case 'abnormal':
        return { items: 130, hours: 3 };
      case 'counseling':
        return { items: 130, hours: 3 };
      case 'ethics':
        return { items: 100, hours: 3 };
      default:
        return { items: 100, hours: 3 };
    }
  };

  // Quick Notes State
  const [showNotes, setShowNotes] = useState(false);
  const [notesBySubject, setNotesBySubject] = useState<Record<string, Array<{ id: string; text: string; timestamp: string }>>>({});
  const [newNoteText, setNewNoteText] = useState('');
  const [activeNotesSubject, setActiveNotesSubject] = useState<'abnormal' | 'assessment' | 'counseling' | 'clinical' | 'ethics'>('abnormal');

  // Load notes on component mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('boardpass_ph_subject_notes');
      if (stored) {
        setNotesBySubject(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Error loading subject notes:', e);
    }
  }, []);

  // Sync activeNotesSubject when currently viewed question changes
  useEffect(() => {
    if (questions[currentIndex]) {
      const qSub = questions[currentIndex].subject;
      if (qSub) {
        setActiveNotesSubject(qSub as any);
      }
    }
  }, [currentIndex, questions]);

  const handleAddNote = () => {
    if (!newNoteText.trim()) return;
    const noteId = `note-${Date.now()}`;
    const newNote = {
      id: noteId,
      text: newNoteText.trim(),
      timestamp: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
    };

    const updated = {
      ...notesBySubject,
      [activeNotesSubject]: [newNote, ...(notesBySubject[activeNotesSubject] || [])]
    };

    setNotesBySubject(updated);
    localStorage.setItem('boardpass_ph_subject_notes', JSON.stringify(updated));
    setNewNoteText('');
  };

  const handleDeleteNote = (subj: string, id: string) => {
    const updatedSubjNotes = (notesBySubject[subj] || []).filter(note => note.id !== id);
    const updated = {
      ...notesBySubject,
      [subj]: updatedSubjNotes
    };
    setNotesBySubject(updated);
    localStorage.setItem('boardpass_ph_subject_notes', JSON.stringify(updated));
  };

  // Subject code display values
  const subjectsConfig = {
    all: 'All Subjects',
    clinical: 'Advanced Theories of Personality',
    counseling: 'Counseling & Psychotherapy',
    assessment: 'Advanced Psychological Assessment',
    abnormal: 'Advanced Abnormal Psychology',
    ethics: 'Ethics & Laws',
  };

  const generateAIQuestions = async (count: number) => {
    setIsGenerating(true);
    setAiError(null);
    const newQuestions: Question[] = [];
    try {
      for (let i = 0; i < count; i++) {
        const response = await fetch('/api/gemini/generate-question', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ subject: selectedSubject === 'all' ? undefined : selectedSubject })
        });
        if (!response.ok) {
          const errData = await response.json();
          throw new Error(errData.error || 'Failed to fetch generated item.');
        }
        const data = await response.json();
        newQuestions.push(data);
      }
      setQuestions(newQuestions);
      setExamMode('review'); // go straight inside review mode!
      setCurrentIndex(0);
      setSelectedOption(null);
      setUserAnswers({});
      setIsSubmitted({});
      setIsExamCompleted(false);
    } catch (err: any) {
      console.error(err);
      setAiError(
        err.message?.includes('GEMINI_API_KEY')
          ? 'The Gemini API key is missing. Please add GEMINI_API_KEY under Settings > Secrets to generate scenario items.'
          : err.message || 'Error occurred generating AI items.'
      );
    } finally {
      setIsGenerating(false);
    }
  };

  useEffect(() => {
    let custom: Question[] = [];
    try {
      const stored = localStorage.getItem('yuki_custom_questions');
      if (stored) {
        custom = JSON.parse(stored);
      }
    } catch (e) {
      console.error('Error fetching custom admin questions:', e);
    }
    const combined = [...MOCK_QUESTIONS, ...custom];
    let filtered = combined;
    if (selectedSubject !== 'all') {
      filtered = combined.filter((q) => q.subject === selectedSubject);
    }
    // Shuffle questions slightly or keep standard
    setQuestions(filtered);
    setCurrentIndex(0);
    setSelectedOption(null);
    setUserAnswers({});
    setIsSubmitted({});
    setIsExamCompleted(false);
  }, [selectedSubject]);

  // Handle timer countdown
  useEffect(() => {
    let interval: any = null;
    if (isTimerActive && timer > 0 && !isExamCompleted) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0 && !isExamCompleted) {
      submitWholeExam();
    }
    return () => clearInterval(interval);
  }, [isTimerActive, timer, isExamCompleted]);

  const startPractice = (mode: 'review' | 'exam') => {
    let custom: Question[] = [];
    try {
      const stored = localStorage.getItem('yuki_custom_questions');
      if (stored) {
        custom = JSON.parse(stored);
      }
    } catch (e) {
      console.error('Error fetching custom admin questions:', e);
    }
    const combined = [...MOCK_QUESTIONS, ...custom];
    let filtered = combined;
    if (selectedSubject !== 'all') {
      filtered = combined.filter((q) => q.subject === selectedSubject);
    }

    let finalQs = [...filtered];

    if (mode === 'exam') {
      const boardConfig = getSimulatedBoardConfig(selectedSubject);
      const examLength = boardConfig.items;
      
      if (filtered.length > 0) {
        let idx = 0;
        finalQs = [...filtered];
        while (finalQs.length < examLength) {
          const baseQ = filtered[idx % filtered.length];
          finalQs.push({
            ...baseQ,
            id: `${baseQ.id}-exam-${finalQs.length}`,
            question: baseQ.question
              .replace(/A \d+-year-old/, () => `A ${24 + (finalQs.length % 22)}-year-old`)
              .replace(/A 28-year-old/, () => `A ${21 + (finalQs.length % 18)}-year-old`)
              .replace(/Filipina/, finalQs.length % 2 === 0 ? 'Filipino licensee' : 'local test referral')
          });
          idx++;
        }
      }
      setQuestions(finalQs);
      setTimer(boardConfig.hours * 3600); // 3 hours = 10800 seconds
      setIsTimerActive(true);
    } else {
      const targetLength = reviewSize;
      if (filtered.length > 0) {
        let idx = 0;
        finalQs = [...filtered];
        while (finalQs.length < targetLength) {
          const baseQ = filtered[idx % filtered.length];
          finalQs.push({
            ...baseQ,
            id: `${baseQ.id}-review-${finalQs.length}`,
            question: baseQ.question
              .replace(/A \d+-year-old/, () => `A ${25 + (finalQs.length % 20)}-year-old`)
              .replace(/A 28-year-old/, () => `A ${22 + (finalQs.length % 15)}-year-old`)
              .replace(/Filipina/, finalQs.length % 2 === 0 ? 'Filipino scholar' : 'board candidate')
          });
          idx++;
        }
        finalQs = finalQs.slice(0, targetLength);
      }
      setQuestions(finalQs);
      setIsTimerActive(false);
    }

    setExamMode(mode);
    setCurrentIndex(0);
    setSelectedOption(null);
    setUserAnswers({});
    setIsSubmitted({});
    setIsExamCompleted(false);
  };

  const handleOptionSelect = (optionIdx: number) => {
    if (examMode === 'review' && isSubmitted[questions[currentIndex].id]) return; // locked
    setSelectedOption(optionIdx);
    setUserAnswers((prev) => ({
      ...prev,
      [questions[currentIndex].id]: optionIdx,
    }));

    if (examMode === 'review') {
      const qId = questions[currentIndex].id;
      setIsSubmitted((prev) => ({ ...prev, [qId]: true }));
    }
  };

  const submitSingleAnswer = () => {
    if (selectedOption === null) return;
    const qId = questions[currentIndex].id;
    setIsSubmitted((prev) => ({ ...prev, [qId]: true }));
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      const nextQId = questions[currentIndex + 1].id;
      setSelectedOption(userAnswers[nextQId] !== undefined ? userAnswers[nextQId] : null);
    }
  };

  const prevQuestion = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      const prevQId = questions[currentIndex - 1].id;
      setSelectedOption(userAnswers[prevQId] !== undefined ? userAnswers[prevQId] : null);
    }
  };

  const submitWholeExam = () => {
    setIsTimerActive(false);
    setIsExamCompleted(true);
    // calculate final score
    let correctCount = 0;
    questions.forEach((q) => {
      if (userAnswers[q.id] === q.correctIndex) {
        correctCount++;
      }
    });
    const finalScore = (correctCount / questions.length) * 100;
    onAddScore(finalScore);
  };

  const formatTime = (secs: number) => {
    const min = Math.floor(secs / 60);
    const sec = secs % 60;
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
  };

  // Reset current view back to selection
  const resetSetup = () => {
    setExamMode('setup');
    setIsTimerActive(false);
    setIsExamCompleted(false);
  };

  return (
    <div className="relative bg-white p-6 rounded-3xl border-2 border-[#FFD1DC] space-y-6 shadow-sm">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b-2 border-dashed border-[#FFE3E8]">
        <div>
          <h2 className="text-xl font-display font-semibold text-[#2C1E43]">Board Practice Room 🎯</h2>
          <p className="text-[11px] text-gray-500 mt-1">
            Replicate official testing parameters or study questions with step-by-step rationales.
          </p>
        </div>

        {/* Dynamic Board Selector */}
        <div className="flex flex-wrap gap-1 bg-[#FFF0F2] p-1 rounded-2xl border border-[#FFD1DC]">
          {(Object.keys(subjectsConfig) as Array<keyof typeof subjectsConfig>).map((subjKey) => (
            <button
              key={subjKey}
              onClick={() => onSelectSubject(subjKey)}
              className={`px-3 py-1.5 rounded-xl text-[10px] font-bold font-display transition-all cursor-pointer ${
                selectedSubject === subjKey
                  ? 'bg-[#FF5D8F] text-white shadow-xs'
                  : 'text-pink-700 hover:text-[#FF4D6D]'
              }`}
            >
              {subjectsConfig[subjKey]}
            </button>
          ))}
        </div>
      </div>

      {examMode === 'setup' ? (
        <div className="py-4 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Card 1: Self-Paced Study Room */}
          <div className="bg-gradient-to-br from-white to-[#FFF5F7] p-6 rounded-3xl border-2 border-[#FFD1DC] flex flex-col justify-between space-y-4">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-[#F2EFFC] flex items-center justify-center text-[#6D5D90] mb-4 border border-violet-100">
                <HelpCircle className="w-5 h-5" />
              </div>
              <h3 className="font-display font-semibold text-sm text-[#2C1E43]">Self-Paced Study Room 🧸</h3>
              <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                Ideal for gradual syllabus mastering. Read each board question, choose your answer, and receive immediate corrective diagnostics, citations, and textbook recommendations.
              </p>

              {/* Sizing Controls for Review Mode */}
              <div className="mt-4 p-3 bg-white rounded-2xl border border-[#FFD1DC] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold text-gray-500">Preset Items:</span>
                  <select 
                    value={reviewSize} 
                    onChange={(e) => setReviewSize(Number(e.target.value))}
                    className="bg-transparent text-[11px] font-bold text-[#FF5D8F] focus:outline-none cursor-pointer"
                  >
                    <option value={5}>5 Items</option>
                    <option value={15}>15 Items</option>
                    <option value={30}>30 Items</option>
                    <option value={50}>50 Items</option>
                    <option value={100}>100 Items</option>
                    <option value={200}>200 Items</option>
                  </select>
                </div>
                <div className="flex items-center justify-between pt-1.5 border-t border-[#FFE3E8]">
                  <span className="text-[10px] uppercase font-bold text-gray-500 font-display">Custom Items:</span>
                  <input
                    type="number"
                    min="1"
                    value={reviewSize}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      if (val >= 1) setReviewSize(val);
                    }}
                    className="w-16 text-right text-[11px] font-bold font-mono text-[#FF5D8F] bg-[#FFF5F7] px-1 py-0.5 rounded border border-[#FFD1DC] focus:outline-none"
                  />
                </div>
              </div>
            </div>
            <button
              onClick={() => startPractice('review')}
              className="w-full mt-4 bg-[#9F8CB6] hover:bg-[#86739E] border-b-4 border-[#78658F] active:border-b-0 text-white py-3 rounded-2xl font-display font-semibold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Eye className="w-4 h-4" /> Start Review Mode ({reviewSize} Items)
            </button>
          </div>

          {/* Card 2: Simulated Timed Board */}
          <div className="bg-gradient-to-br from-white to-[#FFF5F7] p-6 rounded-3xl border-2 border-[#FFD1DC] flex flex-col justify-between space-y-4">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-[#FFEBF0] flex items-center justify-center text-[#FF5D8F] mb-4 border border-pink-100">
                <Trophy className="w-5 h-5" />
              </div>
              <h3 className="font-display font-semibold text-sm text-[#2C1E43]">Simulated Timed Board ⚡</h3>
              <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                Test your limits under real pressure. Simulates the official board pace with a 3-hour countdown timer. Answers are concealed until the complete board paper is submitted.
              </p>

              {/* Simulated Time Board Parameters display */}
              <div className="mt-4 p-3 bg-white rounded-2xl border border-[#FFD1DC] space-y-1 text-center">
                <span className="text-[10px] uppercase font-bold text-gray-500 block">Board Parameters</span>
                <span className="text-xs font-semibold text-[#FF5D8F] font-display">
                  {getSimulatedBoardConfig(selectedSubject).items} items • {getSimulatedBoardConfig(selectedSubject).hours} Hours duration
                </span>
              </div>
            </div>
            <button
              onClick={() => startPractice('exam')}
              className="w-full mt-4 bg-[#FF5D8F] hover:bg-[#FF4D6D] border-b-4 border-[#D94C72] active:border-b-0 text-white py-3 rounded-2xl font-display font-semibold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Play className="w-4 h-4" /> Launch Timed Exam ({getSimulatedBoardConfig(selectedSubject).items} Items)
            </button>
          </div>

          {/* Card 3: BoardPassPH AI Item Challenge */}
          <div className="bg-gradient-to-br from-[#FFFBFB] to-[#FFF0F2] p-6 rounded-3xl border-2 border-[#FFD1DC] flex flex-col justify-between space-y-4">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-[#FFEBF0] flex items-center justify-center text-pink-700 mb-4 border border-pink-200">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </div>
              <h3 className="font-display font-semibold text-sm text-[#2C1E43]">PsLE Item Challenge 🔮</h3>
              <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                Generate dynamic, scenario-based multiple choice items with rigorous differential diagnostic formatting focusing on <strong className="text-[#FF5D8F]">{selectedSubject === 'all' ? 'All Board Subjects' : subjectsConfig[selectedSubject]}</strong>.
              </p>

              {/* AI Sizing parameters */}
              <div className="mt-4 p-3 bg-white rounded-2xl border border-[#FFD1DC] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold text-gray-500">Preset Challenge:</span>
                  <select 
                    value={aiCount} 
                    onChange={(e) => setAiCount(Number(e.target.value))}
                    className="bg-transparent text-[11px] font-bold text-[#FF5D8F] focus:outline-none cursor-pointer"
                  >
                    <option value={1}>1 Item</option>
                    <option value={3}>3 Items</option>
                    <option value={5}>5 Items</option>
                    <option value={10}>10 Items</option>
                    <option value={20}>20 Items</option>
                    <option value={50}>50 Items</option>
                    <option value={100}>100 Items</option>
                  </select>
                </div>
                <div className="flex items-center justify-between pt-1.5 border-t border-[#FFE3E8]">
                  <span className="text-[10px] uppercase font-bold text-gray-500">Custom Challenge:</span>
                  <input
                    type="number"
                    min="1"
                    value={aiCount}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      if (val >= 1) setAiCount(val);
                    }}
                    className="w-16 text-right text-[11px] font-bold font-mono text-[#FF5D8F] bg-[#FFF5F7] px-1 py-0.5 rounded border border-[#FFD1DC] focus:outline-none"
                  />
                </div>
              </div>

              {aiError && (
                <p className="text-[10px] font-medium text-pink-700 mt-2 bg-pink-50 p-2 rounded-xl border border-pink-100 leading-normal">
                  {aiError}
                </p>
              )}
            </div>

            <button
              onClick={() => generateAIQuestions(aiCount)}
              disabled={isGenerating}
              className="w-full mt-4 bg-[#FF5D8F] hover:bg-[#FF4D6D] border-b-4 border-[#D94C72] active:border-b-0 text-white py-3 rounded-2xl font-display font-semibold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-55"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Fetching Vignettes...
                </>
              ) : (
                <>
                  <Cpu className="w-4 h-4" /> Synthesize AI Questions
                </>
              )}
            </button>
          </div>
        </div>
      ) : isExamCompleted ? (
        // Exam Completed Scoring Screen
        <div className="text-center py-6 space-y-6 animate-fade-in max-w-xl mx-auto">
          <div className="w-16 h-16 bg-[#FFEBF0] text-[#FF5D8F] rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-[#FFD1DC] animate-bounce">
            <Trophy className="w-7 h-7" />
          </div>

          <h3 className="text-2xl font-display font-semibold text-[#2C1E43]">Board Results Analyzed</h3>
          <p className="text-xs text-gray-500">
            You completed the review paper for <span className="font-bold text-[#FF5D8F]">{selectedSubject === 'all' ? 'All Selected Subjects' : subjectsConfig[selectedSubject]}</span>.
          </p>

          <div className="bg-gradient-to-br from-white to-[#FFF5F7] p-6 rounded-3xl border-2 border-[#FFD1DC] inline-block w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-center sm:text-left">
              <div className="border-b-2 sm:border-b-0 sm:border-r-2 border-dashed border-[#FFE3E8] pb-4 sm:pb-0 sm:pr-4 py-2">
                <div className="text-[10px] text-pink-700 font-bold tracking-wider uppercase">Your Pass Chance</div>
                <div className="text-3xl font-display font-bold text-[#52876D] mt-1.5">
                  {Math.round(
                    (questions.filter((q) => userAnswers[q.id] === q.correctIndex).length / questions.length) * 100
                  )}% 💕
                </div>
              </div>
              <div className="py-2">
                <div className="text-[10px] text-pink-700 font-bold tracking-wider uppercase">Score Sheet</div>
                <div className="text-3xl font-display font-bold text-[#2C1E43] mt-1.5">
                  {questions.filter((q) => userAnswers[q.id] === q.correctIndex).length} / {questions.length}
                </div>
              </div>
            </div>
          </div>

          <p className="text-[10px] text-gray-400 italic">
            *Standard Board passing score in the Philippines is 75% average across all papers without dropping below 50% on any single paper.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
            <button
              onClick={() => {
                setExamMode('review');
                setIsExamCompleted(false);
                setCurrentIndex(0);
                // Mark all submitted to see correct answers in Review style
                const forceSubmitted: Record<string, boolean> = {};
                questions.forEach((q) => {
                  forceSubmitted[q.id] = true;
                });
                setIsSubmitted(forceSubmitted);
              }}
              className="px-5 py-2.5 rounded-2xl bg-white text-[#2C1E43] border-2 border-[#FFD1DC] font-display font-semibold text-xs hover:bg-[#FFF5F7] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Eye className="w-4 h-4 text-[#FF5D8F]" /> Examine Correction Keys
            </button>
            <button
              onClick={resetSetup}
              className="px-5 py-2.5 rounded-2xl bg-[#FF5D8F] text-white font-display font-semibold text-xs hover:bg-[#FF4D6D] border-b-2 border-[#D94C72] transition-all cursor-pointer"
            >
              Return to Selection
            </button>
          </div>
        </div>
      ) : (
        // Question Layout Panel
        <div className="space-y-6 animate-fade-in">
          {/* Header Status Bar */}
          <div className="flex flex-wrap gap-2 justify-between items-center bg-[#FFF5F7] px-4 py-3 rounded-2xl border border-[#FFD1DC] text-xs">
            <span className="font-bold text-pink-800 font-mono">
              Item {currentIndex + 1} of {questions.length} ({subjectsConfig[questions[currentIndex]?.subject as keyof typeof subjectsConfig]})
            </span>
            <div className="flex items-center gap-2">
              {examMode === 'exam' && (
                <div className={`flex items-center gap-2 font-mono font-bold ${timer < 60 ? 'text-[#FF4D6D] animate-pulse' : 'text-pink-700'}`}>
                  <span>Time Left:</span>
                  <span>{formatTime(timer)}</span>
                </div>
              )}
              {examMode === 'review' && (
                <span className="text-[#6D5D90] font-bold font-display text-[10px] bg-violet-50 px-2.5 py-0.5 rounded-full border border-violet-100">Self-Paced Study Mode</span>
              )}

              {/* Quick Notes Toggle Button */}
              <button
                id="notes-toggle-btn"
                onClick={() => {
                  const currentSub = questions[currentIndex]?.subject;
                  if (currentSub) {
                    setActiveNotesSubject(currentSub as any);
                  }
                  setShowNotes(true);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-pink-100 hover:bg-[#FFEBF0] text-[#FF4D6D] border border-pink-200 font-bold font-display transition shadow-xs text-[10px] cursor-pointer"
              >
                <StickyNote className="w-3.5 h-3.5 text-[#FF5D8F]" />
                <span>Quick Notes</span>
                {((notesBySubject[questions[currentIndex]?.subject || activeNotesSubject] || []).length > 0) && (
                  <span className="bg-[#FF5D8F] text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-mono">
                    {(notesBySubject[questions[currentIndex]?.subject || activeNotesSubject] || []).length}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Current Question Title */}
          <div className="p-5 sm:p-6 bg-gradient-to-br from-white to-[#FFFBFD] rounded-3xl border-2 border-[#FFD1DC] space-y-4">
            <h4 className="text-sm font-display font-bold text-[#2C1E43] leading-relaxed">
              {questions[currentIndex]?.question}
            </h4>

            {/* Answer Options */}
            <div className="space-y-3 pt-2">
              {questions[currentIndex]?.options.map((opt, optIdx) => {
                const getOptionStyle = () => {
                  const qId = questions[currentIndex].id;
                  const isQSubmitted = isSubmitted[qId];

                  // Review mode coloring (instant feedback)
                  if (examMode === 'review' && isQSubmitted) {
                    if (optIdx === questions[currentIndex].correctIndex) {
                      return 'bg-emerald-50 border-emerald-400 text-emerald-800 font-bold';
                    }
                    if (userAnswers[qId] === optIdx) {
                      return 'bg-pink-50 border-pink-400 text-[#FF4D6D]';
                    }
                    return 'opacity-60 bg-gray-50 border-gray-200';
                  }

                  // Non-submitted selection coloring
                  if (selectedOption === optIdx) {
                    return 'bg-[#FFEBF0] border-[#FF5D8F] text-[#FF4D6D] font-bold';
                  }

                  return 'bg-white border-2 border-[#FFD1DC]/80 text-gray-700 hover:bg-[#FFF5F7]';
                };

                return (
                  <button
                    key={optIdx}
                    onClick={() => handleOptionSelect(optIdx)}
                    className={`w-full text-left p-3.5 rounded-2xl border-2 transition-all text-xs flex items-start gap-3 outline-none cursor-pointer ${getOptionStyle()}`}
                  >
                    <span className="font-bold uppercase font-mono mt-0.5 shrink-0 text-[#FF5D8F]">
                      {String.fromCharCode(65 + optIdx)}.
                    </span>
                    <span className="leading-relaxed font-sans">{opt}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Explanation Area (Only if submitted or in review mode after submit) */}
          {examMode === 'review' && isSubmitted[questions[currentIndex]?.id] && (
            <div className="p-4 bg-[#EEF7F2] rounded-2xl border border-emerald-200 space-y-1.5 animate-fade-in text-xs">
              <div className="flex items-center gap-1.5 text-emerald-800 font-bold font-display">
                <CheckCircle className="w-4 h-4 text-emerald-700" />
                <span>Diagnostic Corrective Feedback</span>
              </div>
              <p className="text-gray-750 leading-relaxed text-[11px]">
                {questions[currentIndex]?.explanation}
              </p>
              {questions[currentIndex]?.reference && (
                <div className="text-[10px] text-gray-500 font-medium font-serif italic pt-1.5 border-t border-dashed border-emerald-200 flex justify-between items-center">
                  <span>Syllabus Board Reference:</span>
                  <span>{questions[currentIndex]?.reference}</span>
                </div>
              )}
            </div>
          )}

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-2.5 border-t-2 border-dashed border-[#FFE3E8]">
            <div className="flex gap-2">
              <button
                onClick={prevQuestion}
                disabled={currentIndex === 0}
                className="px-4 py-2 text-xs rounded-xl border-2 border-[#FFD1DC] bg-white font-display font-semibold hover:bg-pink-50 disabled:opacity-40 transition-all text-pink-700 cursor-pointer"
              >
                &lsaquo; Back
              </button>
              <button
                onClick={nextQuestion}
                disabled={currentIndex === questions.length - 1}
                className="px-4 py-2 text-xs rounded-xl border-2 border-[#FFD1DC] bg-white font-display font-semibold hover:bg-pink-50 disabled:opacity-40 transition-all text-pink-700 cursor-pointer"
              >
                Next &rsaquo;
              </button>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={resetSetup}
                className="px-4 py-2 text-xs text-[#FF5D8F] font-semibold hover:underline bg-transparent cursor-pointer"
              >
                Quit Practice
              </button>

              {examMode === 'review' && !isSubmitted[questions[currentIndex]?.id] ? (
                <button
                  onClick={submitSingleAnswer}
                  disabled={selectedOption === null}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-2xl bg-[#9F8CB6] hover:bg-[#86739E] border-b-2 border-[#78658F] text-white font-display font-semibold text-xs disabled:opacity-50 cursor-pointer"
                >
                  Verify Key 🐾
                </button>
              ) : examMode === 'exam' && currentIndex === questions.length - 1 ? (
                <button
                  onClick={submitWholeExam}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-2xl bg-[#FF5D8F] text-white font-display font-semibold text-xs hover:bg-[#FF4D6D] border-b-2 border-[#D94C72] flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                >
                  Submit Board Paper
                </button>
              ) : (
                currentIndex < questions.length - 1 && (
                  <button
                    onClick={nextQuestion}
                    className="w-full sm:w-auto px-6 py-2.5 rounded-2xl bg-[#FF5D8F] hover:bg-[#FF4D6D] border-b-2 border-[#D94C72] text-white font-display font-semibold text-xs transition-colors flex items-center justify-center gap-1 cursor-pointer"
                  >
                    Advance <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )
              )}
            </div>
          </div>
        </div>
      )}

      {/* Quick Notes Absolute Overlay Panel */}
      {showNotes && (
        <div className="fixed inset-0 z-50 bg-[#2C1E43]/45 backdrop-blur-xs flex justify-center sm:justify-end sm:p-4 transition-all duration-300">
          <div className="bg-white w-full sm:max-w-md h-[93vh] sm:h-full mt-auto sm:my-0 rounded-t-3xl sm:rounded-2xl border-t-2 sm:border-2 border-[#FFD1DC] shadow-2xl flex flex-col overflow-hidden animate-slide-up">
            {/* Header */}
            <div className="p-4 border-b border-[#FFE3E8] bg-[#FFF5F7] flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <StickyNote className="w-5 h-5 text-[#FF5D8F]" />
                <div>
                  <h3 className="font-display font-semibold text-sm text-[#2C1E43]">Quick Board Study Notes</h3>
                  <p className="text-[10px] text-gray-500">Mnemonic prompts & reminders per subject</p>
                </div>
              </div>
              <button
                onClick={() => setShowNotes(false)}
                className="p-2 rounded-xl text-gray-400 hover:text-gray-650 hover:bg-gray-100 transition duration-200 cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Subject Selector 2x2 Grid in Overlay (Highly Mobile Friendly - No scrolling needed, exact names) */}
            <div className="px-4 py-3 bg-[#FFFDFE] border-b border-[#FFE3E8] shrink-0">
              <div className="grid grid-cols-2 gap-2 text-center">
                {(Object.keys(subjectsConfig) as Array<keyof typeof subjectsConfig>).map((subjKey) => (
                  <button
                    key={subjKey}
                    onClick={() => setActiveNotesSubject(subjKey)}
                    className={`px-2.5 py-2.5 rounded-xl text-[10px] sm:text-[11px] font-bold font-display leading-tight transition-all cursor-pointer flex justify-center items-center gap-1 border min-h-[44px] ${
                      activeNotesSubject === subjKey
                        ? 'bg-[#FF5D8F] text-white border-[#FF5D8F] shadow-sm'
                        : 'bg-[#FFF0F2] text-pink-700 border-[#FFD1DC] hover:bg-white'
                    }`}
                  >
                    <span className="text-center text-[9px] sm:text-[10px] tracking-tight">{subjectsConfig[subjKey]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Note list (Scrollable) */}
            <div className="flex-grow overflow-y-auto p-4 space-y-3.5">
              {/* Help/Advisory tip */}
              <div className="p-3 bg-[#FFF0F2]/50 rounded-xl border border-[#FFD1DC] text-[10px] text-[#FF4D6D] leading-relaxed shrink-0">
                💡 <strong>Mnemonic Tip:</strong> Keep statements concise. (e.g., <em>"Carl Rogers = Unconditional Positive Regard"</em> or <em>"Assessment Validity = APA Standards"</em>).
              </div>

              {(notesBySubject[activeNotesSubject] || []).length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center space-y-2.5">
                  <div className="w-12 h-12 bg-[#FFF0F2] rounded-full flex items-center justify-center text-pink-300 border border-pink-100 shadow-3xs">
                    <StickyNote className="w-6 h-6 animate-pulse" />
                  </div>
                  <p className="text-[11px] text-gray-500 font-semibold font-display">No study pointers written yet.</p>
                  <p className="text-[10px] text-gray-400 max-w-xs leading-normal">
                    Jot down rapid study hints, board reminders, or memory triggers for <strong>{subjectsConfig[activeNotesSubject]}</strong> below!
                  </p>
                </div>
              ) : (
                (notesBySubject[activeNotesSubject] || []).map((note) => {
                  const style = (() => {
                    switch (activeNotesSubject) {
                      case 'clinical': 
                        return { border: 'border-l-teal-500', bg: 'bg-[#F2FAF9]', text: 'text-teal-950', dot: 'bg-teal-500' };
                      case 'counseling': 
                        return { border: 'border-l-purple-500', bg: 'bg-[#FAF8FC]', text: 'text-purple-950', dot: 'bg-purple-500' };
                      case 'assessment': 
                        return { border: 'border-l-sky-500', bg: 'bg-[#F3F9FD]', text: 'text-sky-950', dot: 'bg-sky-500' };
                      case 'abnormal': 
                      default:
                        return { border: 'border-l-[#FF4D6D]', bg: 'bg-[#FFF6F8]', text: 'text-pink-950', dot: 'bg-[#FF4D6D]' };
                    }
                  })();
                  return (
                    <div
                      key={note.id}
                      className={`group relative border-l-4 ${style.border} ${style.bg} rounded-r-2xl p-3.5 shadow-xs hover:shadow-xs transition-all duration-200`}
                    >
                      <button
                        onClick={() => handleDeleteNote(activeNotesSubject, note.id)}
                        className="absolute right-2 top-2 p-1.5 rounded-lg text-gray-400 hover:text-pink-600 hover:bg-white hover:shadow-3xs transition duration-200 cursor-pointer"
                        title="Delete pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                      <p className={`text-xs ${style.text} pr-6 leading-relaxed font-sans font-medium whitespace-pre-wrap`}>
                        {note.text}
                      </p>
                      <div className="flex items-center gap-1.5 mt-2.5 pt-1 border-t border-dashed border-gray-250/20">
                        <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
                        <span className="text-[9px] text-gray-400 font-mono">
                          {note.timestamp}
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Input Area */}
            <div className="p-4 border-t border-[#FFE3E8] bg-gray-50/80 space-y-2.5 shrink-0">
              <div className="flex gap-2 items-end">
                <textarea
                  value={newNoteText}
                  onChange={(e) => setNewNoteText(e.target.value)}
                  placeholder={`Mnemonic reminder for ${subjectsConfig[activeNotesSubject]}...`}
                  rows={2}
                  className="flex-grow text-xs bg-white border-2 border-[#FFD1DC] rounded-xl p-3 focus:border-[#FF5D8F] focus:outline-none transition leading-normal shadow-3xs resize-none"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleAddNote();
                    }
                  }}
                />
                <button
                  onClick={handleAddNote}
                  disabled={!newNoteText.trim()}
                  className="px-4 py-3 bg-[#FF5D8F] hover:bg-[#FF4D6D] border-b-2 border-[#D94C72] active:border-b-0 text-white rounded-xl flex items-center justify-center transition disabled:opacity-55 cursor-pointer shrink-0 min-h-[44px] min-w-[44px]"
                >
                  <Plus className="w-5 h-5 font-bold" />
                </button>
              </div>
              <div className="flex justify-between items-center px-1 text-[9px] text-gray-400">
                <span>Press Enter to save</span>
                <span className="font-semibold text-pink-700">{subjectsConfig[activeNotesSubject]}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
