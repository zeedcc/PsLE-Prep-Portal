import React, { useState } from 'react';
import { ShieldCheck, Lock, Sparkles, Send, PlusCircle, Trash, RefreshCw, Layers, Users, CreditCard, Megaphone, MessageSquare, Check, X, Award } from 'lucide-react';
import { Question, CaseStudyVignette } from '../types';

export default function CurriculumAdmin() {
  const [activeUserEmail, setActiveUserEmail] = useState(() => {
    return localStorage.getItem('yuki_user_email') || 'niszelmariedizondelacruz@gmail.com';
  });

  // Tab switch state for the modular admin workflow
  const [adminTab, setAdminTab] = useState<'payments' | 'users' | 'announcements' | 'tickets' | 'content'>('payments');

  // Load existing entities from localStorage
  const [users, setUsers] = useState<Record<string, any>>(() => {
    try {
      const stored = localStorage.getItem('yuki_db_users');
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  });

  const [transactions, setTransactions] = useState<any[]>(() => {
    try {
      const stored = localStorage.getItem('yuki_gcash_transactions');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [announcements, setAnnouncements] = useState<any[]>(() => {
    try {
      const stored = localStorage.getItem('yuki_announcements');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [tickets, setTickets] = useState<any[]>(() => {
    try {
      const stored = localStorage.getItem('yuki_help_tickets');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [customQuestions, setCustomQuestions] = useState<Question[]>(() => {
    try {
      const stored = localStorage.getItem('yuki_custom_questions');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [customVignettes, setCustomVignettes] = useState<CaseStudyVignette[]>(() => {
    try {
      const stored = localStorage.getItem('yuki_custom_vignettes');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Question Form states
  const [qSubject, setQSubject] = useState<'clinical' | 'assessment' | 'abnormal' | 'counseling'>('abnormal');
  const [qQuestion, setQQuestion] = useState('');
  const [qOptA, setQOptA] = useState('');
  const [qOptB, setQOptB] = useState('');
  const [qOptC, setQOptC] = useState('');
  const [qOptD, setQOptD] = useState('');
  const [qCorrectIndex, setQCorrectIndex] = useState(0);
  const [qExplanation, setQExplanation] = useState('');
  const [qReference, setQReference] = useState('');

  // Vignette Form states
  const [vTitle, setVTitle] = useState('');
  const [vAge, setVAge] = useState(30);
  const [vGender, setVGender] = useState('Male');
  const [vProblems, setVProblems] = useState('');
  const [vHistory, setVHistory] = useState('');
  const [vMse, setVMse] = useState('');
  const [vDiagnosis, setVDiagnosis] = useState('');
  const [vInterventions, setVInterventions] = useState('');

  // Announcement Form states
  const [annTitle, setAnnTitle] = useState('');
  const [annContent, setAnnContent] = useState('');
  const [annTag, setAnnTag] = useState('Board Notice');

  // Support Ticket Replies state (keyed by ticket.id)
  const [ticketReplies, setTicketReplies] = useState<Record<string, string>>({});

  const isGranted = activeUserEmail === 'studyfilesbyz@gmail.com';

  const handleBypassCredentials = () => {
    localStorage.setItem('yuki_user_email', 'studyfilesbyz@gmail.com');
    setActiveUserEmail('studyfilesbyz@gmail.com');
    alert('Admin Coordinates Simulated! Welcome studyfilesbyz@gmail.com. 🦉✨');
    window.location.reload();
  };

  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qQuestion || !qOptA || !qOptB || !qOptC || !qOptD) return;

    const newQ: Question = {
      id: `custom-q-${Date.now()}`,
      subject: qSubject,
      question: qQuestion,
      options: [qOptA, qOptB, qOptC, qOptD],
      correctIndex: Number(qCorrectIndex),
      explanation: qExplanation || 'Self-compiled board exam practice items.',
      reference: qReference || 'Syllabus reference handbook'
    };

    const next = [...customQuestions, newQ];
    setCustomQuestions(next);
    localStorage.setItem('yuki_custom_questions', JSON.stringify(next));

    // Reset Form
    setQQuestion('');
    setQOptA('');
    setQOptB('');
    setQOptC('');
    setQOptD('');
    setQExplanation('');
    setQReference('');
    alert('Custom exam item saved to database! 📑🐾');
  };

  const handleAddVignette = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vTitle || !vProblems || !vDiagnosis) return;

    const parsedInterventions = vInterventions
      .split(',')
      .map((i) => i.trim())
      .filter((i) => i.length > 0);

    const newV: CaseStudyVignette = {
      id: `custom-v-${Date.now()}`,
      title: vTitle,
      age: Number(vAge),
      gender: vGender,
      presentingProblems: vProblems,
      historyOfPresentIllness: vHistory,
      mentalStatusExam: vMse || 'Alert, cooperative, speech coherent, affect congruent.',
      expectedDiagnosis: vDiagnosis,
      suggestedInterventions: parsedInterventions.length > 0 ? parsedInterventions : ['Cognitive Behavioral Therapy']
    };

    const next = [...customVignettes, newV];
    setCustomVignettes(next);
    localStorage.setItem('yuki_custom_vignettes', JSON.stringify(next));

    // Reset Form
    setVTitle('');
    setVAge(30);
    setVGender('Male');
    setVProblems('');
    setVHistory('');
    setVMse('');
    setVDiagnosis('');
    setVInterventions('');
    alert('Custom diagnostic case record appended successfully! 🩺🌸');
  };

  // GCash Handlers
  const handleApproveTx = (txId: string) => {
    const updatedTxs = transactions.map((t) => {
      if (t.id === txId) {
        // Automatically update matching users suite
        const updatedUsers = { ...users };
        const userEmail = t.email?.trim().toLowerCase();
        if (userEmail && updatedUsers[userEmail]) {
          updatedUsers[userEmail].suite = t.chosenSuite || 'Lifetime Access (₱249)';
          setUsers(updatedUsers);
          localStorage.setItem('yuki_db_users', JSON.stringify(updatedUsers));
        }
        return { ...t, status: 'approved' };
      }
      return t;
    });

    setTransactions(updatedTxs);
    localStorage.setItem('yuki_gcash_transactions', JSON.stringify(updatedTxs));
    alert('GCash payment approved! User account suite instantly elevated. 📋🌸');
  };

  const handleDeclineTx = (txId: string) => {
    const updatedTxs = transactions.map((t) => {
      if (t.id === txId) {
        return { ...t, status: 'declined' };
      }
      return t;
    });

    setTransactions(updatedTxs);
    localStorage.setItem('yuki_gcash_transactions', JSON.stringify(updatedTxs));
    alert('GCash reference marked as declined.');
  };

  const handleDeleteTx = (txId: string) => {
    const next = transactions.filter((t) => t.id !== txId);
    setTransactions(next);
    localStorage.setItem('yuki_gcash_transactions', JSON.stringify(next));
  };

  // User Suite modification handler
  const handleUpdateUserSuite = (userEmail: string, chosenSuite: string) => {
    const updatedUsers = { ...users };
    const key = userEmail.toLowerCase();
    if (updatedUsers[key]) {
      updatedUsers[key].suite = chosenSuite;
      setUsers(updatedUsers);
      localStorage.setItem('yuki_db_users', JSON.stringify(updatedUsers));
      alert(`Access tier for ${userEmail} set directly to "${chosenSuite}"! 🗝️🌻`);
    }
  };

  // Announcements Handlers
  const handlePostAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle || !annContent) return;

    const newAnn = {
      id: `ann-${Date.now()}`,
      title: annTitle,
      content: annContent,
      tag: annTag,
      createdAt: new Date().toISOString()
    };

    const next = [newAnn, ...announcements];
    setAnnouncements(next);
    localStorage.setItem('yuki_announcements', JSON.stringify(next));

    setAnnTitle('');
    setAnnContent('');
    alert('Announcement published successfully! Displayed instantly on student boards. 📢👩‍🏫');
  };

  const handleDeleteAnnouncement = (id: string) => {
    const next = announcements.filter((a) => a.id !== id);
    setAnnouncements(next);
    localStorage.setItem('yuki_announcements', JSON.stringify(next));
  };

  // Support Inquiries address
  const handleAddressTicketSubmit = (ticketId: string) => {
    const answer = ticketReplies[ticketId];
    if (!answer || !answer.trim()) {
      alert('Please write an answer before dispatching response.');
      return;
    }

    const updatedTickets = tickets.map((tk) => {
      if (tk.id === ticketId) {
        return {
          ...tk,
          status: 'addressed',
          response: answer,
          addressedAt: new Date().toISOString()
        };
      }
      return tk;
    });

    setTickets(updatedTickets);
    localStorage.setItem('yuki_help_tickets', JSON.stringify(updatedTickets));

    setTicketReplies((prev) => {
      const copy = { ...prev };
      delete copy[ticketId];
      return copy;
    });

    alert('Help ticket inquiry officially addressed! Sent response back to student.');
  };

  const handleDeleteTicket = (ticketId: string) => {
    const next = tickets.filter((t) => t.id !== ticketId);
    setTickets(next);
    localStorage.setItem('yuki_help_tickets', JSON.stringify(next));
  };

  const handleClearDatabase = () => {
    if (window.confirm('Do you want to wipe clean all custom admin entries? This resets questions, transactions, logs, announcements, and help tickets.')) {
      localStorage.removeItem('yuki_custom_questions');
      localStorage.removeItem('yuki_custom_vignettes');
      localStorage.removeItem('yuki_gcash_transactions');
      localStorage.removeItem('yuki_announcements');
      localStorage.removeItem('yuki_help_tickets');
      setCustomQuestions([]);
      setCustomVignettes([]);
      setTransactions([]);
      setAnnouncements([]);
      setTickets([]);
      alert('Database resets applied!');
    }
  };

  // If access is NOT granted
  if (!isGranted) {
    return (
      <div className="space-y-6">
        <div className="p-8 md:p-12 bg-white rounded-3xl border-2 border-[#FFD1DC] text-center max-w-xl mx-auto space-y-6 flex flex-col items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-pink-50 border-2 border-pink-200 flex items-center justify-center text-pink-600 animate-pulse text-2xl">
            <Lock className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h3 className="font-display font-semibold text-base text-[#2C1E43]">
              Curriculum Admin Access Restricted
            </h3>
            <p className="text-xs text-gray-500 leading-relaxed font-sans max-w-md">
              Board examiner and custom question author settings are restricted exclusively to the lead coordinator at <strong className="text-pink-700">studyfilesbyz@gmail.com</strong>.
            </p>
          </div>

          <div className="bg-[#FFF9EE] p-4 rounded-2xl border border-dashed border-[#FCDCB4] text-[10.5px] text-amber-900 max-w-md w-full">
            Your current credential identifier is defined as: <code className="bg-white/80 px-1 py-0.5 rounded font-bold font-mono">{activeUserEmail}</code>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 w-full max-w-sm pt-2">
            <button
              onClick={handleBypassCredentials}
              className="bg-[#FF5D8F] hover:bg-[#FF4D6D] text-white border-b-4 border-[#D94C72] active:border-b-0 py-2.5 px-4 rounded-xl font-display font-bold text-xs flex-1 transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
            >
              🚀 Simulate studyfilesbyz@gmail.com Account
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Admin Header */}
      <div className="bg-[#2C1E43] p-6 rounded-3xl border border-violet-900 text-white relative shadow-md">
        <div className="absolute right-4 top-2 text-3xl select-none opacity-20">⚙️🎓</div>
        <div className="z-10 relative">
          <span className="text-pink-300 uppercase tracking-widest text-[9px] font-bold py-1 px-2.5 rounded-full bg-white/10 inline-block">
            Verified Coordinator Panel
          </span>
          <h2 className="text-xl font-display font-semibold text-white mt-1.5 flex items-center gap-2">
            Curriculum, Exams, & Diagnostics Manager 🩺⚙️
          </h2>
          <p className="text-xs text-purple-200 mt-1 max-w-2xl leading-relaxed">
            Lead Coordinator Entry Session for <span className="font-mono font-bold text-pink-300">studyfilesbyz@gmail.com</span>. Configure subscriptions, post study notices, reply to feedback coordinates, and insert syllabus mock files.
          </p>
        </div>
      </div>

      {/* Advanced Admin Tab Grid Navigation */}
      <div className="flex flex-wrap items-center bg-violet-950/20 p-2 rounded-2xl gap-1.5 border border-[#FFD1DC]/60">
        <button
          onClick={() => setAdminTab('payments')}
          className={`flex items-center gap-1.5 px-3 py-2 text-xs rounded-xl font-display font-bold transition-all cursor-pointer ${
            adminTab === 'payments' ? 'bg-[#FF5D8F] text-white' : 'text-gray-700 hover:bg-white/65'
          }`}
        >
          <CreditCard className="w-3.5 h-3.5" /> GCash Queue ({transactions.filter((t) => t.status === 'pending').length})
        </button>

        <button
          onClick={() => setAdminTab('users')}
          className={`flex items-center gap-1.5 px-3 py-2 text-xs rounded-xl font-display font-bold transition-all cursor-pointer ${
            adminTab === 'users' ? 'bg-[#FF5D8F] text-white' : 'text-gray-700 hover:bg-white/65'
          }`}
        >
          <Users className="w-3.5 h-3.5" /> Manage Users ({Object.keys(users).length})
        </button>

        <button
          onClick={() => setAdminTab('announcements')}
          className={`flex items-center gap-1.5 px-3 py-2 text-xs rounded-xl font-display font-bold transition-all cursor-pointer ${
            adminTab === 'announcements' ? 'bg-[#FF5D8F] text-white' : 'text-gray-700 hover:bg-white/65'
          }`}
        >
          <Megaphone className="w-3.5 h-3.5" /> Announcements ({announcements.length})
        </button>

        <button
          onClick={() => setAdminTab('tickets')}
          className={`flex items-center gap-1.5 px-3 py-2 text-xs rounded-xl font-display font-bold transition-all cursor-pointer ${
            adminTab === 'tickets' ? 'bg-[#FF5D8F] text-white' : 'text-gray-700 hover:bg-white/65'
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5" /> Student Inquiries ({tickets.filter((t) => t.status === 'pending').length})
        </button>

        <button
          onClick={() => setAdminTab('content')}
          className={`flex items-center gap-1.5 px-3 py-2 text-xs rounded-xl font-display font-bold transition-all cursor-pointer ${
            adminTab === 'content' ? 'bg-[#FF5D8F] text-white' : 'text-gray-700 hover:bg-white/65'
          }`}
        >
          <Layers className="w-3.5 h-3.5" /> Compiler Specs
        </button>
      </div>

      <div className="flex justify-end pt-1">
        <button
          onClick={handleClearDatabase}
          className="px-4 py-2 bg-pink-50 border border-pink-200 text-pink-700 hover:bg-pink-100 rounded-xl text-[10px] font-semibold font-display cursor-pointer"
        >
          🗑️ Clear All Admin Data
        </button>
      </div>

      {/* Tab A: GCash Payments Approval Queue */}
      {adminTab === 'payments' && (
        <div className="bg-white p-5 rounded-3xl border-2 border-[#FFD1DC] shadow-xs space-y-4">
          <div className="border-b border-[#FFE3E8] pb-2 flex justify-between items-center">
            <h3 className="font-display font-bold text-xs text-[#2C1E43]">
              💸 GCash Subscriptions Approval Queue
            </h3>
            <span className="text-[10px] text-gray-500 font-mono">Real-time matching active</span>
          </div>

          {transactions.length === 0 ? (
            <div className="p-8 text-center bg-gray-50 rounded-2xl text-xs text-gray-400 space-y-1">
              <p>No GCash verification submissions have been filed yet.</p>
              <p className="text-[10px] text-gray-400">File a payment via the GCash billing simulator in the Co-Pilot or Help support page to see it instantly queued here!</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left text-gray-700 border-collapse">
                <thead>
                  <tr className="border-b border-[#FFE3E8] bg-pink-50/40 text-[10px] font-bold text-pink-700 uppercase">
                    <th className="p-3">Sender Name</th>
                    <th className="p-3">Requested Plan</th>
                    <th className="p-3">Reference / Mobile</th>
                    <th className="p-3">Amount</th>
                    <th className="p-3">Target Email</th>
                    <th className="p-3 text-center">Status</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((tx: any) => (
                    <tr key={tx.id} className="border-b border-gray-100 hover:bg-pink-50/10 transition-colors">
                      <td className="p-3 font-semibold text-gray-800">{tx.senderName}</td>
                      <td className="p-3 text-pink-850 font-medium">{tx.chosenSuite}</td>
                      <td className="p-3">
                        <div className="font-mono text-xs text-violet-850">{tx.referenceNum}</div>
                        <div className="text-[10px] text-gray-400 font-mono">{tx.userGcashNum}</div>
                      </td>
                      <td className="p-3 font-mono font-bold text-gray-800">₱{tx.amount}</td>
                      <td className="p-3 font-mono text-gray-500">{tx.email || 'niszelmariedizondelacruz@gmail.com'}</td>
                      <td className="p-3 text-center">
                        <span className={`text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                          tx.status === 'approved' ? 'bg-emerald-100 text-emerald-800' :
                          tx.status === 'declined' ? 'bg-rose-100 text-rose-850' : 'bg-amber-100 text-amber-805'
                        }`}>
                          {tx.status}
                        </span>
                      </td>
                      <td className="p-3 text-right">
                        <div className="flex gap-1 justify-end">
                          {tx.status === 'pending' && (
                            <>
                              <button
                                onClick={() => handleApproveTx(tx.id)}
                                title="Approve subscription"
                                className="p-1 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-lg cursor-pointer"
                              >
                                <Check className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDeclineTx(tx.id)}
                                title="Decline transaction"
                                className="p-1 bg-rose-50 text-rose-700 hover:bg-rose-100 rounded-lg cursor-pointer"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </>
                          )}
                          <button
                            onClick={() => handleDeleteTx(tx.id)}
                            title="Delete transaction log"
                            className="p-1 text-gray-400 hover:text-red-500 rounded-lg cursor-pointer"
                          >
                            <Trash className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Tab B: Change EACH User's Suite */}
      {adminTab === 'users' && (
        <div className="bg-white p-5 rounded-3xl border-2 border-[#FFD1DC] shadow-xs space-y-4">
          <div className="border-b border-[#FFE3E8] pb-2 flex justify-between items-center">
            <h3 className="font-display font-bold text-xs text-[#2C1E43]">
              👥 Manage Student Access Suites (registered applicants)
            </h3>
            <span className="text-[10px] text-gray-500 font-mono">Users Database synced</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left text-gray-700 border-collapse">
              <thead>
                <tr className="border-b border-[#FFE3E8] bg-violet-50/40 text-[10px] font-bold text-violet-700 uppercase">
                  <th className="p-3">Registered Email</th>
                  <th className="p-3">Challenge answer</th>
                  <th className="p-3">Assigned Access Suite</th>
                  <th className="p-3 text-right">Upgrade / Alter Suite Access</th>
                </tr>
              </thead>
              <tbody>
                {Object.keys(users).map((key) => {
                  const userIdx = users[key];
                  return (
                    <tr key={key} className="border-b border-gray-100 hover:bg-violet-50/10 transition-colors">
                      <td className="p-3">
                        <div className="font-semibold text-gray-900">{userIdx.email}</div>
                        <div className="text-[9.5px] text-gray-405 font-mono">Password: {userIdx.password || 'password'}</div>
                      </td>
                      <td className="p-3">
                        <div className="text-[10.5px] text-gray-600 italic">"{userIdx.securityAnswer || 'Yuki'}"</div>
                        <div className="text-[8.5px] text-gray-400 font-sans tracking-wide uppercase">{userIdx.securityQuestion}</div>
                      </td>
                      <td className="p-3">
                        <span className="text-[10.5px] font-bold text-[#FF5D8F] bg-pink-50 px-2.5 py-1 rounded-full">
                          {userIdx.suite || 'Free Tier'}
                        </span>
                      </td>
                      <td className="p-3 text-right">
                        <select
                          value={userIdx.suite || 'Free Tier'}
                          onChange={(e) => handleUpdateUserSuite(userIdx.email, e.target.value)}
                          className="bg-white border-2 border-[#FFD1DC] rounded-xl px-2 py-1 text-xs text-gray-700 font-sans font-medium focus:outline-none focus:ring-1 focus:ring-[#FF5D8F]"
                        >
                          <option value="Free Tier">Free Tier</option>
                          <option value="Monthly Pro Suite (₱79)">Monthly Pro Suite (₱79)</option>
                          <option value="Monthly Clinical Suite (₱149)">Monthly Clinical Suite (₱149)</option>
                          <option value="Lifetime Access (₱249)">Lifetime Access (₱249)</option>
                        </select>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab C: Post Board Announcements */}
      {adminTab === 'announcements' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Announcement Creator */}
          <div className="bg-white p-5 rounded-3xl border-2 border-[#FFD1DC] shadow-xs space-y-4 lg:col-span-1">
            <h3 className="font-display font-bold text-xs text-[#2C1E43]">
              📢 Publish Active Board Notice
            </h3>
            <form onSubmit={handlePostAnnouncement} className="space-y-4">
              <div>
                <label className="text-[9.5px] text-[#FF4D6D] font-bold uppercase tracking-wider block mb-1">
                  Announcement Tag
                </label>
                <select
                  value={annTag}
                  onChange={(e) => setAnnTag(e.target.value)}
                  className="w-full bg-white border-2 border-[#FFD1DC] rounded-xl px-2.5 py-1.5 text-xs text-gray-700"
                >
                  <option value="Review Notice">👨‍🏫 Review Notice</option>
                  <option value="System Update">💻 System Update</option>
                  <option value="PRC Board Alert">⚖️ PRC Board Alert</option>
                  <option value="VIP Access unlocked">👑 VIP Access Unlocked</option>
                </select>
              </div>

              <div>
                <label className="text-[9.5px] text-[#FF4D6D] font-bold uppercase tracking-wider block mb-1">
                  Headline Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Schedule for Clinical Cases review..."
                  value={annTitle}
                  onChange={(e) => setAnnTitle(e.target.value)}
                  className="w-full bg-white border-2 border-[#FFD1DC] rounded-xl px-3 py-1.5 text-xs text-gray-805"
                />
              </div>

              <div>
                <label className="text-[9.5px] text-[#FF4D6D] font-bold uppercase tracking-wider block mb-1">
                  Message Content
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Input detailed explanation coordinates..."
                  value={annContent}
                  onChange={(e) => setAnnContent(e.target.value)}
                  className="w-full bg-white border-2 border-[#FFD1DC] rounded-xl px-3 py-1.5 text-xs text-gray-805 font-sans"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#FF5D8F] hover:bg-[#FF4D6D] border-b-4 border-[#D94C72] active:border-b-0 text-white font-display font-semibold text-xs py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
              >
                <Megaphone className="w-4 h-4 shrink-0" /> Publish Announcement
              </button>
            </form>
          </div>

          {/* Active Announcements List */}
          <div className="bg-white p-5 rounded-3xl border-2 border-[#FFD1DC] shadow-xs space-y-4 lg:col-span-2">
            <h3 className="font-display font-bold text-xs text-[#2C1E43]">
              📋 Active Student Board Announcements ({announcements.length})
            </h3>

            {announcements.length === 0 ? (
              <div className="p-8 text-center bg-gray-50 rounded-2xl text-xs text-gray-400">
                No custom announcements posted yet. Submit the form to publish your first board alert!
              </div>
            ) : (
              <div className="space-y-3">
                {announcements.map((ann) => (
                  <div key={ann.id} className="p-4 rounded-2xl border border-[#FFD1DC] bg-[#FFF9EE]/40 relative space-y-1">
                    <div className="absolute right-3 top-3">
                      <button
                        onClick={() => handleDeleteAnnouncement(ann.id)}
                        className="p-1 hover:bg-pink-100 rounded text-red-500 cursor-pointer"
                        title="Delete Announcement"
                      >
                        <Trash className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[9px] font-bold uppercase tracking-wide bg-amber-100 text-amber-805 px-2 py-0.5 rounded-full">
                        {ann.tag}
                      </span>
                      <span className="text-[9px] font-mono text-gray-405 font-semibold">
                        {new Date(ann.createdAt).toLocaleString()}
                      </span>
                    </div>

                    <h4 className="text-xs font-display font-bold text-[#2C1E43] pt-1">{ann.title}</h4>
                    <p className="text-[11px] text-gray-600 leading-relaxed font-sans whitespace-pre-wrap">{ann.content}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab D: Student Help & Feedback Inquiries */}
      {adminTab === 'tickets' && (
        <div className="bg-white p-5 rounded-3xl border-2 border-[#FFD1DC] shadow-xs space-y-4">
          <div className="border-b border-[#FFE3E8] pb-2">
            <h3 className="font-display font-bold text-[#2C1E43] text-xs">
              💬 Submitted Platform Inquiries & Feedbacks
            </h3>
            <p className="text-[10px] text-gray-500 mt-0.5">Address student inquiries inline; status changes automatically upon submit</p>
          </div>

          {tickets.length === 0 ? (
            <div className="p-8 text-center bg-gray-50 rounded-2xl text-xs text-gray-400 space-y-1">
              <p>No student feedback/ticket submissions have been filed yet.</p>
              <p className="text-[10px] text-gray-400">Submit a support ticket in the Support Help Desk page to see it appear active here!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {tickets.map((tk) => (
                <div key={tk.id} className="p-4 rounded-2xl border-2 border-[#FFD1DC] bg-white space-y-3">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-pink-50 pb-2">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-violet-800 bg-violet-100/70 px-2 py-0.5 rounded-full mr-2">
                        Sender: {tk.email}
                      </span>
                      <span className="text-[9px] text-gray-400 font-mono">
                        {new Date(tk.createdAt).toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                        tk.status === 'addressed' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-805'
                      }`}>
                        {tk.status === 'addressed' ? 'Addressed ✓' : 'Pending Review'}
                      </span>
                      <button
                        onClick={() => handleDeleteTicket(tk.id)}
                        className="text-gray-400 hover:text-rose-500 transition-colors p-1"
                        title="Delete ticket"
                      >
                        <Trash className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1 text-left">
                    <h4 className="text-xs font-display font-bold text-[#2C1E43]">{tk.subject}</h4>
                    <p className="text-[11px] text-gray-600 leading-relaxed font-sans bg-gray-50 p-2.5 rounded-lg border border-gray-100 font-medium">
                      {tk.body}
                    </p>
                  </div>

                  {/* Reply section */}
                  <div className="pt-2 border-t border-dashed border-[#FFE3E8] space-y-2.5">
                    {tk.status === 'addressed' ? (
                      <div className="p-3 bg-emerald-50 text-emerald-800 text-[10.5px] rounded-xl border border-emerald-150">
                        <strong className="block text-[10px] uppercase font-bold text-emerald-700 mb-0.5">✓ Inline Response Sent:</strong>
                        <p className="italic font-sans">"{tk.response}"</p>
                        <span className="text-[8.5px] text-emerald-600 block mt-1 font-mono">Dispatched at: {new Date(tk.addressedAt).toLocaleString()}</span>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <label className="text-[9.5px] text-[#2C1E43] font-bold uppercase block">
                          Provide Inline Responder Answer:
                        </label>
                        <div className="flex gap-2">
                          <textarea
                            rows={2}
                            placeholder="Type response coordinate to dispatch instantly..."
                            value={ticketReplies[tk.id] || ''}
                            onChange={(e) => setTicketReplies({ ...ticketReplies, [tk.id]: e.target.value })}
                            className="flex-1 bg-white border-2 border-[#FFD1DC] rounded-xl px-3 py-1.5 text-xs text-gray-800 font-sans focus:outline-none focus:ring-1 focus:ring-[#FF5D8F]"
                          />
                          <button
                            onClick={() => handleAddressTicketSubmit(tk.id)}
                            className="bg-[#FF5D8F] hover:bg-[#FF4D6D] text-white px-4 py-2 rounded-xl text-xs font-display font-bold flex items-center justify-center gap-1 shadow-sm cursor-pointer"
                          >
                            <Send className="w-3 h-3" /> dispatch
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab E: Compiler Specs, Question Mocks (The original UI) */}
      {adminTab === 'content' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* Section A: Draft a simulated board question */}
          <div className="bg-white p-5 rounded-3xl border-2 border-[#FFD1DC] shadow-xs space-y-4">
            <h3 className="font-display font-bold text-xs text-[#2C1E43] pb-2 border-b-2 border-dashed border-[#FFE3E8] flex items-center gap-1.5">
              <span>📝 Compile Board Exam Question</span>
            </h3>

            <form onSubmit={handleAddQuestion} className="space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[9px] text-[#FF4D6D] font-bold uppercase tracking-wider block mb-1">Subject Paper</label>
                  <select
                    value={qSubject}
                    onChange={(e: any) => setQSubject(e.target.value)}
                    className="w-full bg-white border-2 border-[#FFD1DC] rounded-xl px-2.5 py-1.5 text-xs text-gray-700"
                  >
                    <option value="abnormal">🧠 Abnormal Psych</option>
                    <option value="assessment">📐 Assessment (Psychometrics)</option>
                    <option value="counseling">☕ Counseling / Therapy</option>
                    <option value="clinical">👤 Theories of Personality</option>
                  </select>
                </div>

                <div>
                  <label className="text-[9px] text-[#FF4D6D] font-bold uppercase tracking-wider block mb-1">Correct Option Index</label>
                  <select
                    value={qCorrectIndex}
                    onChange={(e) => setQCorrectIndex(Number(e.target.value))}
                    className="w-full bg-white border-2 border-[#FFD1DC] rounded-xl px-2.5 py-1.5 text-xs text-gray-700"
                  >
                    <option value="0">Option A</option>
                    <option value="1">Option B</option>
                    <option value="2">Option C</option>
                    <option value="3">Option D</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[9px] text-[#FF4D6D] font-bold uppercase tracking-wider block mb-1">Question prompt</label>
                <textarea
                  required
                  rows={2}
                  placeholder="e.g. Under Carl Rogers' model, incongruence occurs due to what primary mismatch?"
                  value={qQuestion}
                  onChange={(e) => setQQuestion(e.target.value)}
                  className="w-full bg-white border-2 border-[#FFD1DC] rounded-xl px-3 py-1.5 text-xs text-gray-805"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="text-[9px] text-gray-400 font-bold uppercase block mb-0.5">Option A</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Self-image and ideal self mismatch"
                    value={qOptA}
                    onChange={(e) => setQOptA(e.target.value)}
                    className="w-full bg-white border border-[#FFD1DC] rounded-xl px-2.5 py-1 text-xs text-gray-805"
                  />
                </div>

                <div>
                  <label className="text-[9px] text-gray-400 font-bold uppercase block mb-0.5">Option B</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Id and Super-ego conflict"
                    value={qOptB}
                    onChange={(e) => setQOptB(e.target.value)}
                    className="w-full bg-white border border-[#FFD1DC] rounded-xl px-2.5 py-1 text-xs text-gray-805"
                  />
                </div>

                <div>
                  <label className="text-[9px] text-gray-400 font-bold uppercase block mb-0.5">Option C</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Unconscious defense fatigue"
                    value={qOptC}
                    onChange={(e) => setQOptC(e.target.value)}
                    className="w-full bg-white border border-[#FFD1DC] rounded-xl px-2.5 py-1 text-xs text-gray-805"
                  />
                </div>

                <div>
                  <label className="text-[9px] text-gray-400 font-bold uppercase block mb-0.5">Option D</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Failure of unconditional positive regard"
                    value={qOptD}
                    onChange={(e) => setQOptD(e.target.value)}
                    className="w-full bg-white border border-[#FFD1DC] rounded-xl px-2.5 py-1 text-xs text-gray-805"
                  />
                </div>
              </div>

              <div>
                <label className="text-[9px] text-[#FF4D6D] font-bold uppercase tracking-wider block mb-1">Explanation</label>
                <input
                  type="text"
                  placeholder="Diagnostic explanation for feedback..."
                  value={qExplanation}
                  onChange={(e) => setQExplanation(e.target.value)}
                  className="w-full bg-white border-2 border-[#FFD1DC] rounded-xl px-3 py-1.5 text-xs text-gray-805"
                />
              </div>

              <div>
                <label className="text-[9px] text-gray-400 font-bold block mb-1">Reference source</label>
                <input
                  type="text"
                  placeholder="e.g. Rogers, C. (1951). Client-Centered Therapy..."
                  value={qReference}
                  onChange={(e) => setQReference(e.target.value)}
                  className="w-full bg-white border-2 border-[#FFD1DC] rounded-xl px-2.5 py-1.5 text-xs text-gray-805"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#FF5D8F] hover:bg-[#FF4D6D] border-b-4 border-[#D94C72] active:border-b-0 text-white font-display font-semibold text-xs py-2 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" /> Save Board Question
              </button>
            </form>
          </div>

          {/* Section B: Draft a clinical vignette */}
          <div className="bg-white p-5 rounded-3xl border-2 border-[#FFD1DC] shadow-xs space-y-4">
            <h3 className="font-display font-bold text-xs text-[#2C1E43] pb-2 border-b-2 border-dashed border-[#FFE3E8] flex items-center gap-1.5">
              <span>🔬 Create Diagnostic Case Vignette</span>
            </h3>

            <form onSubmit={handleAddVignette} className="space-y-3.5">
              <div className="grid grid-cols-3 gap-2">
                <div className="col-span-2">
                  <label className="text-[9px] text-[#FF4D6D] font-bold uppercase tracking-wider block mb-1">Vignette Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Case of Persistent Sadness"
                    value={vTitle}
                    onChange={(e) => setVTitle(e.target.value)}
                    className="w-full bg-white border-2 border-[#FFD1DC] rounded-xl px-3 py-1 text-xs text-gray-850"
                  />
                </div>

                <div>
                  <label className="text-[9px] text-gray-400 font-bold block mb-1">Demographics (Gender/Age)</label>
                  <div className="flex gap-1">
                    <input
                      type="number"
                      value={vAge}
                      onChange={(e) => setVAge(Number(e.target.value))}
                      className="w-12 bg-white border border-[#FFD1DC] rounded-xl py-1 text-center font-mono text-xs"
                    />
                    <input
                      type="text"
                      value={vGender}
                      onChange={(e) => setVGender(e.target.value)}
                      className="w-12 bg-white border border-[#FFD1DC] rounded-xl py-1 text-center text-xs"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="text-[9px] text-[#FF4D6D] font-bold uppercase tracking-wider block mb-1">Presenting Problems</label>
                <input
                  type="text"
                  required
                  placeholder="Presenting problems summary..."
                  value={vProblems}
                  onChange={(e) => setVProblems(e.target.value)}
                  className="w-full bg-white border-2 border-[#FFD1DC] rounded-xl px-3 py-1.5 text-xs text-gray-805"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="text-[9px] text-gray-400 font-bold block mb-0.5">History of present illness</label>
                  <textarea
                    rows={2}
                    placeholder="Illness course timeline..."
                    value={vHistory}
                    onChange={(e) => setVHistory(e.target.value)}
                    className="w-full bg-white border border-[#FFD1DC] rounded-xl px-2.5 py-1 text-xs text-gray-805"
                  />
                </div>

                <div>
                  <label className="text-[9px] text-gray-400 font-bold block mb-0.5">Mental Status Examination (MSE)</label>
                  <textarea
                    rows={2}
                    placeholder="MSE indicators..."
                    value={vMse}
                    onChange={(e) => setVMse(e.target.value)}
                    className="w-full bg-white border border-[#FFD1DC] rounded-xl px-2.5 py-1 text-xs text-gray-805"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="text-[9px] text-[#FF4D6D] font-bold uppercase block mb-0.5">Expected Diagnosis</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Persistent Depressive Disorder (Dysthymia)"
                    value={vDiagnosis}
                    onChange={(e) => setVDiagnosis(e.target.value)}
                    className="w-full bg-white border border-[#FFD1DC] rounded-xl px-2.5 py-1 text-xs text-gray-850 font-semibold"
                  />
                </div>

                <div>
                  <label className="text-[9px] text-gray-400 font-bold block mb-0.5">Interventions (Comma separated)</label>
                  <input
                    type="text"
                    placeholder="e.g. CBT, Family therapy"
                    value={vInterventions}
                    onChange={(e) => setVInterventions(e.target.value)}
                    className="w-full bg-white border border-[#FFD1DC] rounded-xl px-2.5 py-1 text-xs text-gray-850"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#FF5D8F] hover:bg-[#FF4D6D] border-b-4 border-[#D94C72] active:border-b-0 text-white font-display font-semibold text-xs py-2 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" /> Save Vignette Case File
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
