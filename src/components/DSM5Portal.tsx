import React, { useState } from 'react';
import { Search, Info, HelpCircle, Layers, Clipboard, ShieldAlert, Sparkles, Filter } from 'lucide-react';
import { DSM_DATA, DSMDisorder } from '../dsmData';

function parseClinicalGem(gemText: string) {
  const sections = {
    memoryTrick: '',
    onset: '',
    comorbidities: '',
    etiology: '',
    psychotherapy: '',
    pharmacotherapy: ''
  };

  if (!gemText) return sections;

  const memoryIndex = gemText.search(/💡\s*MEMORY\s*TRICK:?/i);
  const onsetIndex = gemText.search(/⏳\s*ONSET:?/i);
  const comorbiditiesIndex = gemText.search(/🤝\s*COMORBIDITIES:?/i);
  const etiologyIndex = gemText.search(/🧬\s*ETIOLOGY:?/i);
  const psychoIndex = gemText.search(/🗣️\s*PSYCHOTHERAPY:?/i);
  const pharmaIndex = gemText.search(/💊\s*PHARMACOTHERAPY:?/i);

  const indices = [
    { key: 'memoryTrick', index: memoryIndex },
    { key: 'onset', index: onsetIndex },
    { key: 'comorbidities', index: comorbiditiesIndex },
    { key: 'etiology', index: etiologyIndex },
    { key: 'psychotherapy', index: psychoIndex },
    { key: 'pharmacotherapy', index: pharmaIndex },
  ].filter(item => item.index !== -1).sort((a, b) => a.index - b.index);

  if (indices.length === 0) {
    sections.memoryTrick = gemText;
    return sections;
  }

  for (let i = 0; i < indices.length; i++) {
    const current = indices[i];
    const next = indices[i + 1];
    const start = current.index;
    const end = next ? next.index : gemText.length;
    let sectionText = gemText.slice(start, end).trim();

    // Clean up the prefix/headers from sectionText
    if (current.key === 'memoryTrick') sectionText = sectionText.replace(/💡\s*MEMORY\s*TRICK:?/gi, '');
    else if (current.key === 'onset') sectionText = sectionText.replace(/⏳\s*ONSET:?/gi, '');
    else if (current.key === 'comorbidities') sectionText = sectionText.replace(/🤝\s*COMORBIDITIES:?/gi, '');
    else if (current.key === 'etiology') sectionText = sectionText.replace(/🧬\s*ETIOLOGY:?/gi, '');
    else if (current.key === 'psychotherapy') sectionText = sectionText.replace(/🗣️\s*PSYCHOTHERAPY:?/gi, '');
    else if (current.key === 'pharmacotherapy') sectionText = sectionText.replace(/💊\s*PHARMACOTHERAPY:?/gi, '');

    sections[current.key as keyof typeof sections] = sectionText.trim();
  }

  return sections;
}

