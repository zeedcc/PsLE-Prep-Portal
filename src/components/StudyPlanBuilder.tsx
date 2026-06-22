import React, { useState, useEffect } from 'react';
import { 
  Calendar as CalendarIcon, 
  Cpu, 
  Shield, 
  AlertCircle, 
  BookOpen, 
  Layers, 
  CheckCircle, 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  Trash2, 
  Edit2, 
  Check, 
  Sparkles, 
  Smile, 
  PlusCircle, 
  X, 
  Trophy 
} from 'lucide-react';
import { StudyPlan } from '../types';

interface StudyPlanBuilderProps {
  onPlanGenerated: () => void;
}

export default function StudyPlanBuilder({ onPlanGenerated }: StudyPlanBuilderProps) {
  // Inner Sub-Tab switcher
  const [activeSubTab, setActiveSubTab] = useState<'ai' | 'calendar'>('ai');

  // AI Weekly Planner States
  const [examDate, setExamDate] = useState('2026-08-15');
  const [daysLeft, setDaysLeft] = useState(45);
  const [studyHours, setStudyHours] = useState(3);
  const [comfortLevels, setComfortLevels] = useState({
    clinical: 3,
    assessment: 3,
    abnormal: 3,
    counseling: 3,
  });

  const [isLoading, setIsLoading] = useState(false);
  const [plan, setPlan] = useState<StudyPlan | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleComfortChange = (subj: keyof typeof comfortLevels, value: number) => {
    setComfortLevels((prev) => ({
      ...prev,
      [subj]: value,
    }));
  };

  const handleGeneratePlan = async () => {
    setIsLoading(true);
    setErrorMessage(null);
    setPlan(null);

    try {
      const response = await fetch('/api/gemini/generate-plan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          examDate,
          daysLeft,
          comfortLevels,
          studyHoursPerDay: studyHours,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Server error occurred during plan generation.');
      }

      const data = await response.json();
      setPlan(data);
      onPlanGenerated(); // update global statistics safely
    } catch (err: any) {
      console.error(err);
      setErrorMessage(
        err.message?.includes('GEMINI_API_KEY')
          ? 'The Gemini AI Developer Key is not configured. Go to "Settings > Secrets" and add GEMINI_API_KEY to generate custom study roadmaps.'
          : err.message || 'Could not connect to the Study Plan server. Make sure your local endpoints are operating.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  // ==========================================
  // STUDY PLANNER CALENDAR & HABITS & MOODS STATES
  // ==========================================
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedCalendarDateStr, setSelectedCalendarDateStr] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });

  const email = localStorage.getItem('yuki_user_email') || 'niszelmariedizondelacruz@gmail.com';

  // Calendar Events State
  const [events, setEvents] = useState<Array<{ id: string; date: string; text: string }>>(() => {
    try {
      const emailLocal = localStorage.getItem('yuki_user_email') || 'niszelmariedizondelacruz@gmail.com';
      const stored = localStorage.getItem(`yuki_${emailLocal}_calendar_events`) || localStorage.getItem('yuki_calendar_events');
      return stored ? JSON.parse(stored) : [
        { id: 'ev-1', date: new Date().toISOString().split('T')[0], text: 'Simulate Mock abnormal psychology exam segment' }
      ];
    } catch {
      return [];
    }
  });

  // Habit Tracker State
  const [habits, setHabits] = useState<Array<{ id: string; name: string }>>(() => {
    try {
      const emailLocal = localStorage.getItem('yuki_user_email') || 'niszelmariedizondelacruz@gmail.com';
      const stored = localStorage.getItem(`yuki_${emailLocal}_calendar_habits`) || localStorage.getItem('yuki_calendar_habits');
      return stored ? JSON.parse(stored) : [
        { id: 'hab-1', name: 'Read 30 mins DSM-5-TR Disorders' },
        { id: 'hab-2', name: 'Practice 20 clinical vignettes' },
        { id: 'hab-3', name: 'Take GWA Pomodoro shield locks' }
      ];
    } catch {
      return [
        { id: 'hab-1', name: 'Read 30 mins DSM-5-TR Disorders' },
        { id: 'hab-2', name: 'Practice 20 clinical vignettes' },
        { id: 'hab-3', name: 'Take GWA Pomodoro shield locks' }
      ];
    }
  });

  // Habit Completions logging state by key: "YYYY-MM-DD-habitId" -> boolean
  const [habitLogs, setHabitLogs] = useState<Record<string, boolean>>(() => {
    try {
      const emailLocal = localStorage.getItem('yuki_user_email') || 'niszelmariedizondelacruz@gmail.com';
      const stored = localStorage.getItem(`yuki_${emailLocal}_calendar_habits_log`) || localStorage.getItem('yuki_calendar_habits_log');
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  });

  // Daily Mood Logs state: "YYYY-MM-DD" -> emoji
  const [moods, setMoods] = useState<Record<string, string>>(() => {
    try {
      const emailLocal = localStorage.getItem('yuki_user_email') || 'niszelmariedizondelacruz@gmail.com';
      const stored = localStorage.getItem(`yuki_${emailLocal}_calendar_moods`) || localStorage.getItem('yuki_calendar_moods');
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  });

  // Write variables back to local storage upon modification
  useEffect(() => {
    localStorage.setItem(`yuki_${email}_calendar_events`, JSON.stringify(events));
  }, [events, email]);

  useEffect(() => {
    localStorage.setItem(`yuki_${email}_calendar_habits`, JSON.stringify(habits));
  }, [habits, email]);

  useEffect(() => {
    localStorage.setItem(`yuki_${email}_calendar_habits_log`, JSON.stringify(habitLogs));
  }, [habitLogs, email]);

  useEffect(() => {
    localStorage.setItem(`yuki_${email}_calendar_moods`, JSON.stringify(moods));
  }, [moods, email]);

  // Calendar Arithmetic Helpers
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth + 1, 1));
  };

  // Event Scheduler Add/Delete Handlers
  const [newEventText, setNewEventText] = useState('');
  
  const handleAddCalendarEvent = () => {
    if (!newEventText.trim()) return;
    const newEvent = {
      id: `ev-${Date.now()}`,
      date: selectedCalendarDateStr,
      text: newEventText.trim()
    };
    setEvents(prev => [...prev, newEvent]);
    setNewEventText('');
  };

  const handleDeleteCalendarEvent = (id: string) => {
    setEvents(prev => prev.filter(ev => ev.id !== id));
  };

  // Habit Management Add/Edit/Delete Handlers
  const [newHabitText, setNewHabitText] = useState('');
  const [editingHabitId, setEditingHabitId] = useState<string | null>(null);
  const [editingHabitText, setEditingHabitText] = useState('');

  const handleAddHabit = () => {
    if (!newHabitText.trim()) return;
    const newHab = {
      id: `hab-${Date.now()}`,
      name: newHabitText.trim()
    };
    setHabits(prev => [...prev, newHab]);
    setNewHabitText('');
  };

  const handleStartEditHabit = (id: string, currentText: string) => {
    setEditingHabitId(id);
    setEditingHabitText(currentText);
  };

  const handleSaveEditHabit = () => {
    if (!editingHabitText.trim() || !editingHabitId) return;
    setHabits(prev => prev.map(h => h.id === editingHabitId ? { ...h, name: editingHabitText.trim() } : h));
    setEditingHabitId(null);
    setEditingHabitText('');
  };

  const handleDeleteHabit = (id: string) => {
    setHabits(prev => prev.filter(h => h.id !== id));
    // Clean up associated logs
    setHabitLogs(prev => {
      const copy = { ...prev };
      Object.keys(copy).forEach(key => {
        if (key.endsWith(`-${id}`)) {
          delete copy[key];
        }
      });
      return copy;
    });
  };

  const handleToggleHabit = (habitId: string) => {
    const key = `${selectedCalendarDateStr}-${habitId}`;
    setHabitLogs(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // Mood Logging Handlers
  const moodOptions = [
    { emoji: '😄', label: 'Focused' },
    { emoji: '🧘', label: 'Calm/Syllabus' },
    { emoji: '😴', label: 'Fatigued' },
    { emoji: '😟', label: 'Anxious' },
    { emoji: '🚀', label: 'Inspired' },
    { emoji: '❤️', label: 'Energetic' }
  ];

  const handleSetMood = (emoji: string) => {
    const key = selectedCalendarDateStr;
    setMoods(prev => ({
      ...prev,
      [key]: prev[key] === emoji ? '' : emoji // Toggle
    }));
  };

  // Calendar Day Arrays
  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDayIndex = getFirstDayOfMonth(currentYear, currentMonth);
  const blankDays = Array(firstDayIndex).fill(null);
  const monthDays = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const gridCells = [...blankDays, ...monthDays];

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Helper to format selected string into beautiful human reading date
  const formatHumanSelectedDate = (dateStr: string) => {
    try {
      const parts = dateStr.split('-');
      const d = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
      return d.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="space-y-6">
      {/* Upper banner with sub-tab switches */}
      <div className="bg-gradient-to-br from-[#FFF5F7] to-[#FFE3E8] p-6 rounded-3xl border-2 border-[#FFD1DC] flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative">
        <div className="absolute right-4 top-2 text-2xl select-none opacity-40">🗓️</div>
        <div className="space-y-1">
          <span className="text-[#FF4D6D] uppercase tracking-widest text-[9px] font-bold py-1 px-2.5 rounded-full bg-white/70 inline-block">
            Workspace Study Calendar
          </span>
          <h2 className="text-xl font-display font-semibold text-[#2C1E43] mt-2 flex items-center gap-2">
            Personalised Board Study Planner 📅🛡️
          </h2>
          <p className="text-xs text-pink-950/80 max-w-xl leading-relaxed">
            Formulate detailed server-side curriculum pathways, log upcoming board schedules, record mood analytics, and manage daily psychometric study routines.
          </p>
        </div>

        {/* Sub-Tab Switches */}
        <div className="flex gap-1.5 p-1 bg-white/85 rounded-2xl border border-pink-200/60 shadow-xs">
          <button
            onClick={() => setActiveSubTab('ai')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold font-display transition-all cursor-pointer flex items-center gap-1.5 border-0 ${
              activeSubTab === 'ai'
                ? 'bg-[#FF5D8F] text-white shadow-xs'
                : 'text-gray-600 hover:text-[#FF4D6D] hover:bg-pink-50'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" /> AI Week Strategist
          </button>
          <button
            onClick={() => setActiveSubTab('calendar')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold font-display transition-all cursor-pointer flex items-center gap-1.5 border-0 ${
              activeSubTab === 'calendar'
                ? 'bg-[#FF5D8F] text-white shadow-xs'
                : 'text-gray-600 hover:text-[#FF4D6D] hover:bg-pink-50'
            }`}
          >
            <CalendarIcon className="w-3.5 h-3.5" /> Monthly Calendar & Habits
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: AI WEEK STRATEGIST GENERATOR */}
      {activeSubTab === 'ai' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-fade-in">
          {/* Input Parameters Column */}
          <div className="lg:col-span-5 bg-white p-5 rounded-3xl border-2 border-[#FFD1DC] shadow-sm space-y-5">
            <h3 className="font-display font-semibold text-xs text-[#2C1E43] pb-2 border-b-2 border-dashed border-[#FFE3E8] flex items-center gap-1">
              <span>🐾</span> Plan Configurations
            </h3>

            {/* Target input elements */}
            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-bold text-pink-700/80 block">Target Exam Date</label>
                  <input
                    type="date"
                    value={examDate}
                    onChange={(e) => setExamDate(e.target.value)}
                    className="w-full bg-white border-2 border-[#FFD1DC] rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-[#FF5D8F] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-pink-700/80 block">Days Left to Review</label>
                  <input
                    type="number"
                    min="7"
                    max="365"
                    value={daysLeft}
                    onChange={(e) => setDaysLeft(parseInt(e.target.value) || 30)}
                    className="w-full bg-white border-2 border-[#FFD1DC] rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-[#FF5D8F] focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-pink-700/80 block">Intended Study Hours per Day</label>
                <select
                  value={studyHours}
                  onChange={(e) => setStudyHours(parseInt(e.target.value) || 2)}
                  className="w-full bg-white border-2 border-[#FFD1DC] rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-[#FF5D8F] focus:outline-none cursor-pointer"
                >
                  <option value={1}>1 hour (Light Review)</option>
                  <option value={3}>3 hours (Recommended Standard)</option>
                  <option value={5}>5 hours (High Intensity Prep)</option>
                  <option value={8}>8 hours (Simulated Board Camp)</option>
                </select>
              </div>

              {/* Confidence metric sliders */}
              <div className="space-y-4 pt-2">
                <span className="font-bold text-[#2C1E43] block border-t-2 border-dashed border-[#FFE3E8] pt-3">Subject Competency Levels</span>
                <p className="text-[10px] text-pink-600/80 italic">Rate your comfort from 1 (Needs Critical Review) to 5 (Mastered).</p>

                <div className="space-y-3">
                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-[10px] font-bold">
                      <span className="text-gray-700 font-sans">Advanced Abnormal Psychology</span>
                      <span className="text-[#FF4D6D]">{comfortLevels.abnormal}/5</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="5"
                      step="1"
                      value={comfortLevels.abnormal}
                      onChange={(e) => handleComfortChange('abnormal', parseInt(e.target.value))}
                      className="w-full accent-[#FF4D6D] bg-pink-100 rounded-lg cursor-pointer h-1.5"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-[10px] font-bold">
                      <span className="text-gray-700 font-sans">Advanced Psychological Assessment</span>
                      <span className="text-[#467D9C]">{comfortLevels.assessment}/5</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="5"
                      step="1"
                      value={comfortLevels.assessment}
                      onChange={(e) => handleComfortChange('assessment', parseInt(e.target.value))}
                      className="w-full accent-[#467D9C] bg-pink-100 rounded-lg cursor-pointer h-1.5"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-[10px] font-bold">
                      <span className="text-gray-700 font-sans">Counseling & Psychotherapy</span>
                      <span className="text-[#6D5D90]">{comfortLevels.counseling}/5</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="5"
                      step="1"
                      value={comfortLevels.counseling}
                      onChange={(e) => handleComfortChange('counseling', parseInt(e.target.value))}
                      className="w-full accent-[#6D5D90] bg-pink-100 rounded-lg cursor-pointer h-1.5"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-[10px] font-bold">
                      <span className="text-gray-700 font-sans">Advanced Theories of Personality</span>
                      <span className="text-[#52876D]">{comfortLevels.clinical}/5</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="5"
                      step="1"
                      value={comfortLevels.clinical}
                      onChange={(e) => handleComfortChange('clinical', parseInt(e.target.value))}
                      className="w-full accent-[#52876D] bg-pink-100 rounded-lg cursor-pointer h-1.5"
                    />
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={handleGeneratePlan}
              disabled={isLoading}
              className="w-full mt-4 bg-[#FF5D8F] hover:bg-[#FF4D6D] border-b-4 border-[#D94C72] active:border-b-0 text-white py-3 rounded-2xl font-display font-semibold text-xs transition-all flex items-center justify-center gap-1.5 shadow-sm disabled:opacity-50 outline-none cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Cpu className="w-4 h-4 animate-spin" /> Tailoring Master Syllabus...
                </>
              ) : (
                <>
                  <Cpu className="w-4 h-4" /> Synthesize AI Study Plan ✨
                </>
              )}
            </button>
          </div>

          {/* Output Schedule Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Missing Secrets Indicator */}
            {errorMessage && (
              <div className="bg-[#FFF0F2] border-2 border-[#FFD1DC] p-5 rounded-2xl text-xs text-pink-900 flex gap-3.5 items-start">
                <AlertCircle className="w-5 h-5 text-[#FF5D8F] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block text-[#FF4D6D] mb-1">Authorization Action Required</span>
                  <p className="leading-relaxed font-semibold">{errorMessage}</p>
                </div>
              </div>
            )}

            {/* Renders plan results beautifully in a chronological calendar stack */}
            {plan ? (
              <div className="space-y-6 animate-fade-in text-sm text-[#2C1E43]">
                <div className="bg-white p-5 rounded-2xl border-2 border-[#C1E3D6] shadow-sm space-y-3">
                  <span className="text-[10px] uppercase font-bold font-mono text-[#52876D] tracking-wider block">
                    AI Synthesis Accomplished 🎉
                  </span>
                  <h4 className="font-display font-semibold text-base text-[#2C1E43]">Your Specialized Weekly Target Roadmap</h4>
                  <p className="text-xs text-gray-500">
                    Focus heavily on weaker zones while aligning your literature referencing timeline.
                  </p>
                </div>

                {/* Day count timeline listing */}
                <div className="relative border-l-2 border-[#FFD1DC] pl-6 ml-4 space-y-6">
                  {plan.timeline.map((item, idx) => (
                    <div key={idx} className="relative">
                      {/* Circle timeline dot */}
                      <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-[#FF5D8F] border-4 border-white shadow-xs flex items-center justify-center" />

                      <div className="bg-gradient-to-br from-white to-[#FFF5F7] p-5 rounded-2xl border-2 border-[#FFD1DC] shadow-xs space-y-3">
                        <div className="flex justify-between items-start gap-4">
                          <span className="font-display font-semibold text-xs text-[#FF4D6D]">Week {item.week} Focus Area</span>
                          <span className="text-[10px] font-display font-bold uppercase tracking-wider text-[#FF5D8F] bg-[#FFEBF0] border border-[#FFD1DC]/40 rounded-full px-2.5 py-0.5">
                            {item.focusArea}
                          </span>
                        </div>

                        {/* Content Topics */}
                        <div className="space-y-1.5 pt-1 border-t-2 border-dashed border-[#FFE3E8]">
                          <span className="text-[9px] text-[#FF5D8F] font-bold uppercase block tracking-wider col-span-2">Sub-topics & Key Syllabus Points</span>
                          <ul className="space-y-1 text-xs text-gray-700">
                            {item.topics.map((topic, i) => (
                              <li key={i} className="flex gap-2 items-center">
                                <span className="w-1.5 h-1.5 rounded-full bg-pink-400 shrink-0" />
                                <span className="font-sans font-medium">{topic}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Reading notes */}
                        <div className="space-y-1 bg-[#EEF7F2] p-2.5 rounded-xl border border-emerald-100 text-[11px]">
                          <span className="font-bold text-[#52876D] block">Recommended Reading & Literature Sources</span>
                          <p className="text-gray-700 italic font-sans font-medium">
                            {item.recommendedReadings.join(', ') || 'PRBOP Approved Syllabus references'}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Stress Management Tips */}
                {plan.tips && plan.tips.length > 0 && (
                  <div className="bg-[#FFF9EE] p-5 rounded-2xl border-2 border-[#FCDCB4] space-y-3 font-sans text-xs">
                    <h5 className="font-display font-semibold text-xs text-amber-950 flex items-center gap-1.5">
                      <CheckCircle className="w-4 h-4 text-[#FF5D8F]" />
                      <span>Board Exam Tactical Tips 🌟</span>
                    </h5>
                    <ul className="space-y-1.5 text-amber-900 pl-4.5 list-disc leading-relaxed font-sans font-medium">
                      {plan.tips.map((tip, idx) => (
                        <li key={idx}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              // Idle placeholder
              <div className="bg-gradient-to-br from-white to-[#FFF5F7] p-12 rounded-3xl border-2 border-dashed border-[#FFD1DC] text-center text-sm">
                <CalendarIcon className="w-10 h-10 text-pink-300 mx-auto mb-4 stroke-1" />
                <h4 className="font-display font-semibold text-sm text-[#2C1E43]">Configure Your Profile</h4>
                <p className="text-xs text-pink-900/60 mt-2 max-w-sm mx-auto leading-relaxed">
                  Fill out the checklist to output a multi-week clinical review plan aligned to your current learning speed.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: FULL-FEATURED MONTHLY CALENDAR, HABIT TRACKER, & MOOD LOGGER */}
      {activeSubTab === 'calendar' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-fade-in">
          
          {/* LEFT COLUMN: THE MONTHLY CALENDAR GRID BOX (col-span-7) */}
          <div className="lg:col-span-7 bg-white p-5 rounded-3xl border-2 border-[#FFD1DC] shadow-sm space-y-4">
            
            {/* Header: Month title, Next/Prev buttons */}
            <div className="flex justify-between items-center pb-2 border-b-2 border-dashed border-pink-100">
              <div className="flex items-center gap-2">
                <span className="p-2 bg-pink-50 rounded-xl text-pink-700">
                  <CalendarIcon className="w-4 h-4" />
                </span>
                <h3 className="font-display font-bold text-sm text-[#2C1E43]">
                  {monthNames[currentMonth]} {currentYear}
                </h3>
              </div>
              
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={handlePrevMonth}
                  className="p-1.5 bg-gray-50 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-100 cursor-pointer"
                  title="Previous Month"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const today = new Date();
                    setCurrentDate(new Date(today.getFullYear(), today.getMonth(), 1));
                    setSelectedCalendarDateStr(today.toISOString().split('T')[0]);
                  }}
                  className="px-2 py-1 text-[10px] font-bold font-display bg-pink-50 text-pink-700 rounded-lg hover:bg-pink-100 cursor-pointer"
                >
                  Today
                </button>
                <button
                  type="button"
                  onClick={handleNextMonth}
                  className="p-1.5 bg-gray-50 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-100 cursor-pointer"
                  title="Next Month"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Calendar Days Title */}
            <div className="grid grid-cols-7 gap-1.5 text-center text-[10px] font-bold font-display text-pink-700/85">
              <span>SUN</span>
              <span>MON</span>
              <span>TUE</span>
              <span>WED</span>
              <span>THU</span>
              <span>FRI</span>
              <span>SAT</span>
            </div>

            {/* Calendar Cells Grid */}
            <div className="grid grid-cols-7 gap-1.5">
              {gridCells.map((dayNum, idx) => {
                if (dayNum === null) {
                  return (
                    <div key={`blank-${idx}`} className="aspect-square bg-slate-50/40 rounded-2xl border border-dashed border-slate-100" />
                  );
                }

                // Date Key Builder
                const dateKey = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
                const isSelected = selectedCalendarDateStr === dateKey;
                const isToday = new Date().toISOString().split('T')[0] === dateKey;

                const dayEvents = events.filter(ev => ev.date === dateKey);
                const dayMood = moods[dateKey];
                
                // Habits achievement logic
                const achievedCount = habits.filter(h => habitLogs[`${dateKey}-${h.id}`]).length;
                const totalHabitsCount = habits.length;

                return (
                  <button
                    key={`cell-${dayNum}`}
                    type="button"
                    onClick={() => setSelectedCalendarDateStr(dateKey)}
                    className={`aspect-square p-2 rounded-2xl border-2 flex flex-col justify-between items-start text-left cursor-pointer transition-all outline-none relative overflow-hidden focus:ring-1 focus:ring-pink-300 ${
                      isSelected
                        ? 'bg-pink-50/50 border-[#FF5D8F] shadow-xs'
                        : isToday
                        ? 'bg-amber-50/70 border-amber-300'
                        : 'bg-white border-pink-100/35 hover:bg-slate-50/85'
                    }`}
                  >
                    <div className="flex justify-between items-center w-full">
                      <span className={`text-[10px] font-bold ${
                        isSelected ? 'text-[#FF4D6D]' : isToday ? 'text-amber-800' : 'text-gray-800'
                      }`}>
                        {dayNum}
                      </span>
                      {dayMood && (
                        <span className="text-[10.5px] leading-none select-none" title={`Mood: ${dayMood}`}>
                          {dayMood}
                        </span>
                      )}
                    </div>

                    <div className="w-full space-y-1">
                      {/* Events Indicator Dots */}
                      {dayEvents.length > 0 && (
                        <div className="flex gap-0.5 flex-wrap">
                          {dayEvents.slice(0, 3).map((_, eIdx) => (
                            <span key={eIdx} className="w-1.5 h-1.5 rounded-full bg-pink-500 shrink-0 block" />
                          ))}
                          {dayEvents.length > 3 && (
                            <span className="text-[7px] font-black text-pink-700 leading-none shrink-0">+</span>
                          )}
                        </div>
                      )}

                      {/* Habits Progress Bar Indicator */}
                      {totalHabitsCount > 0 && achievedCount > 0 && (
                        <div className="w-full bg-slate-100 rounded-full h-1 overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all ${
                              achievedCount === totalHabitsCount ? 'bg-emerald-500' : 'bg-pink-400'
                            }`}
                            style={{ width: `${(achievedCount / totalHabitsCount) * 100}%` }}
                          />
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Quick Metrics legend */}
            <div className="pt-2 border-t border-slate-100 flex justify-between items-center text-[10px] text-gray-500 font-sans font-medium">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-pink-500 inline-block" />
                <span>Events</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-1 bg-pink-400 rounded-full inline-block" />
                <span>Habits progress</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-1 bg-emerald-500 rounded-full inline-block" />
                <span>Daily habits mastered</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span>🧘 Emojis</span>
                <span>Mood state</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: INTERACTIVE DAY DETAILS & EVENT SCHEDULER & HABIT MANAGER (col-span-12 lg:col-span-5) */}
          <div className="lg:col-span-5 space-y-5">
            
            {/* INSPECTOR ZONE CARD: Selected day details */}
            <div className="bg-white p-5 rounded-3xl border-2 border-[#FFD1DC] shadow-sm space-y-4">
              <div className="pb-3 border-b-2 border-dashed border-[#FFE3E8]">
                <span className="text-[9px] uppercase tracking-wider font-extrabold text-[#FF4D6D] font-display block">Syllabus Day Inspector</span>
                <h4 className="font-display font-semibold text-xs text-[#2C1E43] mt-1">
                  {formatHumanSelectedDate(selectedCalendarDateStr)}
                </h4>
              </div>

              {/* SECTION: mood tracker */}
              <div className="space-y-2 font-sans">
                <label className="text-[10px] font-extrabold text-[#2C1E43] uppercase tracking-wider block">How is your study mood today?</label>
                <div className="flex flex-wrap gap-2">
                  {moodOptions.map(opt => {
                    const activeMood = moods[selectedCalendarDateStr];
                    const isSelected = activeMood === opt.emoji;
                    return (
                      <button
                        key={opt.emoji}
                        type="button"
                        onClick={() => handleSetMood(opt.emoji)}
                        className={`p-2.5 rounded-xl border text-center font-display transition-all cursor-pointer flex flex-col items-center justify-center shrink-0 min-w-[50px] ${
                          isSelected
                            ? 'bg-pink-100 border-pink-400 text-[#FF4D6D] transform scale-105'
                            : 'bg-white border-slate-100 text-gray-500 hover:bg-slate-50'
                        }`}
                        title={opt.label}
                      >
                        <span className="text-sm select-none">{opt.emoji}</span>
                        <span className="text-[8px] font-bold mt-1 text-gray-500 leading-none">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* SECTION: event scheduler list */}
              <div className="space-y-3 font-sans border-t border-pink-100 pt-3">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-extrabold text-[#2C1E43] uppercase tracking-wider block">Schedules & Events</label>
                  <span className="text-[9.5px] px-2 py-0.5 bg-[#FFF0F2] text-[#FF5D8F] rounded-full border border-pink-100 font-bold">
                    {events.filter(ev => ev.date === selectedCalendarDateStr).length} Scheduled
                  </span>
                </div>

                {/* Day events render */}
                <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                  {events.filter(ev => ev.date === selectedCalendarDateStr).length === 0 ? (
                    <p className="text-[10.5px] text-gray-400 italic">No notes or schedules written is this date.</p>
                  ) : (
                    events.filter(ev => ev.date === selectedCalendarDateStr).map(ev => (
                      <div key={ev.id} className="p-2.5 rounded-xl bg-slate-50/70 border border-slate-100 flex items-center justify-between gap-3 text-xs">
                        <span className="font-sans text-[11px] text-gray-700 leading-relaxed font-semibold">
                          📌 {ev.text}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeleteCalendarEvent(ev.id)}
                          className="text-gray-400 hover:text-red-500 p-1 rounded hover:bg-red-50 cursor-pointer border-0 shrink-0"
                          title="Delete Event"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))
                  )}
                </div>

                {/* Event Form input */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Scheduler note (e.g. board review session...)"
                    value={newEventText}
                    onChange={(e) => setNewEventText(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') handleAddCalendarEvent();
                    }}
                    className="flex-1 bg-slate-50/60 border border-pink-200/50 rounded-xl px-3 py-1.5 text-xs text-gray-800 focus:outline-[#FF5D8F] focus:bg-white"
                  />
                  <button
                    type="button"
                    onClick={handleAddCalendarEvent}
                    className="bg-pink-100 hover:bg-[#FF5D8F] hover:text-white text-pink-700 p-2 rounded-xl transition-all border-0 cursor-pointer shrink-0"
                    title="Schedule now"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* SECTION: habits checkbox log checklist */}
              <div className="space-y-3 font-sans border-t border-pink-100 pt-3">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-extrabold text-[#2C1E43] uppercase tracking-wider block">Daily Check-up Habits Checklist</label>
                  <span className="text-[9.5px] px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-100 font-bold">
                    {habits.filter(h => habitLogs[`${selectedCalendarDateStr}-${h.id}`]).length} / {habits.length} Done
                  </span>
                </div>

                {/* Habit check loop */}
                {habits.length === 0 ? (
                  <p className="text-[10.5px] text-gray-400 italic">No checklist habits defined. Create custom habits below.</p>
                ) : (
                  <div className="space-y-1.5">
                    {habits.map(h => {
                      const completedKey = `${selectedCalendarDateStr}-${h.id}`;
                      const isCompleted = !!habitLogs[completedKey];
                      return (
                        <button
                          key={h.id}
                          type="button"
                          onClick={() => handleToggleHabit(h.id)}
                          className={`w-full text-left p-3 rounded-xl border flex items-center gap-3 transition-all cursor-pointer ${
                            isCompleted
                              ? 'bg-[#EEF7F2] border-emerald-300 text-emerald-950 font-semibold'
                              : 'bg-white border-slate-100 hover:bg-slate-50 text-gray-700'
                          }`}
                        >
                          <span className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 text-[10px] text-white ${
                            isCompleted ? 'bg-emerald-500 border-emerald-500' : 'bg-white border-slate-300'
                          }`}>
                            {isCompleted && '✓'}
                          </span>
                          <span className="text-[11px] leading-tight font-sans">
                            {h.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* SEPARATE EDIT OR DEFINE HABITS CARD: Full CRUD of study habits */}
            <div className="bg-white p-5 rounded-3xl border-2 border-[#FFD1DC] shadow-sm space-y-4">
              <div className="pb-2 border-b border-pink-100 font-display flex justify-between items-center">
                <div className="flex items-center gap-1">
                  <span className="text-xs">⚙️</span>
                  <h4 className="font-semibold text-xs text-[#2C1E43]">
                    Configure Routine Habits Matrix
                  </h4>
                </div>
                <span className="text-[9px] uppercase tracking-wider font-extrabold text-gray-500">CRUD Editor</span>
              </div>

              {/* Add habit field */}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Define new standard checklist habit..."
                  value={newHabitText}
                  onChange={(e) => setNewHabitText(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') handleAddHabit();
                  }}
                  className="flex-1 bg-slate-50/60 border border-slate-200 rounded-xl px-3 py-1.5 text-xs text-gray-850 focus:outline-[#FF5D8F] focus:bg-white"
                />
                <button
                  type="button"
                  onClick={handleAddHabit}
                  className="bg-slate-100 hover:bg-slate-200 text-gray-700 font-bold px-3 py-1.5 rounded-xl text-xs transition-all border-0 cursor-pointer shrink-0"
                >
                  Create
                </button>
              </div>

              {/* Edit Habit Inline Form (if editing) */}
              {editingHabitId && (
                <div className="p-3 bg-pink-50/50 rounded-xl border border-pink-200 text-xs space-y-2 font-sans">
                  <span className="font-extrabold text-pink-700 text-[10px] uppercase block">Editing checklist item</span>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      value={editingHabitText}
                      onChange={(e) => setEditingHabitText(e.target.value)}
                      className="flex-1 bg-white border border-pink-300 rounded-lg px-2.5 py-1 text-xs"
                    />
                    <button
                      type="button"
                      onClick={handleSaveEditHabit}
                      className="bg-pink-700 hover:bg-pink-850 text-white p-1 rounded-lg shrink-0 cursor-pointer border-0 font-bold px-2"
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingHabitId(null)}
                      className="bg-gray-200 text-gray-700 p-1 rounded-lg shrink-0 cursor-pointer border-0 font-bold px-2"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {/* Routine list list items */}
              <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                {habits.map(h => (
                  <div key={h.id} className="p-2.5 rounded-xl bg-slate-50/50 border border-slate-100 flex items-center justify-between gap-3 text-xs">
                    <span className="font-sans text-[11px] text-gray-700 leading-relaxed font-semibold">
                      • {h.name}
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleStartEditHabit(h.id, h.name)}
                        className="text-gray-400 hover:text-[#FF5D8F] p-1 rounded hover:bg-pink-50 cursor-pointer border-0"
                        title="Edit Habit"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteHabit(h.id)}
                        className="text-gray-400 hover:text-red-500 p-1 rounded hover:bg-red-50 cursor-pointer border-0"
                        title="Delete Habit"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
