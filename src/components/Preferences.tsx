import React, { useState } from 'react';
import { Settings, Save, ShieldCheck, User, Sparkles, BookOpen, LogOut } from 'lucide-react';

interface PreferencesProps {
  onSave?: (email: string, companion: string) => void;
  onLogout?: () => void;
}

export default function Preferences({ onSave, onLogout }: PreferencesProps) {
  const [userEmail, setUserEmail] = useState(() => {
    return localStorage.getItem('yuki_user_email') || 'niszelmariedizondelacruz@gmail.com';
  });

  const [companionName, setCompanionName] = useState(() => {
    return localStorage.getItem('yuki_companion_name') || 'Yuki 🐾';
  });

  const [studyGoal, setStudyGoal] = useState(() => {
    return localStorage.getItem('yuki_study_goal') || '4';
  });

  const [saveStatus, setSaveStatus] = useState('');

  const handleSavePreferences = (e: React.FormEvent) => {
    e.preventDefault();

    const email = userEmail.trim();
    const companion = companionName.trim();

    localStorage.setItem('yuki_user_email', email);
    localStorage.setItem('yuki_companion_name', companion);
    localStorage.setItem('yuki_study_goal', studyGoal);

    if (onSave) {
      onSave(email, companion);
    }

    setSaveStatus('Review coordinates synchronized successfully! ✨🐾');
    setTimeout(() => setSaveStatus(''), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Intro Header */}
      <div className="bg-gradient-to-br from-[#FFF5F7] to-[#FFE3E8] p-6 rounded-3xl border-2 border-[#FFD1DC] flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative">
        <div className="absolute right-4 top-2 text-2xl select-none opacity-40">⚙️🛠️</div>
        <div>
          <span className="text-[#FF4D6D] uppercase tracking-widest text-[9px] font-bold py-1 px-2.5 rounded-full bg-white/70 inline-block">
            Review Setup
          </span>
          <h2 className="text-xl font-display font-semibold text-[#2C1E43] mt-2 flex items-center gap-2">
            User Preferences & Companion Coordinates 🦉⚙️
          </h2>
          <p className="text-xs text-pink-950/80 mt-1 max-w-xl leading-relaxed">
            Customize your active email coordinates (crucial for Curriculum Admin triggers), preferred study companion name, and daily hours allocations.
          </p>
        </div>
      </div>

      <div className="max-w-2xl bg-white p-5 md:p-6 rounded-3xl border-2 border-[#FFD1DC] shadow-xs space-y-5">
        <div className="flex justify-between items-center pb-2 border-b-2 border-dashed border-[#FFE3E8]">
          <span className="text-xs font-display font-semibold text-[#2C1E43] flex items-center gap-1.5">
            <Settings className="w-4 h-4 text-pink-500" />
            <span>Telemetry Variables</span>
          </span>
          <span className="text-[10px] text-gray-400 font-bold">Autosaved to Local Storage</span>
        </div>

        <form onSubmit={handleSavePreferences} className="space-y-4">
          {/* User Email Field (Critical for Curriculum Admin) */}
          <div className="space-y-1">
            <label className="text-[10px] text-pink-700 font-bold uppercase tracking-wider block">
              Active Student Email
            </label>
            <input
              type="email"
              required
              value={userEmail}
              onChange={(e) => setUserEmail(e.target.value)}
              placeholder="e.g. yourname@gmail.com"
              className="w-full bg-white border-2 border-[#FFD1DC] rounded-xl px-4 py-2.5 text-xs text-gray-800 focus:outline-[#FF5D8F]"
            />
            <p className="text-[9.5px] text-gray-400 leading-normal font-sans">
              To test the locked **Curriculum Admin** panel, change this email configuration to **studyfilesbyz@gmail.com**!
            </p>
          </div>

          {/* Study Companion Name */}
          <div className="space-y-1">
            <label className="text-[10px] text-pink-700 font-bold uppercase tracking-wider block">
              Review Companion Name
            </label>
            <input
              type="text"
              required
              value={companionName}
              onChange={(e) => setCompanionName(e.target.value)}
              placeholder="e.g. Yuki 🐾"
              className="w-full bg-white border-2 border-[#FFD1DC] rounded-xl px-4 py-2.5 text-xs text-gray-800 focus:outline-[#FF5D8F]"
            />
            <p className="text-[9.5px] text-gray-400 leading-normal font-sans">
              Choose a comforting name for your cute companion widget in the sidebar navigation card.
            </p>
          </div>

          {/* Daily study hours allocated */}
          <div className="space-y-1">
            <label className="text-[10px] text-pink-700 font-bold uppercase tracking-wider block">
              Daily Study Targets (Hours)
            </label>
            <select
              value={studyGoal}
              onChange={(e) => setStudyGoal(e.target.value)}
              className="w-full bg-white border-2 border-[#FFD1DC] rounded-xl px-3 py-2.5 text-xs text-gray-800"
            >
              <option value="2">2 Hours / Day (Normal Practice)</option>
              <option value="4">4 Hours / Day (Professional Prep)</option>
              <option value="6">6 Hours / Day (Intense Board Training)</option>
              <option value="8">8 Hours / Day (Summa Mode Overload)</option>
            </select>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <button
                type="submit"
                className="bg-[#FF5D8F] hover:bg-[#FF4D6D] border-b-4 border-[#D94C72] active:border-b-0 text-white font-display font-semibold text-xs px-6 py-2.5 rounded-2xl flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <Save className="w-4 h-4" /> Save Board Preferences
              </button>
              {saveStatus && (
                <span className="text-xs text-emerald-600 font-bold bg-emerald-50 border border-emerald-100 rounded-xl px-3 py-1.5 animate-pulse">
                  {saveStatus}
                </span>
              )}
            </div>

            {onLogout && (
              <button
                type="button"
                onClick={onLogout}
                className="bg-gray-100 hover:bg-rose-50 text-gray-600 hover:text-rose-600 border border-gray-200 hover:border-rose-200 font-display font-semibold text-xs px-5 py-2.5 rounded-2xl flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <LogOut className="w-4 h-4" /> Logout from Session
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
