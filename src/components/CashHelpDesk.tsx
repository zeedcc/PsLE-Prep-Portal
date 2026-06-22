import React, { useState } from 'react';
import { HelpCircle, PhoneCall, Sparkles, Send, ShieldCheck, Heart, Landmark } from 'lucide-react';

export default function CashHelpDesk() {
  const [receiverPhone] = useState('09763333248');
  const [receiverName] = useState('DEDC');
  const [userGcashNum, setUserGcashNum] = useState('');
  const [referenceNum, setReferenceNum] = useState('');
  const [amount, setAmount] = useState('149'); // Default to clinical suite amount
  const [senderName, setSenderName] = useState('');
  const [chosenSuite, setChosenSuite] = useState('Monthly Clinical Suite (₱149)');
  const [isTransacting, setIsTransacting] = useState(false);
  const [transactionSuccess, setTransactionSuccess] = useState(false);
  const [submittedTx, setSubmittedTx] = useState<any>(null);

  // Help desk state
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketBody, setTicketBody] = useState('');
  const [isSendingTicket, setIsSendingTicket] = useState(false);
  const [ticketSent, setTicketSent] = useState(false);

  const handleGCashSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || Number(amount) <= 0 || !userGcashNum || !referenceNum || !chosenSuite) {
      alert('Please fill out all required fields, including your sender GCash number, chosen suite, exact amount, and transaction reference number.');
      return;
    }

    setIsTransacting(true);
    setTimeout(() => {
      setIsTransacting(false);
      setTransactionSuccess(true);
      const userEmail = localStorage.getItem('yuki_user_email') || 'niszelmariedizondelacruz@gmail.com';
      const newTx = {
        id: `tx-${Date.now()}`,
        email: userEmail,
        userGcashNum,
        referenceNum,
        amount,
        chosenSuite,
        senderName: senderName || 'Anonymous Scholar',
        status: 'pending',
        createdAt: new Date().toISOString()
      };
      setSubmittedTx(newTx);

      try {
        const stored = localStorage.getItem('yuki_gcash_transactions');
        const transactions = stored ? JSON.parse(stored) : [];
        transactions.push(newTx);
        localStorage.setItem('yuki_gcash_transactions', JSON.stringify(transactions));
      } catch (err) {
        console.error('Error saving transaction', err);
      }

      alert(`GCash verification submitted! DEDC will review Reference: ${referenceNum} to activate your ${chosenSuite}. Thank you for supporting BoardPassPH! 🐾💖`);
    }, 1500);
  };

  const handleSendTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketSubject || !ticketBody) return;

    setIsSendingTicket(true);
    setTimeout(() => {
      setIsSendingTicket(false);
      setTicketSent(true);

      const userEmail = localStorage.getItem('yuki_user_email') || 'niszelmariedizondelacruz@gmail.com';
      const newTicket = {
        id: `ticket-${Date.now()}`,
        email: userEmail,
        subject: ticketSubject,
        body: ticketBody,
        status: 'pending',
        response: '',
        createdAt: new Date().toISOString()
      };

      try {
        const stored = localStorage.getItem('yuki_help_tickets');
        const tickets = stored ? JSON.parse(stored) : [];
        tickets.push(newTicket);
        localStorage.setItem('yuki_help_tickets', JSON.stringify(tickets));
      } catch (err) {
        console.error('Error saving help ticket', err);
      }

      setTicketSubject('');
      setTicketBody('');
      alert('Help desk ticket submitted successfully! DEDC will review your feedback in the Curriculum Admin panel. check back shortly!');
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Intro Header */}
      <div className="bg-gradient-to-br from-[#FFF5F7] to-[#FFE3E8] p-6 rounded-3xl border-2 border-[#FFD1DC] flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative">
        <div className="absolute right-4 top-2 text-2xl select-none opacity-40">📲💡</div>
        <div>
          <span className="text-[#FF4D6D] uppercase tracking-widest text-[9px] font-bold py-1 px-2.5 rounded-full bg-white/70 inline-block">
            Support Desk
          </span>
          <h2 className="text-xl font-display font-semibold text-[#2C1E43] mt-2 flex items-center gap-2">
            GCash Support & Clinical Help Desk 📞🌸
          </h2>
          <p className="text-xs text-pink-950/80 mt-1 max-w-xl leading-relaxed">
            Directly connect with BoardPassPH coordinates. Submit technical review issues or simulate digital donations to expand server bandwidth.
          </p>
        </div>
      </div>

      {/* Comparative Pricing Suite Tier Matrix */}
      <div className="bg-white rounded-3xl border-2 border-[#FFD1DC] p-5 md:p-6 shadow-xs space-y-6">
        <div className="text-center md:text-left">
          <h3 className="font-display font-bold text-sm text-[#2C1E43] flex items-center justify-center md:justify-start gap-1.5">
            <span>Access Tier & Premium Review Matrix</span>
            <Sparkles className="w-4 h-4 text-[#FF5D8F] animate-pulse" />
          </h3>
          <p className="text-[11px] text-gray-500 mt-1 max-w-2xl leading-relaxed">
            Choose a suitable access plan below to support server scalability and unlock advanced board preparation capabilities. Click any premium tier button to automatically prepare your GCash simulator below.
          </p>
        </div>

        {/* Bento Grid Tier Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Free Tier */}
          <div className="bg-[#FFF8F9] rounded-2xl border border-gray-200 p-4 flex flex-col justify-between transition-all hover:shadow-xs">
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <span className="text-[8.5px] font-bold text-gray-500 uppercase tracking-wider bg-gray-100 px-2 py-0.5 rounded-full">
                  Free Core
                </span>
                <span className="text-[10px] text-gray-400 font-bold">Standard</span>
              </div>
              <div>
                <h4 className="text-xs font-display font-extrabold text-[#2C1E43]">Free Tier</h4>
                <div className="mt-1 flex items-baseline gap-0.5">
                  <span className="text-lg font-black font-display text-gray-800">₱0</span>
                  <span className="text-[10px] text-gray-400 font-medium">/ forever</span>
                </div>
              </div>
              <ul className="text-[10.5px] text-gray-650 space-y-1.5 pt-2.5 border-t border-dashed border-gray-200">
                <li className="flex items-center gap-1.5 text-gray-650">
                  <span className="text-emerald-500 font-bold text-xs">✓</span> Standard Practice Feed
                </li>
                <li className="flex items-center gap-1.5 text-gray-650">
                  <span className="text-emerald-500 font-bold text-xs">✓</span> Basic Study Notebook
                </li>
                <li className="flex items-center gap-1.5 text-gray-400 line-through">
                  <span>✗</span> Advanced Mnemonics
                </li>
                <li className="flex items-center gap-1.5 text-gray-400 line-through">
                  <span>✗</span> Companion Evaluator
                </li>
              </ul>
            </div>
            <button
              type="button"
              disabled
              className="mt-4 w-full bg-gray-100 text-gray-400 font-display font-bold text-[10px] py-1.5 rounded-xl cursor-not-allowed text-center"
            >
              Default Active
            </button>
          </div>

          {/* Monthly Pro Suite */}
          <div className="bg-white rounded-2xl border-2 border-pink-100 p-4 flex flex-col justify-between transition-all hover:shadow-sm hover:border-pink-200 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-[#FFD1DC] text-pink-700 font-bold text-[8px] px-2 py-0.5 rounded-bl-xl tracking-wider uppercase">
              Popular
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <span className="text-[8.5px] font-bold text-pink-700 uppercase tracking-wider bg-[#FFEBF0] px-2 py-0.5 rounded-full">
                  Monthly Pro
                </span>
                <span className="text-[10px] text-pink-500 font-bold">Reviewer</span>
              </div>
              <div>
                <h4 className="text-xs font-display font-extrabold text-[#2C1E43]">Pro Suite</h4>
                <div className="mt-1 flex items-baseline gap-0.5">
                  <span className="text-lg font-black font-display text-[#FF5D8F]">₱79</span>
                  <span className="text-[10px] text-[#FF5D8F] font-bold">/ month</span>
                </div>
              </div>
              <ul className="text-[10.5px] text-gray-650 space-y-1.5 pt-2.5 border-t border-dashed border-[#FFE3E8]">
                <li className="flex items-center gap-1.5 text-gray-650">
                  <span className="text-emerald-500 font-bold text-xs">✓</span> Space-Repetition Feed
                </li>
                <li className="flex items-center gap-1.5 text-gray-650">
                  <span className="text-emerald-500 font-bold text-xs">✓</span> Mnemonic Engines
                </li>
                <li className="flex items-center gap-1.5 text-pink-750 font-bold">
                  <span className="text-emerald-500 font-bold text-xs">✓</span> Uncapped Pinned Notes
                </li>
                <li className="flex items-center gap-1.5 text-gray-400 line-through">
                  <span>✗</span> Clinical Evaluator
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => {
                setAmount('79');
                setChosenSuite('Monthly Pro Suite (₱79)');
                alert('Monthly Pro Suite (₱79) selected! Scroll to GCash form to proceed.');
              }}
              className="mt-4 w-full bg-[#FFEBF0] hover:bg-[#FFD1DC] text-[#FF5D8F] font-display font-bold text-[10.5px] py-1.5 rounded-xl transition-all cursor-pointer text-center"
            >
              Select Tier (₱79)
            </button>
          </div>

          {/* Monthly Clinical Suite */}
          <div className="bg-white rounded-2xl border-2 border-violet-100 p-4 flex flex-col justify-between transition-all hover:shadow-sm hover:border-violet-200 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-violet-100 text-violet-700 font-bold text-[8px] px-2 py-0.5 rounded-bl-xl tracking-wider uppercase">
              Best Diagnostic
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <span className="text-[8.5px] font-bold text-violet-700 uppercase tracking-wider bg-violet-50 px-2 py-0.5 rounded-full">
                  Monthly Clinical
                </span>
                <span className="text-[10px] text-violet-500 font-bold">Clinical</span>
              </div>
              <div>
                <h4 className="text-xs font-display font-extrabold text-[#2C1E43]">Clinical Suite</h4>
                <div className="mt-1 flex items-baseline gap-0.5">
                  <span className="text-lg font-black font-display text-violet-650">₱149</span>
                  <span className="text-[10px] text-violet-650 font-bold">/ month</span>
                </div>
              </div>
              <ul className="text-[10.5px] text-gray-650 space-y-1.5 pt-2.5 border-t border-dashed border-violet-100">
                <li className="flex items-center gap-1.5 text-gray-650">
                  <span className="text-emerald-500 font-bold text-xs">✓</span> All Pro features included
                </li>
                <li className="flex items-center gap-1.5 text-gray-650 font-semibold">
                  <span className="text-emerald-500 font-bold text-xs">✓</span> Vignette Transcripts
                </li>
                <li className="flex items-center gap-1.5 text-gray-650">
                  <span className="text-emerald-500 font-bold text-xs">✓</span> Companion Evaluators
                </li>
                <li className="flex items-center gap-1.5 text-gray-650">
                  <span className="text-emerald-500 font-bold text-xs">✓</span> Passing Target (75% avg)
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => {
                setAmount('149');
                setChosenSuite('Monthly Clinical Suite (₱149)');
                alert('Monthly Clinical Suite (₱149) selected! Scroll to GCash form to proceed.');
              }}
              className="mt-4 w-full bg-violet-50 hover:bg-violet-100 text-violet-600 font-display font-bold text-[10.5px] py-1.5 rounded-xl transition-all cursor-pointer text-center"
            >
              Select Tier (₱149)
            </button>
          </div>

          {/* Lifetime Access */}
          <div className="bg-gradient-to-br from-[#FFF8FA] via-white to-[#FFECF2] rounded-2xl border-2 border-[#FFD1DC] p-4 flex flex-col justify-between transition-all hover:shadow-md relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-[#FF5D8F] text-white font-extrabold text-[8px] px-2 py-0.5 rounded-bl-xl tracking-wider uppercase">
              Full Access
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <span className="text-[8.5px] font-bold text-white bg-[#FF5D8F] uppercase tracking-wider px-2 py-0.5 rounded-full">
                  Lifetime Bundle
                </span>
                <span className="text-[10px] text-pink-600 font-bold">Infinity</span>
              </div>
              <div>
                <h4 className="text-xs font-display font-extrabold text-[#2C1E43]">Lifetime Access</h4>
                <div className="mt-1 flex items-baseline gap-0.5">
                  <span className="text-lg font-black font-display text-pink-700">₱249</span>
                  <span className="text-[9.5px] text-pink-500 font-bold">one-time payment</span>
                </div>
              </div>
              <ul className="text-[10.5px] text-gray-650 space-y-1.5 pt-2.5 border-t border-dashed border-[#FFC2D1]">
                <li className="flex items-center gap-1.5 text-gray-650 font-bold text-[#2C1E43]">
                  <span className="text-emerald-500 font-bold text-xs">✓</span> Unlimited Lifetime Access
                </li>
                <li className="flex items-center gap-1.5 text-[#FF4D6D] font-bold font-sans">
                  <span className="text-emerald-500 font-bold text-xs">✓</span> All Future Board Modules
                </li>
                <li className="flex items-center gap-1.5 text-gray-650">
                  <span className="text-emerald-500 font-bold text-xs">✓</span> Permanent Saved Notebooks
                </li>
                <li className="flex items-center gap-1.5 text-gray-650">
                  <span className="text-emerald-500 font-bold text-xs">✓</span> Premium GCash VIP queue
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => {
                setAmount('249');
                setChosenSuite('Lifetime Access (₱249)');
                alert('Lifetime Access (₱249) selected! Scroll to GCash form to proceed.');
              }}
              className="mt-4 w-full bg-[#FF5D8F] hover:bg-[#FF4D6D] text-white font-display font-bold text-[10.5px] py-1.5 rounded-xl transition-all cursor-pointer text-center shadow-xs border-b-2 border-pink-700"
            >
              Select Tier (₱249)
            </button>
          </div>
        </div>

        {/* Desktop Comparative Matrix Table */}
        <div className="overflow-x-auto pt-3 border-t border-gray-100 hidden md:block">
          <table className="w-full text-left border-collapse text-[10.5px]">
            <thead>
              <tr className="border-b border-gray-200 text-gray-400 font-bold uppercase tracking-wider text-[8.5px]">
                <th className="py-2.5 pb-1">Features comparison</th>
                <th className="py-2.5 pb-1 text-center w-24">Free Tier</th>
                <th className="py-2.5 pb-1 text-center w-28 text-pink-700">Monthly Pro (₱79)</th>
                <th className="py-2.5 pb-1 text-center w-32 text-violet-700">Clinical Suite (₱149)</th>
                <th className="py-2.5 pb-1 text-center w-28 text-pink-800">Lifetime (₱249)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700 font-sans">
              <tr>
                <td className="py-2.5 text-gray-800 font-semibold">Tutor Engine</td>
                <td className="py-2.5 text-center text-gray-500">Standard Yuki AI</td>
                <td className="py-2.5 text-center text-gray-700">Space-Rep & Mnemonics</td>
                <td className="py-2.5 text-center font-medium text-violet-700">Diagnostic Case Vignettes</td>
                <td className="py-2.5 text-center font-bold text-pink-600">All Modules Unlocked</td>
              </tr>
              <tr>
                <td className="py-2.5 text-gray-800 font-semibold">Study Notebooks</td>
                <td className="py-2.5 text-center text-gray-500">Up to 3 Pinned Note files</td>
                <td className="py-2.5 text-center text-gray-700">Unlimited Notebook Storage</td>
                <td className="py-2.5 text-center text-gray-700">Unlimited Notebook Storage</td>
                <td className="py-2.5 text-center font-bold text-pink-600">Lifetime Saved Vault</td>
              </tr>
              <tr>
                <td className="py-2.5 text-gray-800 font-semibold">Evaluation Transcripts</td>
                <td className="py-2.5 text-center text-gray-400">✗ Not available</td>
                <td className="py-2.5 text-center text-gray-400">✗ Not available</td>
                <td className="py-2.5 text-center text-emerald-600 font-semibold">✓ Double Sided Evaluation</td>
                <td className="py-2.5 text-center text-emerald-600 font-semibold">✓ Triple Sided & Lifetime Logs</td>
              </tr>
              <tr>
                <td className="py-2.5 text-gray-800 font-semibold">Passing Support Average</td>
                <td className="py-2.5 text-center text-gray-500">Base questions</td>
                <td className="py-2.5 text-center text-gray-600">Syllabi Aligned</td>
                <td className="py-2.5 text-center font-semibold text-[#2C1E43]">Aligned to 75% Target</td>
                <td className="py-2.5 text-center font-bold text-pink-800">Aligned + Advanced Mentorship</td>
              </tr>
              <tr>
                <td className="py-2.5 text-gray-800 font-semibold">Support Priority Queue</td>
                <td className="py-2.5 text-center text-gray-400">Standard Ticket</td>
                <td className="py-2.5 text-center text-gray-700">Priority Review</td>
                <td className="py-2.5 text-center text-gray-700">Priority Review</td>
                <td className="py-2.5 text-center font-bold text-pink-800">VIP Ticket Escalate (12H)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {/* Actual GCash Verification Block */}
        <div className="bg-white rounded-3xl border-2 border-[#FFD1DC] overflow-hidden shadow-xs">
          {/* Header Banner - Direct Receiver & Audit Receipt */}
          <div className="bg-gradient-to-r from-pink-500 to-[#FF4D6D] p-5 text-white flex justify-between items-center select-none border-b border-pink-600">
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-black font-sans uppercase tracking-widest">GCash</span>
              <span className="text-[10px] bg-white/20 text-white font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Active Receiver</span>
            </div>
            <span className="text-[10px] font-mono opacity-90">Secure Billing Channel</span>
          </div>

          <div className="p-5 md:p-6 space-y-4">
            {/* Direct Channel Details */}
            <div className="bg-[#FFF5F7] p-4 rounded-2xl border border-[#FFD1DC] text-center space-y-2">
              <p className="text-[9.5px] text-[#FF4D6D] font-bold uppercase tracking-widest">Official GCash Recipient Details</p>
              
              <div className="flex flex-col items-center justify-center gap-1">
                <div className="text-[10px] text-gray-500">Account Name</div>
                <h4 className="text-sm font-display font-black text-[#2C1E43] tracking-wide bg-white px-3 py-1 rounded-full shadow-xs border border-pink-50">
                  {receiverName}
                </h4>
              </div>

              <div className="flex flex-col items-center justify-center gap-1 mt-1.5">
                <div className="text-[10px] text-gray-500">GCash Send-To Mobile Number</div>
                <p className="text-base font-mono font-black text-[#FF5D8F] bg-white/90 py-1.5 px-4 rounded-xl border-2 border-[#FFD1DC]/80 inline-block tracking-widest shadow-xs">
                  {receiverPhone}
                </p>
              </div>

              <p className="text-[10.5px] text-gray-600 leading-snug max-w-sm mx-auto pt-1">
                Please transfer the amount corresponding to your suite via your GCash App to the target number above, then submit the details below for instant reviewer unlocking.
              </p>
            </div>

            {/* Receipt Verification Form */}
            <form onSubmit={handleGCashSubmit} className="space-y-4">
              <div>
                <label className="text-[9.5px] text-[#2C1E43] font-bold uppercase tracking-wider block mb-1">
                  Chosen Premium Suite <span className="text-red-500">*</span>
                </label>
                <select
                  required
                  value={chosenSuite}
                  onChange={(e) => {
                    const val = e.target.value;
                    setChosenSuite(val);
                    if (val.includes('79')) setAmount('79');
                    else if (val.includes('149')) setAmount('149');
                    else if (val.includes('249')) setAmount('249');
                  }}
                  className="w-full bg-white border-2 border-[#FFD1DC] rounded-xl px-3 py-2 text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#FF5D8F]/20 focus:border-[#FF5D8F] font-sans font-medium"
                >
                  <option value="Monthly Pro Suite (₱79)">Monthly Pro Suite (₱79)</option>
                  <option value="Monthly Clinical Suite (₱149)">Monthly Clinical Suite (₱149)</option>
                  <option value="Lifetime Access (₱249)">Lifetime Access (₱249)</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="text-[9.5px] text-[#2C1E43] font-bold uppercase tracking-wider block mb-1">
                    Your GCash Mobile <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 09171234567"
                    value={userGcashNum}
                    onChange={(e) => setUserGcashNum(e.target.value)}
                    className="w-full bg-white border-2 border-[#FFD1DC] rounded-xl px-3.5 py-2 text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#FF5D8F]/20 focus:border-[#FF5D8F] font-mono"
                  />
                </div>

                <div>
                  <label className="text-[9.5px] text-[#2C1E43] font-bold uppercase tracking-wider block mb-1">
                    13-Digit Reference No <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 5013xxxxxxxx"
                    value={referenceNum}
                    onChange={(e) => setReferenceNum(e.target.value)}
                    className="w-full bg-white border-2 border-[#FFD1DC] rounded-xl px-3.5 py-2 text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#FF5D8F]/20 focus:border-[#FF5D8F] font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[9.5px] text-[#2C1E43] font-bold uppercase tracking-wider block mb-1">
                    Exact Amount (PHP) <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-2 font-bold text-gray-400 text-xs">₱</span>
                    <input
                      type="number"
                      required
                      placeholder="e.g. 149"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full bg-white border-2 border-[#FFD1DC] rounded-xl px-3.5 py-2 pl-7 text-xs text-gray-850 focus:outline-none focus:ring-2 focus:ring-[#FF5D8F]/20 focus:border-[#FF5D8F] font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[9.5px] text-[#2C1E43] font-bold uppercase tracking-wider block mb-1">
                    Sender Name / Nickname
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Doc Alex"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    className="w-full bg-white border-2 border-[#FFD1DC] rounded-xl px-3 py-2 text-xs text-gray-850 focus:outline-none focus:ring-2 focus:ring-[#FF5D8F]/20 focus:border-[#FF5D8F]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#FF5D8F] hover:bg-[#FF4D6D] text-white font-sans font-bold text-xs py-2.5 rounded-2xl transition-all shadow-md cursor-pointer disabled:opacity-40 animate-pulse"
              >
                {isTransacting ? 'Auditing Receipt Sequence...' : 'Verify GCash Payment Receipt'}
              </button>
            </form>

            {transactionSuccess && submittedTx && (
              <div className="p-4 bg-[#EEF7F2] border border-[#C1E3D6] text-emerald-800 text-[10.5px] rounded-2xl flex flex-col gap-1.5 animate-fade-in font-sans">
                <div className="flex items-center gap-1.5 font-bold">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Proof of Payment Transmitted Successfully</span>
                </div>
                <div className="text-[10px] space-y-1 text-gray-700 font-mono mt-1 bg-white p-2.5 rounded-lg border border-emerald-100">
                  <div>• Sender Code: <span className="font-bold">{submittedTx.senderName}</span></div>
                  <div>• Sender GCash: <span className="font-bold">{submittedTx.userGcashNum}</span></div>
                  <div>• Chosen Plan: <span className="font-bold text-pink-700">{submittedTx.chosenSuite}</span></div>
                  <div>• Total Amount: <span className="font-bold text-[#2C1E43]">₱{submittedTx.amount}</span></div>
                  <div>• GCash Ref ID: <span className="font-bold text-violet-800">{submittedTx.referenceNum}</span></div>
                </div>
                <p className="text-[9.5px] text-emerald-700 font-medium leading-relaxed">
                  Your reference details have been locked under high priority. Our supervisor **DEDC** will verify this transaction. Your reviewer privileges will activate as soon as the reference sequence aligns in our dashboard logs! 🌻
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Support Help Ticket Filing Desk */}
        <div className="bg-white p-5 rounded-3xl border-2 border-[#FFD1DC] shadow-xs space-y-4">
          <h3 className="font-display font-semibold text-xs text-[#2C1E43] pb-2 border-b-2 border-dashed border-[#FFE3E8] flex items-center gap-1.5">
            <span>📞 Help Desk Tickets</span>
          </h3>

          <form onSubmit={handleSendTicket} className="space-y-3.5">
            <div>
              <label className="text-[9.5px] text-pink-700 font-bold uppercase tracking-wider block mb-1">
                Support Subject / Issue Type
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Requesting more theories of personality mock tests"
                value={ticketSubject}
                onChange={(e) => setTicketSubject(e.target.value)}
                className="w-full bg-white border-2 border-[#FFD1DC] rounded-xl px-3 py-2 text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#FF5D8F]"
              />
            </div>

            <div>
              <label className="text-[9.5px] text-pink-700 font-bold uppercase tracking-wider block mb-1">
                Explanation / Syllabus Inquiry
              </label>
              <textarea
                required
                rows={4}
                placeholder="Describe your server issues, custom vignette requests, or curriculum bugs..."
                value={ticketBody}
                onChange={(e) => setTicketBody(e.target.value)}
                className="w-full bg-white border-2 border-[#FFD1DC] rounded-xl px-3 py-2 text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#FF5D8F] font-sans"
              />
            </div>

            <button
              type="submit"
              disabled={isSendingTicket}
              className="w-full bg-[#FF5D8F] hover:bg-[#FF4D6D] border-b-4 border-[#D94C72] active:border-b-0 text-white py-2 rounded-2xl font-display font-semibold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40"
            >
              <Send className="w-3.5 h-3.5" /> Submit Help Ticket
            </button>
          </form>

          {ticketSent && (
            <div className="p-3 bg-[#EEF7F2] border border-[#C1E3D6] text-emerald-800 text-[10px] rounded-2xl flex gap-2 font-sans font-medium">
              <span>🦉</span>
              <p>Your ticket has been sent to the board support channel. We will assess the situation soon!</p>
            </div>
          )}

          {/* Past tickets accordion / list */}
          {(() => {
            const userEmail = localStorage.getItem('yuki_user_email') || 'niszelmariedizondelacruz@gmail.com';
            let past: any[] = [];
            try {
              const stored = localStorage.getItem('yuki_help_tickets');
              past = stored ? JSON.parse(stored) : [];
            } catch {}
            const myTickets = past.filter((t: any) => t.email && t.email.toLowerCase() === userEmail.toLowerCase());

            if (myTickets.length === 0) return null;

            return (
              <div className="pt-4 border-t border-dashed border-[#FFE3E8] space-y-3">
                <h4 className="text-[10px] text-[#2C1E43] font-bold uppercase tracking-wider">
                  My Support Tickets ({myTickets.length})
                </h4>
                <div className="space-y-2 max-h-56 overflow-y-auto">
                  {myTickets.map((tk: any) => (
                    <div key={tk.id} className="p-3 rounded-xl border border-[#FFD1DC] bg-pink-50/30 text-left space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold text-gray-800 font-sans line-clamp-1 flex-1 pr-2">
                          {tk.subject}
                        </span>
                        <span className={`text-[8px] font-bold uppercase px-1.5 py-0.5 rounded-full shrink-0 ${
                          tk.status === 'addressed' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {tk.status === 'addressed' ? 'Addressed ✓' : 'Pending Review'}
                        </span>
                      </div>
                      <p className="text-[10px] text-gray-600 font-sans break-words">{tk.body}</p>
                      {tk.response ? (
                        <div className="mt-1.5 p-2 bg-[#FFF5F7] border border-pink-100 rounded-lg text-[9.5px]">
                          <strong className="text-pink-700 block">DEDC Response:</strong>
                          <span className="text-gray-700 font-sans italic">{tk.response}</span>
                        </div>
                      ) : (
                        <p className="text-[8px] text-gray-400 italic font-mono pt-0.5">Submitted: {new Date(tk.createdAt).toLocaleDateString()}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  );
}
