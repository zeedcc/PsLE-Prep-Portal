import React, { useState } from 'react';
import { PSYCH_TEST_LIBRARY } from '../testData';
import { PsychTest } from '../types';
import { Info, Layers, CheckSquare, Sparkles, Search, CheckCircle } from 'lucide-react';

export default function TestLibrary() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [selectedTestId, setSelectedTestId] = useState<string>(PSYCH_TEST_LIBRARY[0].id);

  // Filter logic
  const filteredTests = PSYCH_TEST_LIBRARY.filter((test) => {
    const matchesSearch =
      test.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      test.acronym.toLowerCase().includes(searchTerm.toLowerCase()) ||
      test.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = selectedType === 'All' || test.type === selectedType;

    return matchesSearch && matchesType;
  });

  const activeTest = PSYCH_TEST_LIBRARY.find((t) => t.id === selectedTestId) || filteredTests[0] || PSYCH_TEST_LIBRARY[0];

  // Unique categories
  const categories = ['All', 'Objective Personality', 'Projective Personality', 'Cognitive/Intelligence', 'Neuropsychological', 'Vocational/Specialty'];

  const getTypeBadgeStyle = (type: string) => {
    switch (type) {
      case 'Objective Personality':
        return 'bg-violet-50 text-violet-700 border-violet-100';
      case 'Projective Personality':
        return 'bg-pink-50 text-pink-700 border-pink-100';
      case 'Cognitive/Intelligence':
        return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'Neuropsychological':
        return 'bg-sky-50 text-sky-700 border-[#C1E3D6]';
      case 'Vocational/Specialty':
        return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-100';
    }
  };

  return (
    <div className="space-y-6">
      {/* Intro header banner */}
      <div className="bg-gradient-to-br from-[#FFF5F7] to-[#FFE3E8] p-6 rounded-3xl border-2 border-[#FFD1DC] space-y-2 relative">
        <div className="absolute right-4 top-2 text-2xl select-none opacity-40">📓🗂️</div>
        <h2 className="text-xl font-display font-semibold text-[#2C1E43]">
          Clinical Test Encyclopedia Library
        </h2>
        <p className="text-xs text-pink-900/80 max-w-3xl leading-relaxed font-medium">
          Comprehensive search reference mapping for all major 51 psychometric instruments from both CHED Annex B and the Popular Tests required by the Professional Regulation Commission (PRC) Psychologist & Psychometrician Board.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left column: Search and list view of ALL tests */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white p-4 rounded-2xl border-2 border-[#FFD1DC] shadow-xs space-y-3">
            <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-pink-700/80 block">
              Search & Filter Catalogue
            </span>

            {/* Search Input */}
            <div className="relative">
              <span className="absolute left-3.5 top-2.5 text-gray-400">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                placeholder="Search test names, acronyms, details..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-50 border-2 border-pink-100/30 rounded-xl px-4 py-2 pl-9 text-xs text-gray-800 focus:outline-[#FF5D8F] focus:bg-white transition-all"
              />
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedType(cat)}
                  className={`px-2.5 py-1 rounded-full text-[9px] font-bold transition-all cursor-pointer border ${
                    selectedType === cat
                      ? 'bg-[#FF5D8F] text-white border-[#FF5D8F]'
                      : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {cat === 'Objective Personality' ? 'Objective' :
                   cat === 'Projective Personality' ? 'Projective' :
                   cat === 'Cognitive/Intelligence' ? 'IQ/Cognitive' :
                   cat === 'Neuropsychological' ? 'Neuro' :
                   cat === 'Vocational/Specialty' ? 'Vocational' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Core List of Tests */}
          <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
            {filteredTests.length === 0 ? (
              <div className="bg-white p-8 text-center rounded-2xl border-2 border-dashed border-[#FFD1DC] text-gray-400 text-xs">
                No psychometric instruments match your filters. Try search keywords.
              </div>
            ) : (
              filteredTests.map((test) => {
                const isSelected = test.id === selectedTestId;
                return (
                  <button
                    key={test.id}
                    onClick={() => {
                      setSelectedTestId(test.id);
                    }}
                    className={`w-full text-left p-3.5 rounded-2xl border-2 transition-all flex flex-col gap-1.5 cursor-pointer outline-none relative overflow-hidden ${
                      isSelected
                        ? 'bg-[#FFF5F7] border-[#FF5D8F] shadow-xs'
                        : 'bg-white border-[#FFE3E8] hover:border-[#FFBACF]'
                    }`}
                  >
                    <div className="flex justify-between items-start gap-2 w-full">
                      <span className="font-mono text-xs font-bold text-[#FF5D8F] bg-[#FFEBF0] px-2 py-0.5 rounded-md border border-[#FFBACF]/35 shrink-0">
                        {test.acronym}
                      </span>
                      <span className={`text-[8.5px] font-bold uppercase tracking-wider py-0.5 px-2 rounded-full border ${getTypeBadgeStyle(test.type)}`}>
                        {test.type === 'Objective Personality' ? 'Objective' :
                         test.type === 'Projective Personality' ? 'Projective' :
                         test.type === 'Cognitive/Intelligence' ? 'Cognitive/IQ' :
                         test.type === 'Neuropsychological' ? 'Neuro' :
                         test.type === 'Vocational/Specialty' ? 'Vocational' : test.type}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-xs text-[#2C1E43] line-clamp-1">
                        {test.name}
                      </h4>
                      <p className="text-[10px] text-gray-500 line-clamp-2 mt-0.5 leading-snug font-sans">
                        {test.description}
                      </p>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right column: Interactive specification sheet of the active item */}
        <div className="lg:col-span-7 bg-white rounded-3xl border-2 border-[#FFD1DC] shadow-sm p-6 space-y-5 animate-fade-in">
          <div className="flex justify-between items-start border-b border-[#FFE3E8] pb-4 gap-4">
            <div>
              <span className={`inline-block px-2.5 py-0.5 rounded-full text-[9px] font-extrabold tracking-wider border uppercase font-display ${getTypeBadgeStyle(activeTest.type)}`}>
                {activeTest.type}
              </span>
              <h3 className="text-base font-display font-bold text-[#2C1E43] mt-2.5 leading-snug">{activeTest.name}</h3>
              <p className="text-[10.5px] text-gray-400 mt-1">Official Licensure review reference details & scoring blueprints</p>
            </div>
            <div className={`p-4 rounded-2xl text-white font-mono font-black text-sm tracking-wide shadow-xs bg-gradient-to-br min-w-16 text-center ${
              activeTest.type === 'Objective Personality' ? 'from-[#9F8CB6] to-[#6D5D90]' :
              activeTest.type === 'Projective Personality' ? 'from-[#FF8DA1] to-[#FF4D6D]' :
              activeTest.type === 'Cognitive/Intelligence' ? 'from-[#FBC490] to-[#E99D50]' : 'from-[#99C5DC] to-[#6598B4]'
            }`}>
              {activeTest.acronym}
            </div>
          </div>

          <div className="space-y-4 text-xs">
            {/* Description card */}
            <div className="space-y-1.5 bg-[#FFF5F7] p-4 rounded-2xl border border-pink-100/60 leading-relaxed">
              <div className="flex items-center gap-1.5 text-[#FF4D6D] font-display font-semibold">
                <Info className="w-4 h-4" />
                <span>Diagnostic Specification</span>
              </div>
              <p className="text-gray-750 leading-relaxed text-[11px] font-sans">{activeTest.description}</p>
            </div>

            {/* Utility card */}
            <div className="space-y-1.5 bg-[#EEF7F2] p-4 rounded-2xl border border-emerald-100/60 leading-relaxed">
              <div className="flex items-center gap-1.5 text-[#52876D] font-display font-semibold">
                <CheckCircle className="w-4 h-4" />
                <span>Primary Clinical Assessment Utility</span>
              </div>
              <p className="text-gray-750 leading-relaxed text-[11px] font-sans">{activeTest.clinicalUtility}</p>
            </div>

            {/* Key scales list */}
            <div className="space-y-2.5 bg-[#F2EFFC] p-4 rounded-2xl border border-violet-100/60">
              <div className="flex items-center gap-1.5 text-[#6D5D90] font-display font-semibold">
                <Layers className="w-4 h-4" />
                <span>Essential Scales & Scoring Interpretation</span>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10.5px] text-gray-750 pt-1 font-sans">
                {activeTest.keyScales.map((scale, i) => (
                  <li key={i} className="flex gap-1.5 items-start">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6D5D90] shrink-0 mt-1.5" />
                    <span className="leading-snug">{scale}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Philippine Context */}
            {activeTest.phContextTip && (
              <div className="space-y-1.5 bg-[#FFF9EE] p-4 rounded-2xl border border-amber-100/60 leading-relaxed">
                <div className="flex items-center gap-1.5 text-amber-700 font-display font-semibold">
                  <Sparkles className="w-4 h-4 animate-pulse text-amber-600" />
                  <span>Philippine Psychological Review Context</span>
                </div>
                <p className="text-gray-750 leading-relaxed text-[11px] font-sans">{activeTest.phContextTip}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
