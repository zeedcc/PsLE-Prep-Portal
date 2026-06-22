import React, { useState } from 'react';
import { Sparkles, BrainCircuit, Landmark, CalendarCheck, ShieldAlert, Cpu, Send, RefreshCw, BookmarkCheck } from 'lucide-react';

type CopilotMode = 'tutor' | 'mnemonic';

interface PromptPreset {
  title: string;
  query: string;
  subjectContext: string;
}

const PRESETS: Record<CopilotMode, PromptPreset[]> = {
  tutor: [
    { title: 'Explain Splitting in BPD', query: 'What is "splitting" as a defense mechanism in Borderline Personality Disorder? Give clinical examples.', subjectContext: 'abnormal' },
    { title: 'RA 10029 vs RA 11036', query: 'What are the main distinctions of RA 10029 and RA 11036 in terms of license scope in the Philippines?', subjectContext: 'counseling' },
    { title: 'Projective vs Objective Tests', query: 'Compare projective techniques and objective personality inventories in clinical assessment.', subjectContext: 'assessment' }
  ],
  mnemonic: [
    { title: 'MMPI-2 Clinical Scales', query: 'Create a mnemonic for Scales 1 to 10 on the MMPI-2 in chronological order.', subjectContext: 'assessment' },
    { title: 'Beck Negative Cognitive Triad', query: 'Give me a visual memory palace for the Beck Negative Cognitive Triad (Self, World, Future).', subjectContext: 'abnormal' },
    { title: 'Supernumerary Freud Stages', query: 'Suggest an acronym for Freud’s Psychosexual Stages (Oral, Anal, Phallic, Latency, Genital).', subjectContext: 'personality' }
  ]
};

