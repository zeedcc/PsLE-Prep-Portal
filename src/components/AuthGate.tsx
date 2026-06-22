import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Lock, Eye, EyeOff, KeyRound, Sparkles, UserPlus, LogIn, HelpCircle } from 'lucide-react';

interface AuthGateProps {
  onSuccess: (email: string) => void;
}

interface UserRecord {
  email: string;
  password?: string;
  securityQuestion: string;
  securityAnswer: string;
  suite?: string;
}

const SECURITY_QUESTIONS = [
  "Name of your cozy companion?",
  "Your favorite psychology theorist/theory?",
  "What was the city you grew up in?",
  "What was your first pet's name?",
];

export default function AuthGate({ onSuccess }: AuthGateProps) {
  const [view, setView] = useState<'login' | 'signup' | 'forgot'>('login');
  
  // Fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  // Security fields for signup & recovery
  const [securityQuestion, setSecurityQuestion] = useState(SECURITY_QUESTIONS[0]);
  const [securityAnswer, setSecurityAnswer] = useState('');
  
  // Recovery specific state
  const [recoveryStep, setRecoveryStep] = useState<'input-email' | 'answer-question' | 'reset-password'>('input-email');
  const [matchedUser, setMatchedUser] = useState<UserRecord | null>(null);
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');

  // Messages & feedback
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Initialize DB of local users with default test accounts
  useEffect(() => {
    const existingUsers = localStorage.getItem('yuki_db_users');
    if (!existingUsers) {
      const defaultUsers: Record<string, UserRecord> = {
        'niszelmariedizondelacruz@gmail.com': {
          email: 'niszelmariedizondelacruz@gmail.com',
          password: 'password',
          securityQuestion: "Name of your cozy companion?",
          securityAnswer: 'Yuki',
          suite: 'Lifetime Access (₱249)'
        },
        'studyfilesbyz@gmail.com': {
          email: 'studyfilesbyz@gmail.com',
          password: 'password',
          securityQuestion: "Your favorite psychology theorist/theory?",
          securityAnswer: 'Piaget',
          suite: 'Lifetime Access (₱249)'
        }
      };
      localStorage.setItem('yuki_db_users', JSON.stringify(defaultUsers));
    }
  }, []);

  const getLocalUsers = (): Record<string, UserRecord> => {
    try {
      const stored = localStorage.getItem('yuki_db_users');
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  };

  const saveLocalUsers = (users: Record<string, UserRecord>) => {
    localStorage.setItem('yuki_db_users', JSON.stringify(users));
  };

  const clearMessages = () => {
    setErrorMsg('');
    setSuccessMsg('');
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    clearMessages();

    if (!email || !password) {
      setErrorMsg('Please supply both your email and password.');
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();
    const db = getLocalUsers();
    const user = db[normalizedEmail];

    if (user && user.password === password) {
      setSuccessMsg('Authentication successful! Welcome back! ✨');
      setTimeout(() => {
        onSuccess(user.email);
      }, 1000);
    } else {
      setErrorMsg('Invalid email coordinates or password. Please verify your credentials or create a new account.');
    }
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    clearMessages();

    if (!email || !password || !confirmPassword || !securityAnswer) {
      setErrorMsg('All study credentials, including the question answer, are required.');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }

    if (password.length < 6) {
      setErrorMsg('For adequate defense, password should be at least 6 characters.');
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();
    const db = getLocalUsers();

    if (db[normalizedEmail]) {
      setErrorMsg('This student email is already registered. Try logging in instead!');
      return;
    }

    // Register user
    db[normalizedEmail] = {
      email: normalizedEmail,
      password,
      securityQuestion,
      securityAnswer: securityAnswer.trim().toLowerCase(),
      suite: 'Free Tier',
    };
    saveLocalUsers(db);

    setSuccessMsg('Registration complete! Welcome to the PsLE preparation program. Logging you in... 🐾🎨');
    setTimeout(() => {
      onSuccess(normalizedEmail);
    }, 1500);
  };

  const handleForgotPasswordEmail = (e: React.FormEvent) => {
    e.preventDefault();
    clearMessages();

    if (!email) {
      setErrorMsg('Please supply a valid student email.');
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();
    const db = getLocalUsers();
    const user = db[normalizedEmail];

    if (!user) {
      setErrorMsg('No registered applicant was found with those email coordinates.');
      return;
    }

    setMatchedUser(user);
    setRecoveryStep('answer-question');
    setSuccessMsg('Validation match! Please answer your chosen security challenge question below.');
  };

  const handleSecurityAnswerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    clearMessages();

    if (!securityAnswer) {
      setErrorMsg('Please answer your security security question.');
      return;
    }

    if (!matchedUser) {
      setErrorMsg('Lost reference. Please restart forgot password process.');
      return;
    }

    const cleanAnswer = securityAnswer.trim().toLowerCase();
    const expected = matchedUser.securityAnswer.toLowerCase();

    if (cleanAnswer === expected) {
      setRecoveryStep('reset-password');
      setSuccessMsg('Answer matches! Select a secure new password for your reviews.');
    } else {
      setErrorMsg('Incorrect answer to security question. Please try again.');
    }
  };

  const handleSetNewPassword = (e: React.FormEvent) => {
    e.preventDefault();
    clearMessages();

    if (!newPassword || !confirmNewPassword) {
      setErrorMsg('Please fill in both password fields.');
      return;
    }

    if (newPassword !== confirmNewPassword) {
      setErrorMsg('New passwords do not match.');
      return;
    }

    if (newPassword.length < 6) {
      setErrorMsg('Password must be at least 6 characters.');
      return;
    }

    if (!matchedUser) {
      setErrorMsg('Error: Lost target account coordinates.');
      return;
    }

    const db = getLocalUsers();
    const key = matchedUser.email.toLowerCase();

    if (db[key]) {
      db[key].password = newPassword;
      saveLocalUsers(db);
      setSuccessMsg('Your security password has been updated! Moving to Sign In... 🌻🔑');
      
      setTimeout(() => {
        setView('login');
        // Pre-fill email for convenience
        setEmail(matchedUser.email);
        setPassword('');
        setConfirmPassword('');
        setSecurityAnswer('');
        setRecoveryStep('input-email');
        setMatchedUser(null);
        clearMessages();
      }, 2000);
    } else {
      setErrorMsg('Error saving new password coordinate. Try registering.');
    }
  };

  return (
    <div className="min-h-screen bg-[#1F1531] flex flex-col items-center justify-center p-4 relative overflow-hidden font-sans select-none">
      {/* Decorative Warm Backlighting Elements */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[#FF758F]/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#8E51FF]/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-6 right-6 text-purple-300/10 text-9xl font-semibold select-none pointer-events-none font-sans">ψ</div>
      <div className="absolute top-12 left-12 text-pink-300/15 text-8xl font-semibold select-none pointer-events-none font-sans">🐾</div>

      {/* Centered Board Portal Card Frame */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md bg-[#2C1E43] border border-[#402F5E] rounded-3xl p-6 md:p-8 shadow-2xl relative z-10"
      >
        <div className="flex flex-col items-center mb-6 text-center">
          {/* Logo / Mascot Sparkle */}
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FF8DA1] to-[#FF4D6D] flex items-center justify-center text-white font-display font-black text-3xl shadow-lg relative mb-4">
            ψ
            <span className="absolute -top-1.5 -right-1.5 text-lg p-0.5 animate-bounce">🐾</span>
          </div>

          <h2 className="text-xl md:text-2xl font-display font-bold text-white tracking-tight flex items-center gap-1.5">
            BoardPassPH for PsLE
          </h2>
          <p className="text-xs text-[#D5C2E7] mt-1.5 max-w-sm">
            Interactive Psychologist Licensure Exam Study Suites & Curriculums
          </p>
        </div>

        {/* Global feedbacks */}
        <AnimatePresence mode="wait">
          {errorMsg && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-red-950/50 border border-red-500/30 text-rose-300 p-3.5 rounded-2xl text-[11px] font-medium leading-relaxed mb-4 text-center"
            >
              ⚠️ {errorMsg}
            </motion.div>
          )}

          {successMsg && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 p-3.5 rounded-2xl text-[11px] font-medium leading-relaxed mb-4 text-center"
            >
              ✓ {successMsg}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Forms switchboard */}
        <AnimatePresence mode="wait">
          {view === 'login' && (
            <motion.form
              key="login"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
              onSubmit={handleLoginSubmit}
              className="space-y-4"
            >
              <div className="space-y-1">
                <label className="text-[10px] text-[#FFBACF] font-bold uppercase tracking-wider block">
                  Student Email
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-purple-400 pointer-events-none">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@example.com"
                    className="w-full bg-[#1F1531] border border-[#402F5E] rounded-2xl pl-10 pr-4 py-3 text-xs text-white placeholder-purple-300/40 focus:outline-hidden focus:border-[#FF5D8F] focus:ring-1 focus:ring-[#FF5D8F] transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] text-[#FFBACF] font-bold uppercase tracking-wider block">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setView('forgot');
                      setRecoveryStep('input-email');
                      clearMessages();
                    }}
                    className="text-[10px] text-pink-400 hover:text-pink-300 hover:underline transition-all cursor-pointer font-bold uppercase tracking-wider"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-purple-400 pointer-events-none">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-[#1F1531] border border-[#402F5E] rounded-2xl pl-10 pr-10 py-3 text-xs text-white placeholder-purple-300/40 focus:outline-hidden focus:border-[#FF5D8F] focus:ring-1 focus:ring-[#FF5D8F] transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-purple-400 hover:text-[#FF5D8F] cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-[#FF5D8F] hover:bg-[#FF4D6D] active:translate-y-0.5 border-b-4 border-[#D94C72] active:border-b-0 text-white font-display font-semibold text-xs py-3 rounded-2xl flex items-center justify-center gap-1.5 cursor-pointer shadow-md transition-all"
                >
                  <LogIn className="w-4 h-4" /> Authenticate coordinate
                </button>
              </div>

              <div className="text-center pt-2">
                <p className="text-[10.5px] text-[#D5C2E7]">
                  No study credentials yet?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setView('signup');
                      clearMessages();
                    }}
                    className="text-pink-400 hover:text-pink-300 font-bold hover:underline cursor-pointer"
                  >
                    Create Applicant Account
                  </button>
                </p>
              </div>

              {/* Developer Hints Box */}
              <div className="bg-[#1F1531]/40 border border-[#402F5E]/60 p-3.5 rounded-2xl space-y-1.5 mt-2">
                <h4 className="text-[9px] font-bold text-pink-300 uppercase tracking-widest flex items-center gap-1">
                  💡 Test Sandbox Credentials
                </h4>
                <p className="text-[10px] text-[#D5C2E7]/80 leading-relaxed">
                  Default email: <code className="text-pink-200">niszelmariedizondelacruz@gmail.com</code> (password is <code className="text-pink-200">password</code>). Companion is <code className="text-pink-200">Yuki</code>. Let's study! 🐾
                </p>
              </div>
            </motion.form>
          )}

          {view === 'signup' && (
            <motion.form
              key="signup"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              onSubmit={handleSignupSubmit}
              className="space-y-4"
            >
              <div className="space-y-1">
                <label className="text-[10px] text-[#FFBACF] font-bold uppercase tracking-wider block">
                  Assign Student Email
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-purple-400 pointer-events-none">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="applicant@domain.com"
                    className="w-full bg-[#1F1531] border border-[#402F5E] rounded-2xl pl-10 pr-4 py-3 text-xs text-white placeholder-purple-300/40 focus:outline-hidden focus:border-[#FF5D8F] focus:ring-1 focus:ring-[#FF5D8F] transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] text-[#FFBACF] font-bold uppercase tracking-wider block">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••"
                    className="w-full bg-[#1F1531] border border-[#402F5E] rounded-2xl px-3.5 py-3 text-xs text-white placeholder-purple-300/40 focus:outline-hidden focus:border-[#FF5D8F] focus:ring-1 focus:ring-[#FF5D8F] transition-all"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-[#FFBACF] font-bold uppercase tracking-wider block">
                    Confirm
                  </label>
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••"
                    className="w-full bg-[#1F1531] border border-[#402F5E] rounded-2xl px-3.5 py-3 text-xs text-white placeholder-purple-300/40 focus:outline-hidden focus:border-[#FF5D8F] focus:ring-1 focus:ring-[#FF5D8F] transition-all"
                  />
                </div>
              </div>

              {/* Password limit guideline */}
              <p className="text-[9.5px] text-[#D5C2E7]/70">Password must be at least 6 characters in length.</p>

              {/* Secret password recovery challenge setup */}
              <div className="border border-[#402F5E] p-3.5 rounded-2xl bg-[#1F1531]/30 space-y-3">
                <span className="text-[9px] font-bold uppercase text-pink-300 tracking-wider flex items-center gap-1">
                  🔑 Set Password Recovery Question
                </span>
                
                <div className="space-y-1">
                  <label className="text-[8.5px] text-purple-300 tracking-wider font-bold uppercase">Select Challenge Question</label>
                  <select
                    value={securityQuestion}
                    onChange={(e) => setSecurityQuestion(e.target.value)}
                    className="w-full bg-[#1F1531] border border-[#402F5E] rounded-xl px-2.5 py-2 text-xs text-[#D5C2E7]"
                  >
                    {SECURITY_QUESTIONS.map((q, idx) => (
                      <option key={idx} value={q}>{q}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[8.5px] text-purple-300 tracking-wider font-bold uppercase">Your Secret Answer</label>
                  <input
                    type="text"
                    required
                    placeholder="Case-insensitive answer"
                    value={securityAnswer}
                    onChange={(e) => setSecurityAnswer(e.target.value)}
                    className="w-full bg-[#1F1531] border border-[#402F5E] rounded-xl px-3 py-2 text-xs text-white placeholder-purple-400/40 focus:outline-hidden focus:border-[#FF5D8F]"
                  />
                </div>
              </div>

              <div className="pt-1">
                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-500 active:translate-y-0.5 border-b-4 border-indigo-800 active:border-b-0 text-white font-display font-semibold text-xs py-3 rounded-2xl flex items-center justify-center gap-1.5 cursor-pointer shadow-md transition-all"
                >
                  <UserPlus className="w-4 h-4" /> Complete Registration
                </button>
              </div>

              <div className="text-center pt-1">
                <p className="text-[10.5px] text-[#D5C2E7]">
                  Already have an applicant profile?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setView('login');
                      clearMessages();
                    }}
                    className="text-pink-400 hover:text-pink-300 font-bold hover:underline cursor-pointer"
                  >
                    Sign In
                  </button>
                </p>
              </div>
            </motion.form>
          )}

          {view === 'forgot' && (
            <motion.div
              key="forgot"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              {recoveryStep === 'input-email' && (
                <form onSubmit={handleForgotPasswordEmail} className="space-y-4">
                  <div className="bg-[#1F1531]/40 p-3.5 rounded-2xl border border-[#402F5E] flex gap-2">
                    <span className="text-xl shrink-0 mt-0.5">🔍</span>
                    <p className="text-[10.5px] text-[#D5C2E7] leading-relaxed">
                      Enter your registered student email. We will initiate local challenge answers verification.
                    </p>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-[#FFBACF] font-bold uppercase tracking-wider block">
                      Verify Registered Email
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-purple-400 pointer-events-none">
                        <Mail className="w-4 h-4" />
                      </span>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your-email@example.com"
                        className="w-full bg-[#1F1531] border border-[#402F5E] rounded-2xl pl-10 pr-4 py-3 text-xs text-white placeholder-purple-300/40 focus:outline-hidden focus:border-[#FF5D8F] focus:ring-1 focus:ring-[#FF5D8F] transition-all"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#FF5D8F] hover:bg-[#FF4D6D] text-white font-display font-semibold text-xs py-3 rounded-2xl cursor-pointer"
                  >
                    Locate Applicant Profile
                  </button>
                </form>
              )}

              {recoveryStep === 'answer-question' && matchedUser && (
                <form onSubmit={handleSecurityAnswerSubmit} className="space-y-4">
                  <div className="bg-[#1F1531]/50 border border-[#402F5E] p-3.5 rounded-2xl space-y-1.5 text-center">
                    <span className="text-[9.5px] font-bold uppercase text-[#FFBACF] tracking-wider block">Applicant Challenge Question</span>
                    <p className="text-xs text-white font-semibold flex items-center justify-center gap-1.5">
                      <HelpCircle className="w-4 h-4 text-pink-400 shrink-0" />
                      {matchedUser.securityQuestion}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-[#FFBACF] font-bold uppercase tracking-wider block">
                      Your answer
                    </label>
                    <input
                      type="text"
                      required
                      autoFocus
                      placeholder="Enter details..."
                      value={securityAnswer}
                      onChange={(e) => setSecurityAnswer(e.target.value)}
                      className="w-full bg-[#1F1531] border border-[#402F5E] rounded-2xl px-4 py-3 text-xs text-white focus:outline-hidden focus:border-[#FF5D8F] transition-all"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#FF5D8F] hover:bg-[#FF4D6D] text-white font-display font-semibold text-xs py-3 rounded-2xl cursor-pointer"
                  >
                    Verify Challenge Answer
                  </button>
                </form>
              )}

              {recoveryStep === 'reset-password' && matchedUser && (
                <form onSubmit={handleSetNewPassword} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] text-[#FFBACF] font-bold uppercase tracking-wider block">
                      Choose New Password
                    </label>
                    <input
                      type="password"
                      required
                      autoFocus
                      placeholder="••••••"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full bg-[#1F1531] border border-[#402F5E] rounded-2xl px-4 py-3 text-xs text-white focus:outline-hidden focus:border-[#FF5D8F] transition-all"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-[#FFBACF] font-bold uppercase tracking-wider block">
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      required
                      placeholder="••••••"
                      value={confirmNewPassword}
                      onChange={(e) => setConfirmNewPassword(e.target.value)}
                      className="w-full bg-[#1F1531] border border-[#402F5E] rounded-2xl px-4 py-3 text-xs text-white focus:outline-hidden focus:border-[#FF5D8F] transition-all"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-display font-semibold text-xs py-3 rounded-2xl cursor-pointer"
                  >
                    Save & Authenticate
                  </button>
                </form>
              )}

              <div className="text-center pt-1.5 flex justify-center items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setView('login');
                    setRecoveryStep('input-email');
                    setMatchedUser(null);
                    clearMessages();
                  }}
                  className="text-[10.5px] text-[#D5C2E7] hover:text-white transition-all underline cursor-pointer"
                >
                  Back to Sign In
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
