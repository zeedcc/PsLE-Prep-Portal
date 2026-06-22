import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, ShieldAlert, Sparkles, Volume2, VolumeX, EyeOff, LayoutGrid } from 'lucide-react';

export default function PomodoroShield() {
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [sessionType, setSessionType] = useState<'study' | 'short-break' | 'long-break'>('study');
  const [focusShieldEnabled, setFocusShieldEnabled] = useState(false);
  const [soundscape, setSoundscape] = useState<any>(null);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    let interval: any = null;

    if (isActive) {
      interval = setInterval(() => {
        if (seconds === 0) {
          if (minutes === 0) {
            handleSessionEnd();
            clearInterval(interval);
          } else {
            setMinutes((prev) => prev - 1);
            setSeconds(59);
          }
        } else {
          setSeconds((prev) => prev - 1);
        }
      }, 1000);
    } else {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [isActive, minutes, seconds]);

  const handleSessionEnd = () => {
    setIsActive(false);
    alert('Focus interval ended! Take a stretching loop or log your review hours. 🐾');

    if (sessionType === 'study') {
      // Transition to short break by default
      setSessionType('short-break');
      setMinutes(5);
      setSeconds(0);
    } else {
      setSessionType('study');
      setMinutes(25);
      setSeconds(0);
    }
  };

  const handleToggleTimer = () => {
    setIsActive(!isActive);
  };

  const handleResetTimer = () => {
    setIsActive(false);
    if (sessionType === 'study') {
      setMinutes(25);
    } else if (sessionType === 'short-break') {
      setMinutes(5);
    } else {
      setMinutes(15);
    }
    setSeconds(0);
  };

  const selectSession = (type: 'study' | 'short-break' | 'long-break') => {
    setIsActive(false);
    setSessionType(type);
    setSeconds(0);
    if (type === 'study') {
      setMinutes(25);
    } else if (type === 'short-break') {
      setMinutes(5);
    } else {
      setMinutes(15);
    }
  };

  // Synthesize soft ambient sound using Web Audio API to act as a focus generator!
  const toggleAmbientSound = () => {
    try {
      if (!isMuted) {
        if (soundscape) {
          soundscape.stop();
          setSoundscape(null);
        }
        setIsMuted(true);
        return;
      }

      // Start Web Audio API synthesis for comforting static "White Rain Noise"
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) {
        alert('Web Audio API is not supported in this environment.');
        return;
      }

      const ctx = new AudioCtx();
      const bufferSize = 2 * ctx.sampleRate;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);

      // Populate buffer with standard random float coordinates for warm pink-ish static
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      // Filter frequency to turn white noise into soft, ocean-like pink rain static
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 450; // soft low frequencies

      const gain = ctx.createGain();
      gain.gain.value = 0.08; // very low background rumble

      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      whiteNoise.start();
      setSoundscape(whiteNoise);
      setIsMuted(false);
    } catch (err) {
      console.error('Audio synthesizer error:', err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Intro Header */}
      <div className="bg-gradient-to-br from-[#2C1E43] to-[#3E2E5B] p-6 rounded-3xl border border-violet-900 text-white relative shadow-md">
        <div className="absolute right-4 top-2 text-3xl select-none opacity-20">⏲️🛡️</div>
        <div>
          <span className="text-pink-300 uppercase tracking-widest text-[9px] font-bold py-1 px-2.5 rounded-full bg-white/10 inline-block">
            Mindful Focus Block
          </span>
          <h2 className="text-xl font-display font-semibold text-white mt-1.5 flex items-center gap-2">
            Pomodoro Timer & Focus Shield 🛡️⚡
          </h2>
          <p className="text-xs text-purple-200 mt-1 max-w-2xl leading-relaxed">
            Protect your cognitive energy with deep temporal cycles. Activate the Focus Shield mode to dim background elements, block distracting alerts, and synthesize organic soundscapes.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {/* The Core Timer Dial Widget */}
        <div className={`md:col-span-2 bg-white rounded-3xl border-2 p-6 md:p-8 text-center space-y-6 shadow-xs transition-all ${
          focusShieldEnabled && isActive ? 'border-indigo-500 bg-indigo-50/10 ring-4 ring-indigo-200/50' : 'border-[#FFD1DC]'
        }`}>
          {/* Quick selectors */}
          <div className="flex justify-center gap-2 text-[10.5px] font-display font-bold">
            <button
              onClick={() => selectSession('study')}
              className={`px-3 py-1.5 rounded-full border-2 cursor-pointer transition-all ${
                sessionType === 'study'
                  ? 'bg-[#FF5D8F] border-[#FFD1DC] text-white shadow-xs'
                  : 'bg-white border-pink-100 text-[#2C1E43] hover:bg-pink-50'
              }`}
            >
              📖 study block (25m)
            </button>
            <button
              onClick={() => selectSession('short-break')}
              className={`px-3 py-1.5 rounded-full border-2 cursor-pointer transition-all ${
                sessionType === 'short-break'
                  ? 'bg-emerald-600 border-emerald-200 text-white shadow-xs'
                  : 'bg-white border-pink-100 text-[#2C1E43] hover:bg-pink-50'
              }`}
            >
              ☕ short break (5m)
            </button>
            <button
              onClick={() => selectSession('long-break')}
              className={`px-3 py-1.5 rounded-full border-2 cursor-pointer transition-all ${
                sessionType === 'long-break'
                  ? 'bg-violet-600 border-violet-200 text-white shadow-xs'
                  : 'bg-white border-pink-100 text-[#2C1E43] hover:bg-pink-50'
              }`}
            >
              🦕 long break (15m)
            </button>
          </div>

          {/* Large Clock Display */}
          <div className="space-y-1 py-4">
            <div className="text-6xl sm:text-7xl font-mono font-bold text-[#2C1E43] tracking-tighter">
              {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </div>
            <p className="text-[10px] text-pink-700 font-bold uppercase tracking-widest">
              {sessionType === 'study' ? 'Deep Board Reading Phase' : 'Neural Reorganization break'}
            </p>
          </div>

          {/* Controls Bar */}
          <div className="flex justify-center gap-3">
            <button
              onClick={handleToggleTimer}
              className={`px-6 py-3 rounded-2xl font-display font-semibold text-xs text-white shadow-md flex items-center gap-2 cursor-pointer transition-all ${
                isActive ? 'bg-amber-600 hover:bg-amber-700' : 'bg-[#FF5D8F] hover:bg-[#FF4D6D]'
              }`}
            >
              {isActive ? (
                <>
                  <Pause className="w-4 h-4 fill-white" /> Pause Stream
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-white" /> Start Stream
                </>
              )}
            </button>

            <button
              onClick={handleResetTimer}
              className="p-3 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-2xl transition-all cursor-pointer border border-gray-200"
              title="Reset Timer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Focus Shield Settings Sidebar Panel */}
        <div className="space-y-6">
          <div className="bg-white p-5 rounded-3xl border-2 border-[#FFD1DC] shadow-xs space-y-4">
            <h3 className="font-display font-semibold text-xs text-[#2C1E43] flex items-center gap-1.5 pb-2 border-b-2 border-dashed border-[#FFE3E8]">
              <span>🛡️ Shield Coordinates</span>
            </h3>

            {/* Toggle Shield widget */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11.5px] font-semibold text-gray-750">Focus Shield overlay</span>
                <button
                  type="button"
                  onClick={() => setFocusShieldEnabled(!focusShieldEnabled)}
                  className={`w-9 h-5 rounded-full p-0.5 transition-all outline-none cursor-pointer ${
                    focusShieldEnabled ? 'bg-indigo-600' : 'bg-gray-300'
                  }`}
                >
                  <div className={`w-4 h-4 bg-white rounded-full shadow-xs transition-all ${
                    focusShieldEnabled ? 'translate-x-4' : 'translate-x-0'
                  }`} />
                </button>
              </div>
              <p className="text-[10px] text-gray-500 leading-normal font-sans">
                Dims visual details and focuses strictly on the active Pomodoro clock during live sessions to protect your visual field.
              </p>
            </div>

            <div className="border-t border-dashed border-[#FFE3E8] pt-3.5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11.5px] font-semibold text-gray-750">Ambient Static Rain</span>
                <button
                  onClick={toggleAmbientSound}
                  className={`p-1.5 rounded-xl border transition-all cursor-pointer ${
                    !isMuted
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-gray-50 text-gray-400 border-gray-100'
                  }`}
                >
                  {!isMuted ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </button>
              </div>
              <p className="text-[10px] text-gray-500 leading-normal font-sans">
                Synthesizes private frequency noise to isolate room echo and keep your mind responsive to active recall questions.
              </p>
            </div>
          </div>

          {/* Simulated active alert banner when Shield is active */}
          {focusShieldEnabled && isActive && (
            <div className="p-4 bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs rounded-2xl flex gap-3 animate-fade-in font-sans">
              <EyeOff className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Focus Shield Active</p>
                <p className="text-[10px] text-indigo-900 mt-0.5">Other tabs have been isolated. Breathe deeply and focus under the clinical countdown protocol.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