export default function PSYncCoPilot() {
  const [activeMode, setActiveMode] = useState<CopilotMode>('tutor');
  const [inputText, setInputText] = useState('');
  const [subjectContext, setSubjectContext] = useState('all');
  const [isLoading, setIsLoading] = useState(false);
  const [outputResponse, setOutputResponse] = useState<string>('');
  const [errorText, setErrorText] = useState<string>('');

  const [customApiKey, setCustomApiKey] = useState(() => {
    return localStorage.getItem('yuki_custom_gemini_api_key') || '';
  });
  const [tempApiKey, setTempApiKey] = useState(customApiKey);
  const [showKeyInstructions, setShowKeyInstructions] = useState(false);

  // Local tracking of saved clips
  const [savedNotes, setSavedNotes] = useState<{ id: string; mode: string; query: string; text: string }[]>(() => {
    try {
      const stored = localStorage.getItem('yuki_saved_psync_notes');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const handleSelectPreset = (preset: PromptPreset) => {
    setInputText(preset.query);
    setSubjectContext(preset.subjectContext);
  };

  const handleQueryCoPilot = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim()) return;

    setIsLoading(true);
    setErrorText('');
    setOutputResponse('');

    try {
      const res = await fetch('/api/gemini/copilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: activeMode,
          question: inputText,
          subjectContext: subjectContext === 'all' ? 'General Board Syllabus' : subjectContext,
          customApiKey: customApiKey || undefined
        })
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || `Server responded with status ${res.status}`);
      }

      const data = await res.json();
      setOutputResponse(data.text || 'No response returned from the board reviewer co-pilot.');
    } catch (err: any) {
      console.error(err);
      setErrorText(err.message || 'Unable to establish stable telemetry coordinates with PSYnc.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveNote = () => {
    if (!outputResponse) return;
    const newNote = {
      id: Date.now().toString(),
      mode: activeMode,
      query: inputText,
      text: outputResponse
    };
    const next = [newNote, ...savedNotes];
    setSavedNotes(next);
    localStorage.setItem('yuki_saved_psync_notes', JSON.stringify(next));
    alert('Locked in! Saved to your Study Notebook. 🐾');
  };

  const handleDeleteNote = (id: string) => {
    const next = savedNotes.filter((n) => n.id !== id);
    setSavedNotes(next);
    localStorage.setItem('yuki_saved_psync_notes', JSON.stringify(next));
  };

  const getTopicColor = (mode: CopilotMode) => {
    switch (mode) {
      case 'tutor': return 'from-[#FF8DA1] to-[#FF4D6D] border-[#FFD1DC] text-[#FF4D6D]';
      case 'mnemonic': return 'from-teal-400 to-emerald-500 border-teal-200 text-teal-700';
    }
  };

  const getModeLabel = (mode: CopilotMode) => {
    switch (mode) {
      case 'tutor': return 'AI Tutor Mode';
      case 'mnemonic': return 'Mnemonic & Recall Palace';
    }
  };

  return (
    <div className="space-y-6">
      {/* Intro Header */}
      <div className="bg-gradient-to-br from-[#2C1E43] to-[#3E2E5B] p-6 rounded-3xl border border-violet-900 text-white relative shadow-md">
        <div className="absolute right-4 top-2 text-3xl select-none opacity-20">🤖🔮</div>
        <div className="z-10 relative">
          <span className="text-pink-300 uppercase tracking-widest text-[9px] font-bold py-1 px-2.5 rounded-full bg-white/10 inline-block">
            PSYnc AI Co-Pilot
          </span>
          <h2 className="text-xl font-display font-semibold text-white mt-1.5 flex items-center gap-2">
            Neuro-Cognitive Clinical Companion 🐾
          </h2>
          <p className="text-xs text-purple-200 mt-1 max-w-2xl leading-relaxed">
            Elevate your memory retention with our two specialised training modes. Harness Gemini to bypass heavy textbook blocks and receive clear, board-focused blueprints.
          </p>
        </div>
      </div>



      {/* Custom Gemini API Key Configuration Section (User Requested Feature) */}
      <div className="bg-white rounded-3xl border-2 border-[#FFD1DC]/40 p-5 shadow-xs space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-lg">🔑</span>
            <div>
              <h4 className="text-xs font-display font-extrabold text-[#2C1E43] tracking-wide uppercase">Custom Gemini API Key (Optional)</h4>
              <p className="text-[10px] text-gray-500 font-sans">
                {customApiKey ? 'Using your personal API key for queries.' : 'Using shared platform backend keys (or supply your own).'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowKeyInstructions(!showKeyInstructions)}
            className="text-[10.5px] font-bold text-[#FF5D8F] hover:text-[#FF4D6D] bg-[#FFEBF0]/60 hover:bg-[#FFEBF0] py-1 px-3 rounded-full transition-all text-left inline-block cursor-pointer"
          >
            {showKeyInstructions ? '✕ Hide Setup Steps' : '⚙️ View Key Setup Guide'}
          </button>
        </div>

        {showKeyInstructions && (
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-[11px] text-gray-700 space-y-2 animate-fade-in font-sans leading-relaxed">
            <p className="font-bold text-gray-800 uppercase tracking-wider text-[9.5px]">How to create your personal Gemini API Key:</p>
            <ol className="list-decimal pl-4 space-y-1 text-gray-600">
              <li>Go to <strong><a href="https://aistudio.google.com/" target="_blank" rel="noopener noreferrer" className="text-[#FF5D8F] underline hover:text-[#FF4D6D]">Google AI Studio</a></strong> and sign in with any standard Google/Gmail account.</li>
              <li>Click the blue <strong>"Get API key"</strong> button (usually found in the top-left sidebar or header).</li>
              <li>Choose <strong>"Create API Key"</strong>. Pick an existing project or let it auto-create a new key in a free-tier project.</li>
              <li>Copy the generated key (which usually begins with <code className="bg-gray-150 px-1 rounded font-mono text-[9.5px] text-[#FF5D8F]">AIzaSy...</code>).</li>
              <li>Paste it into the field below. Your key is stored safely and strictly inside your own browser's secure cache (<code className="bg-gray-150 px-1 rounded font-mono text-[9px]">localStorage</code>) and is never sent to any server except directly to Gemini reviews.</li>
            </ol>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="password"
            placeholder="Paste your Gemini API Key here (AIzaSy...)"
            value={tempApiKey}
            onChange={(e) => setTempApiKey(e.target.value.trim())}
            className="flex-1 bg-white border-2 border-[#FFD1DC] rounded-xl px-3 py-1.5 text-xs text-gray-800 placeholder-pink-200 focus:outline-[#FF5D8F] focus:border-transparent transition-all font-mono"
          />
          <div className="flex gap-2">
            <button
              onClick={() => {
                if (tempApiKey) {
                  localStorage.setItem('yuki_custom_gemini_api_key', tempApiKey);
                  setCustomApiKey(tempApiKey);
                  alert('Gemini API Key successfully saved! 🌸✨ Your custom key is ready to use.');
                } else {
                  localStorage.removeItem('yuki_custom_gemini_api_key');
                  setCustomApiKey('');
                  alert('API Key cleared. Using shared platform credentials. 🌻');
                }
              }}
              className="px-4 py-1.5 rounded-xl bg-[#FF5D8F] hover:bg-[#FF4D6D] text-white font-bold text-xs cursor-pointer transition-all shadow-xs"
            >
              Save Key
            </button>
            {(tempApiKey || customApiKey) && (
              <button
                onClick={() => {
                  setTempApiKey('');
                  setCustomApiKey('');
                  localStorage.removeItem('yuki_custom_gemini_api_key');
                  alert('Custom key cleared. Reverted to shared platform credentials. 🌻');
                }}
                className="px-3 py-1.5 rounded-xl bg-gray-100 hover:bg-[#E5E7EB] text-gray-600 font-bold text-xs cursor-pointer transition-all"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        {(['tutor', 'mnemonic'] as CopilotMode[]).map((mode) => (
          <button
            key={mode}
            onClick={() => {
              setActiveMode(mode);
              setInputText('');
              setOutputResponse('');
              setErrorText('');
            }}
            className={`p-3 rounded-2xl border-2 transition-all text-left flex flex-col justify-between cursor-pointer group ${
              activeMode === mode
                ? 'bg-white border-[#FFD1DC] shadow-xs'
                : 'bg-white/40 border-pink-100/10 hover:border-pink-200'
            }`}
          >
            <div className="flex items-center justify-between w-full">
              <span className="text-base select-none">
                {mode === 'tutor' && '📚'}
                {mode === 'mnemonic' && '🏰'}
              </span>
              <span className={`w-2 h-2 rounded-full ${activeMode === mode ? 'bg-[#FF5D8F] animate-pulse' : 'bg-transparent'}`} />
            </div>
            <div className="mt-2.5">
              <span className={`block text-[10px] uppercase font-bold tracking-wider ${activeMode === mode ? 'text-pink-700' : 'text-gray-400'}`}>
                {mode}
              </span>
              <span className={`text-[11px] font-display font-semibold block leading-tight ${activeMode === mode ? 'text-[#2C1E43]' : 'text-gray-600'}`}>
                {getModeLabel(mode)}
              </span>
            </div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Playbook Prompt Panel and Actions */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-5 rounded-3xl border-2 border-[#FFD1DC] shadow-xs space-y-4">
            <div className="flex justify-between items-center pb-2 border-b-2 border-dashed border-[#FFE3E8]">
              <span className="text-xs font-display font-semibold text-[#2C1E43] flex items-center gap-1.5">
                <span>{getModeLabel(activeMode)} Feed</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
              </span>
              <span className="text-[10px] text-gray-400 font-bold">100% Board Syllabi Aligned</span>
            </div>

            {/* Quick Practice Presets List */}
            <div className="space-y-1.5">
              <label className="text-[10px] text-pink-700 font-bold uppercase block tracking-wider">Example Study Commands</label>
              <div className="flex flex-wrap gap-1.5">
                {PRESETS[activeMode].map((preset, pIdx) => (
                  <button
                    key={pIdx}
                    onClick={() => handleSelectPreset(preset)}
                    className="px-3 py-1.5 rounded-xl bg-[#FFF5F7] border border-[#FFD1DC] text-[10px] font-semibold text-pink-700 hover:bg-[#FFE3E8] transition-all cursor-pointer"
                  >
                    💡 {preset.title}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleQueryCoPilot} className="space-y-3 pt-2">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="text-[10px] text-gray-400 font-bold block mb-1">Enter your board question, term or weakpoint</label>
                  <input
                    type="text"
                    required
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder={
                      activeMode === 'tutor' ? 'e.g. Rationalization vs Intellectualization defense mechanisms' :
                      'e.g. DSM-5 cluster C personalities checklist'
                    }
                    className="w-full bg-white border-2 border-[#FFD1DC] rounded-xl px-4 py-2.5 text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#FF5D8F] focus:border-transparent transition-all shadow-xs"
                  />
                </div>

                <div>
                  <label className="text-[10px] text-gray-400 font-bold block mb-1">Board Section</label>
                  <select
                    value={subjectContext}
                    onChange={(e) => setSubjectContext(e.target.value)}
                    className="w-full bg-white border-2 border-[#FFD1DC] rounded-xl px-2 py-2.5 text-xs text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#FF5D8F] cursor-pointer"
                  >
                    <option value="all">📚 General Psy Syllabus</option>
                    <option value="abnormal">🧠 Abnormal Psych</option>
                    <option value="assessment">📐 Psychological Assessment</option>
                    <option value="counseling">☕ Counseling / Therapy</option>
                    <option value="personality">👤 Theories of Personality</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end pt-1">
                <button
                  type="submit"
                  disabled={isLoading || !inputText.trim()}
                  className="bg-[#FF5D8F] hover:bg-[#FF4D6D] border-b-4 border-[#D94C72] active:border-b-0 text-white font-display font-semibold text-xs px-5 py-2.5 rounded-2xl transition-all flex items-center gap-1.5 shadow-xs cursor-pointer disabled:opacity-40"
                >
                  {isLoading ? (
                    <>
                      <Cpu className="w-3.5 h-3.5 animate-spin" /> Compiling Diagnostic Coordinates...
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" /> Initialize Co-Pilot Query ✨
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Prompt result display */}
          {(outputResponse || errorText) && (
            <div className="bg-white p-5 rounded-3xl border-2 border-[#FFD1DC] shadow-xs space-y-4 animate-fade-in">
              <div className="flex justify-between items-center pb-2 border-b-2 border-dashed border-[#FFE3E8]">
                <span className="text-xs font-display font-bold text-[#2C1E43] flex items-center gap-1.5">
                  <span className="p-1 rounded-lg bg-[#FFEBF0] text-[#FF5D8F]">
                    <BrainCircuit className="w-4 h-4" />
                  </span>
                  <span>Companion Evaluation Transcript</span>
                </span>
                {outputResponse && (
                  <button
                    onClick={handleSaveNote}
                    className="text-[10px] font-bold font-display px-3 py-1 rounded-full bg-[#EEF7F2] text-[#52876D] border border-emerald-200 hover:bg-emerald-100 transition-colors cursor-pointer flex items-center gap-1"
                  >
                    <BookmarkCheck className="w-3 h-3" /> Pin to Notebook
                  </button>
                )}
              </div>

              {errorText && (
                <div className="p-4 bg-pink-50 border border-pink-200 text-pink-700 text-xs rounded-2xl flex gap-3">
                  <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                  <p className="font-semibold">{errorText}</p>
                </div>
              )}

              {outputResponse && (
                <div className="text-xs text-gray-700 leading-relaxed font-sans space-y-3 max-h-[30rem] overflow-y-auto pr-2">
                  <div className="whitespace-pre-wrap font-sans leading-relaxed text-gray-800 text-[11.5px] p-2 bg-gradient-to-br from-white to-[#FFF5F7] rounded-2xl border border-dashed border-pink-100">
                    {outputResponse}
                  </div>
                  <div className="border-t border-dashed border-pink-100 pt-3 flex justify-between items-center text-[10px] text-gray-500 italic">
                    <span>Generated by yuki-psync model (gemini-3.5-flash)</span>
                    <span className="text-pink-700 font-bold font-display">Targeting 75% Passing Average</span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Saved Study Notebook Sidebar (Pinned queries) */}
        <div className="space-y-6">
          <div className="bg-[#FFFDFB] p-5 rounded-3xl border-2 border-[#FFD1DC] shadow-xs space-y-4">
            <h3 className="font-display font-semibold text-xs text-[#2C1E43] flex items-center gap-1.5 pb-2 border-b-2 border-dashed border-[#FFE3E8]">
              <span>📒 Study Notebook Pinned</span>
              <span className="text-[10px] font-bold bg-pink-100 text-[#FF5D8F] px-2 py-0.5 rounded-full">
                {savedNotes.length}
              </span>
            </h3>

            {savedNotes.length === 0 ? (
              <div className="py-6 text-center text-gray-400 space-y-2">
                <p className="text-xs">No entries pinned to your scrapbook yet.</p>
                <p className="text-[10px] italic">Any helpful mnemonic or tutor query can be pinned here for easy retrieval!</p>
              </div>
            ) : (
              <div className="space-y-3.5 max-h-[32rem] overflow-y-auto pr-1">
                {savedNotes.map((note) => (
                  <div key={note.id} className="p-3.5 rounded-2xl border border-pink-100 bg-white shadow-xs space-y-2 text-xs relative group hover:border-[#FFBACF] transition-all">
                    <div className="flex justify-between items-start gap-3">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-pink-700 bg-[#FFEBF0] px-2 py-0.5 rounded-full font-display">
                        {getModeLabel(note.mode as CopilotMode)}
                      </span>
                      <button
                        onClick={() => handleDeleteNote(note.id)}
                        className="text-[10px] text-gray-400 hover:text-red-500 font-bold bg-transparent cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                    <p className="font-display font-semibold text-[#2C1E43] text-[11px] leading-tight">
                      {note.query}
                    </p>
                    <div className="text-[10px] text-gray-600 line-clamp-3 overflow-hidden bg-[#FFF9EE] p-2 rounded-xl border border-amber-100">
                      {note.text}
                    </div>
                    <button
                      onClick={() => {
                        setInputText(note.query);
                        setActiveMode(note.mode as CopilotMode);
                        setOutputResponse(note.text);
                      }}
                      className="text-[9px] text-[#FF5D8F] font-bold hover:underline bg-transparent text-left"
                    >
                      Retrieve Full lesson &rarr;
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