export default function DSM5Portal() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedDisorder, setSelectedDisorder] = useState<DSMDisorder | null>(null);

  const filteredDisorders = DSM_DATA.filter((dis) => {
    const matchesSearch =
      dis.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dis.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dis.criteriaSummary.some((c) => c.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCat = activeCategory === 'all' || dis.category === activeCategory;

    return matchesSearch && matchesCat;
  });

  const getCategoryThemeColors = (category: string) => {
    switch (category) {
      case 'Neurodevelopmental': return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Schizophrenia-Psychotic': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Anxiety-OCD-Trauma': return 'bg-sky-100 text-sky-850 border-sky-200';
      case 'Mood-Suicide': return 'bg-rose-100 text-rose-800 border-rose-200';
      case 'Personality-Clusters': return 'bg-violet-100 text-violet-800 border-violet-200';
      case 'Eating-Sleep': return 'bg-[#FFE2E2] text-pink-900 border-[#FFCCD5]';
      case 'Neurocognitive-Others': return 'bg-teal-100 text-teal-800 border-teal-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Sticky Banner */}
      <div className="bg-gradient-to-br from-[#FFF5F7] to-[#FFE3E8] p-6 rounded-3xl border-2 border-[#FFD1DC] flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative">
        <div className="absolute right-4 top-2 text-2xl select-none opacity-40">📖🧬</div>
        <div>
          <span className="text-[#FF4D6D] uppercase tracking-widest text-[9px] font-bold py-1 px-2.5 rounded-full bg-white/70 inline-block">
            Diagnostic Resource Portal
          </span>
          <h2 className="text-xl font-display font-semibold text-[#2C1E43] mt-2 flex items-center gap-2">
            DSM-5-TR Diagnostic Criteria Portal 🧠🔬
          </h2>
          <p className="text-xs text-pink-950/80 mt-1 max-w-xl leading-relaxed">
            Comprehensive reference database covering all disorders directly classified by DSM-5-TR spreadsheet tabs (Neurodevelopmental, Schizophrenia-Psychotic, Mood-Suicide, Anxiety-OCD-Trauma, Eating-Sleep, Personality-Clusters, and Neurocognitive-Others).
          </p>
        </div>
      </div>

      {/* Categories Horizontal Pills Bar */}
      <div className="flex flex-wrap gap-2 pb-1 overflow-x-auto text-[11px] font-display font-bold">
        {[
          { id: 'all', name: '🌍 Show All Disorders' },
          { id: 'Neurodevelopmental', name: '👶 Neurodevelopmental' },
          { id: 'Schizophrenia-Psychotic', name: '🔮 Schizophrenia Spectrum' },
          { id: 'Anxiety-OCD-Trauma', name: '⚡ Anxiety/Trauma/OCD' },
          { id: 'Mood-Suicide', name: '🩸 Mood Disorders' },
          { id: 'Personality-Clusters', name: '🎭 Personality Clusters' },
          { id: 'Eating-Sleep', name: '🍕 Eating/Sleep' },
          { id: 'Neurocognitive-Others', name: '🧠 Neurocognitive & Others' }
        ].map((tag) => (
          <button
            key={tag.id}
            onClick={() => setActiveCategory(tag.id)}
            className={`px-3 py-1.5 rounded-full border-2 transition-all cursor-pointer ${
              activeCategory === tag.id
                ? 'bg-[#FF5D8F] border-[#FFD1DC] text-white shadow-xs'
                : 'bg-white border-pink-150 text-[#2C1E43] hover:bg-pink-50'
            }`}
          >
            {tag.name}
          </button>
        ))}
      </div>

      {/* Search Bar */}
      <div className="relative">
        <input
          type="text"
          placeholder="Search disorders by billing code, criterion keywords, or differential exclusions..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-white border-2 border-[#FFD1DC] rounded-2xl px-4 py-2.5 pl-10 text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#FF5D8F]"
        />
        <Search className="absolute left-3.5 top-3 w-4.5 h-4.5 text-pink-300" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Search Results List */}
        <div className="lg:col-span-1 space-y-3 max-h-[36rem] overflow-y-auto pr-1">
          <h3 className="text-xs font-display font-bold text-[#2C1E43] px-1 flex justify-between">
            <span>Disorders ({filteredDisorders.length})</span>
            <span className="text-[10px] text-gray-400">Classified index</span>
          </h3>

          {filteredDisorders.length === 0 ? (
            <div className="bg-white rounded-2xl border border-dashed border-pink-200 p-6 text-center text-gray-400 space-y-1.5 text-xs">
              <p>No disorder matched your search coordinates.</p>
              <p className="text-[10px] text-pink-700 font-semibold cursor-pointer" onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}>
                Reset configuration filters &times;
              </p>
            </div>
          ) : (
            filteredDisorders.map((dis) => (
              <div
                key={dis.code}
                onClick={() => setSelectedDisorder(dis)}
                className={`p-3.5 rounded-2xl border-2 transition-all cursor-pointer text-left space-y-1 ${
                  selectedDisorder?.code === dis.code
                    ? 'bg-[#FFEBF0] border-[#FF5D8F] shadow-xs'
                    : 'bg-white border-pink-100 hover:border-pink-300'
                }`}
              >
                <div className="flex justify-between items-start gap-2">
                  <span className="text-[9px] font-mono font-bold text-gray-400">{dis.code}</span>
                  <span className={`text-[8.5px] uppercase tracking-wider px-2 py-0.5 rounded-full font-bold border ${getCategoryThemeColors(dis.category)}`}>
                    {dis.category.replace('-', ' ')}
                  </span>
                </div>
                <h4 className="font-display font-bold text-[#2C1E43] text-xs leading-tight">
                  {dis.name}
                </h4>
                <p className="text-[10px] text-gray-500 font-sans line-clamp-1">
                  ⏱️ {dis.durationRequired}
                </p>
              </div>
            ))
          )}
        </div>

        {/* Detailed disorder criteria and exclusions view panel */}
        <div className="lg:col-span-2">
          {selectedDisorder ? (
            <div className="bg-white p-6 rounded-3xl border-2 border-[#FFD1DC] shadow-xs space-y-5 animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b-2 border-dashed border-[#FFE3E8]">
                <div>
                  <span className="text-[10px] font-mono font-bold text-gray-500">ICD-10 / DSM-5 Identifier: {selectedDisorder.code}</span>
                  <h3 className="font-display font-bold text-base text-[#2C1E43] mt-0.5">
                    {selectedDisorder.name}
                  </h3>
                </div>
                <span className={`text-[10px] uppercase font-bold px-2.5 py-1 rounded-full border self-start sm:self-center ${getCategoryThemeColors(selectedDisorder.category)}`}>
                  {selectedDisorder.category.replace('-', ' ')}
                </span>
              </div>

              {/* Timeline duration criteria card */}
              <div className="p-3.5 rounded-2xl bg-amber-50/50 border border-amber-200 text-xs flex gap-3">
                <div className="p-1.5 rounded-xl bg-white text-amber-700 shrink-0 h-fit border border-amber-100">
                  ⏳
                </div>
                <div>
                  <h5 className="font-display font-bold text-[#2C1E43] text-[11px] uppercase tracking-wider text-amber-800">Timeline and Duration Required</h5>
                  <p className="text-gray-700 mt-0.5 font-sans font-medium">{selectedDisorder.durationRequired}</p>
                </div>
              </div>

              {/* Criteria List */}
              <div className="space-y-2">
                <h5 className="font-display font-bold text-xs text-[#2C1E43] flex items-center gap-1.5">
                  <span className="text-pink-500">❖</span> Central Diagnostic Criteria
                </h5>
                <ul className="space-y-2 font-sans text-xs text-gray-700 leading-relaxed list-disc list-inside bg-[#FFFDFB] p-4 rounded-2xl border border-pink-100/60">
                  {selectedDisorder.criteriaSummary.map((crit, cIdx) => (
                    <li key={cIdx} className="pl-1">
                      {crit}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Differential exclusion lists & Clinical Specifications */}
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-[#F2EFFC]/50 border border-[#D5C2E7]/45 space-y-1.5 font-sans text-xs">
                  <h5 className="text-[11px] font-display font-bold text-purple-900 uppercase tracking-wider flex items-center gap-1">
                    🛡️ Alternative Exclusions
                  </h5>
                  <div className="flex flex-wrap gap-1">
                    {selectedDisorder.differentials.map((diff, dIdx) => (
                      <span key={dIdx} className="px-2 py-1 rounded-lg bg-white border border-purple-100 text-[10px] text-purple-800 font-semibold">
                        {diff}
                      </span>
                    ))}
                  </div>
                </div>

                {(() => {
                  const gems = parseClinicalGem(selectedDisorder.clinicalGem);
                  return (
                    <div className="space-y-3">
                      <h5 className="font-display font-bold text-xs text-[#2C1E43] flex items-center gap-1.5 pt-2">
                        <span className="text-pink-500">❖</span> Clinical & Treatment Specifications
                      </h5>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
                        {/* Memory Trick */}
                        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200/80 space-y-2">
                          <h6 className="font-display font-bold text-[10px] text-amber-800 uppercase tracking-wider flex items-center gap-1.5">
                            <span>💡</span> Memory Trick
                          </h6>
                          <div className="text-[11px] text-amber-950/90 whitespace-pre-line leading-relaxed font-sans">
                            {gems.memoryTrick || 'No memory trick specified.'}
                          </div>
                        </div>

                        {/* Onset */}
                        <div className="p-4 rounded-2xl bg-[#FDF8FF] border border-fuchsia-250/80 space-y-2">
                          <h6 className="font-display font-bold text-[10px] text-fuchsia-800 uppercase tracking-wider flex items-center gap-1.5">
                            <span>⏳</span> Onset
                          </h6>
                          <div className="text-[11px] text-fuchsia-950/90 whitespace-pre-line leading-relaxed font-sans">
                            {gems.onset || 'No specific onset specified.'}
                          </div>
                        </div>

                        {/* Comorbidities */}
                        <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200/80 space-y-2">
                          <h6 className="font-display font-bold text-[10px] text-rose-800 uppercase tracking-wider flex items-center gap-1.5">
                            <span>🤝</span> Comorbidities
                          </h6>
                          <div className="text-[11px] text-rose-950/90 whitespace-pre-line leading-relaxed font-sans">
                            {gems.comorbidities || 'No common comorbidities specified.'}
                          </div>
                        </div>

                        {/* Etiology */}
                        <div className="p-4 rounded-2xl bg-sky-50 border border-sky-200/85 space-y-2">
                          <h6 className="font-display font-bold text-[10px] text-sky-800 uppercase tracking-wider flex items-center gap-1.5">
                            <span>🧬</span> Etiology
                          </h6>
                          <div className="text-[11px] text-sky-950/90 whitespace-pre-line leading-relaxed font-sans">
                            {gems.etiology || 'No etiology data specified.'}
                          </div>
                        </div>

                        {/* Psychotherapy */}
                        <div className="p-4 rounded-2xl bg-[#EEF7F2] border border-[#C1E3D6] space-y-2">
                          <h6 className="font-display font-bold text-[10px] text-emerald-800 uppercase tracking-wider flex items-center gap-1.5">
                            <span>🗣️</span> Psychotherapy
                          </h6>
                          <div className="text-[11px] text-emerald-950/90 whitespace-pre-line leading-relaxed font-sans">
                            {gems.psychotherapy || 'No psychotherapy specified.'}
                          </div>
                        </div>

                        {/* Pharmacotherapy */}
                        <div className="p-4 rounded-2xl bg-orange-50/60 border border-orange-200/80 space-y-2">
                          <h6 className="font-display font-bold text-[10px] text-orange-800 uppercase tracking-wider flex items-center gap-1.5">
                            <span>💊</span> Pharmacotherapy
                          </h6>
                          <div className="text-[11px] text-orange-950/90 whitespace-pre-line leading-relaxed font-sans">
                            {gems.pharmacotherapy || 'No pharmacotherapy specified.'}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          ) : (
            <div className="bg-white p-12 rounded-3xl border-2 border-[#FFD1DC] shadow-xs text-center text-gray-400 space-y-3 flex flex-col items-center justify-center">
              <span className="text-4xl animate-bounce">🗺️🧭</span>
              <h4 className="font-display font-bold text-sm text-[#2C1E43]">No Diagnostic Disorder Open</h4>
              <p className="text-xs max-w-sm">
                Select any psychiatric category or type a keyword in the index search to populate key diagnostics, timelines, and legal exclusions.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
