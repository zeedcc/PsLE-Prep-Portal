import React, { useState, useEffect } from 'react';
import { Check, Search, Trash2, Milestone, Star, HelpCircle, Layers, ClipboardCheck, Sparkles, AlertCircle, Quote } from 'lucide-react';

interface TOSTopic {
  id: string;
  name: string;
  description?: string;
}

interface TOSSubCategory {
  title: string;
  topics: TOSTopic[];
}

interface TOSCategory {
  id: string;
  title: string;
  weight: number; // percentage of exam
  icon: string;
  colorClass: string;
  subCategories: TOSSubCategory[];
}

const PRC_TOS_DATA: TOSCategory[] = [
  {
    id: 'personality',
    title: 'Advanced Theories of Personality',
    weight: 20,
    icon: '👤',
    colorClass: 'fuchsia',
    subCategories: [
      {
        title: 'Psychodynamic Theories',
        topics: [
          { id: 'pers-freud', name: 'Freud: Psychoanalysis', description: 'Id, Ego, Superego, psychosexual stages, and defense mechanism indices.' },
          { id: 'pers-adler', name: 'Adler: Individual Psychology', description: 'Striving for superiority, inferiority complexes, and birth order effects.' },
          { id: 'pers-jung', name: 'Jung: Analytical Psychology', description: 'Collective unconscious, archetypes, and psychological personality attitudes.' },
          { id: 'pers-klein', name: 'Klein: Object Relations Theory', description: 'Phantasies, paranoid-schizoid and depressive positions, and psychic splittings.' },
          { id: 'pers-horney', name: 'Horney: Psychoanalytic Social Theory', description: 'Basic anxiety, protective defenses, and neurotic trends.' },
          { id: 'pers-erikson', name: 'Erikson: Post-Freudian Theory', description: 'Identity crisis, psychosocial development steps, and ego strengths.' },
          { id: 'pers-fromm', name: 'Fromm: Humanistic Psychoanalysis', description: 'Human needs, basic anxiety, and orientations of character.' }
        ]
      },
      {
        title: 'Humanistic/Existential Theories',
        topics: [
          { id: 'pers-maslow', name: 'Maslow: Holistic-Dynamic Theory', description: 'Hierarchy of needs, meta-motivation, and self-actualizing guidelines.' },
          { id: 'pers-rogers', name: 'Rogers: Person-Centered Theory', description: 'Incongruence, unconditional positive regard, and the fully functioning person.' },
          { id: 'pers-may', name: 'May: Existential Psychology', description: 'Being-in-the-world, levels of anxiety, and modern alienations.' }
        ]
      },
      {
        title: 'Dispositional Theories',
        topics: [
          { id: 'pers-allport', name: 'Allport: Psychology of the Individual', description: 'Common traits, personal dispositions, and functional autonomy.' },
          { id: 'pers-mccrae', name: 'McCrae and Costa: Five-Factor Trait Theory', description: 'Neuroticism, Extraversion, Openness, Agreeableness, and Conscientiousness.' }
        ]
      },
      {
        title: 'Biological/Evolutionary Theories',
        topics: [
          { id: 'pers-eysenck', name: 'Eysenck: Biological Theory', description: 'P-E-N personality dimensions and cortical arousal postulates.' },
          { id: 'pers-buss', name: 'Buss: Evolutionary Theory of Personality', description: 'Adaptive structural requirements, survival tactics, and behavioral niches.' }
        ]
      },
      {
        title: 'Learning-Cognitive Theories',
        topics: [
          { id: 'pers-skinner', name: 'Skinner: Behavioral Analysis', description: 'Operant conditioning, schedules of reinforcement, and environmental determinism.' },
          { id: 'pers-bandura', name: 'Bandura: Social Cognitive Theory', description: 'Triadic reciprocal causation, observational learning, and self-efficacy constructs.' },
          { id: 'pers-rotter', name: 'Rotter and Mischel: Cognitive Social Learning Theory', description: 'Locus of control, expectancy, and situational cognitive-affective profiles.' },
          { id: 'pers-kelly', name: 'Kelly: Psychology of Personal Constructs', description: 'Constructive alternativism, personal templates, and relational corollaries.' }
        ]
      },
      {
        title: 'Sikolohiyang Pilipino',
        topics: [
          { id: 'pers-enriquez', name: 'Enriquez/Salazar: Sikolohiyang Pilipino', description: 'Kapwa (shared identity), Ibang-Tao and Hindi-Ibang-Tao, and indigenous Filipino psychologies.' }
        ]
      }
    ]
  },
  {
    id: 'counseling',
    title: 'Counseling & Psychotherapy',
    weight: 25,
    icon: '☕',
    colorClass: 'pink',
    subCategories: [
      {
        title: 'Basic Issues',
        topics: [
          { id: 'coun-counselor', name: 'The Counselor: Person and Professional', description: 'Personal values, self-care, professional presence, and clinical boundaries.' },
          { id: 'coun-ethical', name: 'Ethical Issues in Counseling Practice', description: 'Confidentiality exceptions, informed consent, and multi-disciplinary relations.' }
        ]
      },
      {
        title: 'Theories and Techniques of Counseling',
        topics: [
          { id: 'coun-psychoanalytic', name: 'Psychoanalytic Therapy', description: 'Free association, dream interpretation, and analyzing transference.' },
          { id: 'coun-adlerian', name: 'Adlerian Therapy', description: 'Lifestyle assessment, encouragement keys, and family constellation maps.' },
          { id: 'coun-existential', name: 'Existential Therapy', description: 'Finding freedom, addressing death anxiety, and responsibility realization.' },
          { id: 'coun-person-centered', name: 'Person-Centered Therapy', description: 'Congruence, empathy, and providing high quality unconditional positive regard.' },
          { id: 'coun-gestalt', name: 'Gestalt Therapy', description: 'Empty chair technique, here-and-now awareness, and resistance boundary contacts.' },
          { id: 'coun-behavior', name: 'Behavior Therapy', description: 'Systematic desensitization, exposure therapy, and contingency managements.' },
          { id: 'coun-cbt', name: 'Cognitive Behavior Therapy', description: 'Identifying automatic thoughts, cognitive distortions, and restructuring styles.' },
          { id: 'coun-choice', name: 'Choice Theory/Reality Therapy', description: 'WDEP model, basic quality human needs, and present action evaluations.' },
          { id: 'coun-feminist', name: 'Feminist Therapy', description: 'Gender role analysis, power analysis, and social change integration.' },
          { id: 'coun-postmodern', name: 'Postmodern Approaches', description: 'Solution-Focused Brief Therapy (SFBT) exceptions and Narrative story reauthoring.' },
          { id: 'coun-family', name: 'Family Systems Therapy', description: 'Genograms, structural boundary alignments, and strategic communications.' },
          { id: 'coun-integrative', name: 'Integrative Perspective', description: 'Multimodal approaches, technical eclecticism, and clinical integrations.' }
        ]
      },
      {
        title: 'Therapeutic Responses',
        topics: [
          { id: 'coun-responses', name: 'Therapeutic Responses', description: 'Reflecting, clarifying, summarizing, highlighting discrepancies, and tracking patterns.' }
        ]
      },
      {
        title: 'Standards and Philippine Laws',
        topics: [
          { id: 'coun-standards', name: 'Standards and Philippine Laws', description: 'RA 10029 (Psychology Act of 2009) and Republic Act 11036 (Mental Health Act).' }
        ]
      },
      {
        title: 'Supervision and Research',
        topics: [
          { id: 'coun-supervision', name: 'Supervision and Research', description: 'Clinical supervision stages, efficacy research, and localized empirical studies.' }
        ]
      }
    ]
  },
  {
    id: 'assessment',
    title: 'Advanced Psychological Assessment',
    weight: 30,
    icon: '📐',
    colorClass: 'sky',
    subCategories: [
      {
        title: 'Psychometric Properties',
        topics: [
          { id: 'ass-principles', name: 'Principles', description: 'Standardization paradigms, norm referencing, and psychometric foundations.' },
          { id: 'ass-reliability', name: 'Reliability', description: 'Internal consistency, test-retest, split-half, parallel forms, and SEM.' },
          { id: 'ass-validity', name: 'Validity', description: 'Content-related, construct-related, criterion-related (predictive & concurrent).' },
          { id: 'ass-utility', name: 'Utility', description: 'Clinical value, base rates, cost-benefit ratios, and decision-making accuracy.' }
        ]
      },
      {
        title: 'Psychological Theories & Tools',
        topics: [
          { id: 'ass-theories', name: 'Different Theories in Psych Assessment', description: 'Classical Test Theory (CTT) vs Item Response Theory (IRT/Rasch).' },
          { id: 'ass-individual-tests', name: 'Individual Tools/Tests', description: 'Scale components and indices of WAIS-IV, WISC-V, and popular IQ vectors.' },
          { id: 'ass-clinical-interview', name: 'Conducting a Clinical Interview', description: 'Structuring intakes, clinical listening, diagnostic rapport, and diagnostic formulation.' },
          { id: 'ass-neuro-tools', name: 'Neuropsychological Assessment Tools', description: 'Bender-Gestalt testing, Luria-Nebraska, Halstead-Reitan, and organic screenings.' },
          { id: 'ass-mse', name: 'Mental Status Examination', description: 'Thought processes, sensorium, affect, appearance, perception, and content.' },
          { id: 'ass-behavioral', name: 'Behavioral Observation', description: 'ABC logs, functional analytics, and qualitative observation guidelines.' }
        ]
      },
      {
        title: 'Test Development',
        topics: [
          { id: 'ass-construction', name: 'Test Construction', description: 'Item drafting, item formatting, pilot testing, and item analysis statistics.' },
          { id: 'ass-standardization', name: 'Standardization', description: 'Establishing norms, drafting standardized manuals, and regional norming.' }
        ]
      },
      {
        title: 'Psychological Tests and Test Batteries',
        topics: [
          { id: 'ass-batteries', name: 'Test Batteries in Different Settings', description: 'Assembling optimal test batteries for Clinical, Educational, and Industrial settings.' }
        ]
      },
      {
        title: 'Commonly Used Cognitive and Personality Tests',
        topics: [
          { id: 'ass-cognitive', name: 'Cognitive Tests', description: 'Raven Raven Matrices, Stanford-Binet, WAIS-IV, and cognitive batteries.' },
          { id: 'ass-personality', name: 'Personality Tests', description: 'Objective profile instruments (MMPI-2, 16PF, MBTI, Neo-PI).' },
          { id: 'ass-projective', name: 'Projective Techniques', description: 'TAT, Rorschach Inkblot, HTP, Draw-A-Person, and Sentence Completion.' },
          { id: 'ass-report', name: 'Report Writing', description: 'Integrating batteries, making clinical diagnoses, writing recommendations, and feedback.' }
        ]
      },
      {
        title: 'Ethics',
        topics: [
          { id: 'ass-ethics', name: 'Ethics', description: 'Ethics of assessment, safe instrument storage, test security, and proper results release.' }
        ]
      }
    ]
  },
  {
    id: 'abnormal',
    title: 'Advanced Abnormal Psychology',
    weight: 25,
    icon: '🧠',
    colorClass: 'violet',
    subCategories: [
      {
        title: 'Abnormal Behavior in Historical Context',
        topics: [
          { id: 'abn-history', name: 'Abnormal Behavior in Historical Context', description: 'Supernatural models, biological paradigms, and early psychological traditions.' }
        ]
      },
      {
        title: 'An Integrative Approach to Psychopathology',
        topics: [
          { id: 'abn-integrative', name: 'An Integrative Approach to Psychopathology', description: 'Genetic, neurological, environmental, and behavioral multidimensional diagnostics.' }
        ]
      },
      {
        title: 'Clinical Assessment and Diagnosis',
        topics: [
          { id: 'abn-assess-diag', name: 'Clinical Assessment and Diagnosis', description: 'Clinical interviews, diagnostic stability indices, and DSM criteria schemas.' }
        ]
      },
      {
        title: 'Anxiety, Trauma and Stressor-Related, and OC & Related Disorders',
        topics: [
          { id: 'abn-anxiety-trauma-oc', name: 'Anxiety, Trauma and Stressor-Related, and OC and Related Disorders', description: 'Generalized Anxiety, PTSD, OCD, Panic Disoder, and related phobic exclusions.' }
        ]
      },
      {
        title: 'Mood Disorders and Suicide',
        topics: [
          { id: 'abn-mood-suicide', name: 'Mood Disorders and Suicide', description: 'Major Depressive Disorder, Bipolar I and II, Cyclothymia, and critical suicidology metrics.' }
        ]
      },
      {
        title: 'Eating and Sleep-Wake Disorders',
        topics: [
          { id: 'abn-eating-sleep', name: 'Eating and Sleep-Wake Disorders', description: 'Anorexia, Bulimia, Binge-Eating, Narcolepsy, Insomnias, and parasomnias.' }
        ]
      },
      {
        title: 'Sexual Dysfunctions, Paraphilic Disorders, and Dysphoria',
        topics: [
          { id: 'abn-sexual-paraphilia', name: 'Sexual Dysfunctions, Paraphilic Disorders, and Dysphoria', description: 'Arousal disorders, paraphilic diagnostics, and gender dysphoria.' }
        ]
      },
      {
        title: 'Substance-Related, Addictive, and Impulse-Control Disorders',
        topics: [
          { id: 'abn-substance-impulse', name: 'Substance-Related, Addictive, and Impulse-Control Disorders', description: 'Alcohol, stimulants, gambling addiction, conduct disorder, and kleptomania.' }
        ]
      },
      {
        title: 'Personality Disorders',
        topics: [
          { id: 'abn-personality', name: 'Personality Disorders', description: 'Cluster A (eccentric), Cluster B (dramatic), and Cluster C (anxious) criteria sets.' }
        ]
      },
      {
        title: 'Schizophrenia Spectrum and Other Psychotic Disorders',
        topics: [
          { id: 'abn-schizophrenia', name: 'Schizophrenia Spectrum and Other Psychotic Disorders', description: 'Delusions, hallucinations, timeline exclusions, and catatonias.' }
        ]
      },
      {
        title: 'Neurodevelopmental Disorders',
        topics: [
          { id: 'abn-neurodevelopmental', name: 'Neurodevelopmental Disorders', description: 'Autism Spectrum Disorder, ADHD, intellectual developmental delays, and tics.' }
        ]
      },
      {
        title: 'Neurocognitive Disorders',
        topics: [
          { id: 'abn-neurocognitive', name: 'Neurocognitive Disorders', description: 'Major and mild neurocognitive deficits, Delirium, Alzheimer dementia, and vascular issues.' }
        ]
      },
      {
        title: 'DSM-5 Familiarization',
        topics: [
          { id: 'abn-dsm-familiarization', name: 'DSM-5 Familiarization', description: 'Multi-axial transition, organizational structures, V-codes, and diagnostic specifiers of the DSM-5-TR.' }
        ]
      }
    ]
  }
];

export default function TOSTracker() {
  const email = localStorage.getItem('yuki_user_email') || 'niszelmariedizondelacruz@gmail.com';

  const [completedTopicIds, setCompletedTopicIds] = useState<string[]>(() => {
    try {
      const userKey = `yuki_${email}_completed_tos_topics`;
      const stored = localStorage.getItem(userKey) || localStorage.getItem('yuki_completed_tos_topics');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({
    personality: true,
    counseling: true,
    assessment: true,
    abnormal: true
  });

  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const userKey = `yuki_${email}_completed_tos_topics`;
    localStorage.setItem(userKey, JSON.stringify(completedTopicIds));
  }, [completedTopicIds, email]);

  const handleToggleTopic = (topicId: string) => {
    setCompletedTopicIds((prev) =>
      prev.includes(topicId) ? prev.filter((id) => id !== topicId) : [...prev, topicId]
    );
  };

  const handleToggleCategory = (catId: string) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [catId]: !prev[catId]
    }));
  };

  const handleMarkCategoryAll = (category: TOSCategory, markAll: boolean) => {
    const categoryTopicIds: string[] = [];
    category.subCategories.forEach((sub) => {
      sub.topics.forEach((t) => categoryTopicIds.push(t.id));
    });

    if (markAll) {
      setCompletedTopicIds((prev) => {
        const next = [...prev];
        categoryTopicIds.forEach((id) => {
          if (!next.includes(id)) {
            next.push(id);
          }
        });
        return next;
      });
    } else {
      setCompletedTopicIds((prev) => prev.filter((id) => !categoryTopicIds.includes(id)));
    }
  };

  const handleResetAll = () => {
    if (window.confirm('Do you want to reset your entire PRC TOS progression records?')) {
      setCompletedTopicIds([]);
    }
  };

  // Compute stats
  const totalTopicsCount = PRC_TOS_DATA.reduce((sum, cat) => {
    return sum + cat.subCategories.reduce((sSum, sub) => sSum + sub.topics.length, 0);
  }, 0);

  const totalCompletedCount = completedTopicIds.length;
  const overallPercentage = totalTopicsCount > 0 ? (totalCompletedCount / totalTopicsCount) * 100 : 0;

  // Weight-based score index computation
  const weightedReadinessScore = PRC_TOS_DATA.reduce((sum, cat) => {
    let catTotal = 0;
    let catCompleted = 0;
    cat.subCategories.forEach((sub) => {
      sub.topics.forEach((t) => {
        catTotal++;
        if (completedTopicIds.includes(t.id)) {
          catCompleted++;
        }
      });
    });
    const ratio = catTotal > 0 ? catCompleted / catTotal : 0;
    return sum + ratio * cat.weight;
  }, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Sticky Banner */}
      <div className="bg-gradient-to-br from-[#FFF5F7] to-[#FFE3E8] p-6 rounded-3xl border-2 border-[#FFD1DC] shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative">
        <div className="absolute right-4 top-2 text-2xl select-none opacity-40">📑⚓</div>
        <div className="z-10">
          <span className="text-[#FF4D6D] uppercase tracking-widest text-[9px] font-bold py-1 px-2.5 rounded-full bg-white/70 inline-block">
            Official Table of Specifications
          </span>
          <h2 className="text-xl font-display font-semibold text-[#2C1E43] mt-2 flex items-center gap-2">
            PRC Syllabi Board TOS Tracker 🎯🐾
          </h2>
          <p className="text-xs text-pink-950/80 mt-1 max-w-xl leading-relaxed">
            Monitor and track your comprehensive review coverage across all syllabus modules under the PRC Psychologist Licensure Examination (PsLE). Aligned strictly with national assessment percentages.
          </p>
        </div>

        {/* Global actions and clear option */}
        <div className="shrink-0 flex gap-2">
          <button
            onClick={handleResetAll}
            className="px-3.5 py-1.5 rounded-xl border border-pink-200 bg-white/80 text-xs font-bold font-display text-pink-700 hover:bg-pink-50 hover:text-pink-800 transition-colors flex items-center gap-1 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" /> Reset Records
          </button>
        </div>
      </div>

      {/* Progress Cards Stack */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Core Percentage Coverage Progress */}
        <div className="bg-[#FFF5F7] p-4 rounded-2xl border-2 border-[#FFD1DC] flex flex-col justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-white text-[#FF4D6D] border border-pink-100">
              <ClipboardCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] text-pink-700 font-bold uppercase tracking-wider">Overall Syllabus Coverage</div>
              <div className="text-lg font-display font-bold text-[#2C1E43] mt-0.5">
                {totalCompletedCount} / {totalTopicsCount} Topics Completed
              </div>
            </div>
          </div>
          <div className="mt-3">
            <div className="w-full bg-pink-100/60 rounded-full h-2">
              <div
                className="bg-[#FF5D8F] h-2 rounded-full transition-all duration-500"
                style={{ width: `${overallPercentage}%` }}
              />
            </div>
            <div className="flex justify-between items-center text-[10px] text-pink-700 font-bold mt-1.5">
              <span>{overallPercentage.toFixed(0)}% mapped</span>
              <span>100% syllabus blueprint</span>
            </div>
          </div>
        </div>

        {/* Weighted Board Readiness Score */}
        <div className="bg-[#EEF7F2] p-4 rounded-2xl border-2 border-[#C1E3D6] flex flex-col justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-white text-[#52876D] border border-emerald-100">
              <Milestone className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] text-[#407B5E] font-bold uppercase tracking-wider">Weighted Board Readiness Index</div>
              <div className="text-lg font-display font-bold text-[#2C1E43] mt-0.5">
                {weightedReadinessScore.toFixed(1)}% Ready ✨
              </div>
            </div>
          </div>
          <div className="mt-3">
            <div className="w-full bg-emerald-100 rounded-full h-2">
              <div
                className="bg-[#52876D] h-2 rounded-full transition-all duration-500"
                style={{ width: `${weightedReadinessScore}%` }}
              />
            </div>
            <div className="flex justify-between items-center text-[10px] text-[#407B5E] font-bold mt-1.5">
              <span>National passing margin: 75%</span>
              <span>{weightedReadinessScore >= 75 ? 'Pass Margin Reached 🎓' : 'Aim for 75% pass rate'}</span>
            </div>
          </div>
        </div>

        {/* Cozy Companion Motivator Message */}
        <div className="bg-[#FFF9EE] p-4 rounded-2xl border-2 border-[#FCDCB4] flex flex-col justify-between">
          <div className="flex items-start gap-2">
            <Quote className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <div className="text-[11px] font-sans text-amber-900 leading-relaxed font-semibold">
              {overallPercentage === 0 ? (
                "Hi! Try checking off your first topics today. Reviewing small, deliberate portions of clinical laws is the secret way to retain memory."
              ) : overallPercentage < 50 ? (
                `A lovely start! You have mapped ${totalCompletedCount} specialized topics. Try completing more diagnostic assessment methods soon.`
              ) : (
                `Outstanding! More than half of the national board specifications are checked. Take simulated exams to verify your active recall!`
              )}
            </div>
          </div>
          <div className="border-t border-dashed border-amber-200 pt-2 text-[9.5px] font-mono text-amber-700/80 font-bold flex gap-2 justify-between mt-2">
            <span>🐾 Yuki Companion Note</span>
            <span className="text-[#FF5D8F]">Carry on, Future Doc!</span>
          </div>
        </div>
      </div>

      {/* Filter and interactive search toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Search specific theories, diagnostic codes, therapies, or acts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border-2 border-[#FFD1DC] rounded-2xl px-4 py-2.5 pl-10 text-xs text-[#2F1F2F] placeholder-pink-300 focus:outline-none focus:ring-2 focus:ring-[#FF5D8F] focus:border-transparent transition-all shadow-xs"
          />
          <Search className="absolute left-3.5 top-3 w-4.5 h-4.5 text-pink-300" />
        </div>
      </div>

      {/* Categories stack list */}
      <div className="space-y-6">
        {PRC_TOS_DATA.map((cat) => {
          // Check if searched
          let matchedSubCategories = cat.subCategories.map((sub) => {
            const filteredTopics = sub.topics.filter((topic) => {
              if (!searchQuery) return true;
              return (
                topic.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                (topic.description && topic.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
                sub.title.toLowerCase().includes(searchQuery.toLowerCase())
              );
            });
            return {
              ...sub,
              topics: filteredTopics
            };
          }).filter((sub) => sub.topics.length > 0);

          if (matchedSubCategories.length === 0) return null;

          // Compute parent progress stats
          let catTotal = 0;
          let catCompleted = 0;
          cat.subCategories.forEach((sub) => {
            sub.topics.forEach((t) => {
              catTotal++;
              if (completedTopicIds.includes(t.id)) {
                catCompleted++;
              }
            });
          });

          const catPercentage = catTotal > 0 ? (catCompleted / catTotal) * 100 : 0;
          const isExpanded = expandedCategories[cat.id];

          return (
            <div
              key={cat.id}
              className="bg-white rounded-3xl border-2 border-[#FFD1DC] overflow-hidden shadow-xs transition-all"
            >
              {/* Category title header bar widget styled as tag binder */}
              <div className="bg-gradient-to-r from-[#FFF5F7] to-[#FFE3E8] px-5 py-4 flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b-2 border-[#FFD1DC] select-none">
                <div
                  className="flex items-center gap-3 cursor-pointer"
                  onClick={() => handleToggleCategory(cat.id)}
                >
                  <span className="text-xl">{cat.icon}</span>
                  <div>
                    <h3 className="font-display font-semibold text-sm text-[#2C1E43] flex items-center gap-2">
                      <span>{cat.title}</span>
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-white text-[#FF4D6D] border border-[#FFD1DC]">
                        Weight: {cat.weight}%
                      </span>
                    </h3>
                    <p className="text-[10px] text-pink-700/80 font-bold mt-0.5">
                      {catCompleted} of {catTotal} items mapped &bull; {catPercentage.toFixed(0)}% checked
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    onClick={() => handleMarkCategoryAll(cat, catCompleted < catTotal)}
                    className="text-[10px] font-bold font-display px-2.5 py-1 rounded-full bg-white text-[#FF5D8F] border border-[#FFD1DC] hover:bg-[#FFF5F7] transition-all cursor-pointer"
                  >
                    {catCompleted < catTotal ? 'Mark Cat Completed' : 'Deselect Cat'}
                  </button>
                  <button
                    onClick={() => handleToggleCategory(cat.id)}
                    className="p-1 px-2.5 rounded-lg bg-pink-100 text-[#FF4D6D] text-xs font-bold hover:bg-pink-100/80 transition-colors"
                  >
                    {isExpanded ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>

              {/* Progress bar inside specific category */}
              <div className="h-1 bg-pink-100">
                <div
                  className="bg-[#FF4D6D] h-1 transition-all duration-300"
                  style={{ width: `${catPercentage}%` }}
                />
              </div>

              {/* Expandable subcategory grid */}
              {isExpanded && (
                <div className="p-5 md:p-6 space-y-6">
                  {matchedSubCategories.map((sub, sIdx) => (
                    <div key={sIdx} className="space-y-3">
                      <h4 className="text-[10.5px] font-display font-bold uppercase tracking-wider text-pink-700/80 bg-[#FFEBF0] border border-pink-100/60 inline-block px-2.5 py-0.5 rounded-full">
                        {sub.title}
                      </h4>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
                        {sub.topics.map((topic) => {
                          const isCompleted = completedTopicIds.includes(topic.id);
                          return (
                            <div
                              key={topic.id}
                              onClick={() => handleToggleTopic(topic.id)}
                              className={`p-3.5 rounded-2xl border-2 transition-all cursor-pointer flex gap-3.5 items-start ${
                                isCompleted
                                  ? 'bg-[#EEF7F2] border-[#C1E3D6] hover:bg-[#e4eed9]'
                                  : 'bg-white border-[#FFD1DC]/40 hover:border-[#FFBACF]'
                              }`}
                            >
                              {/* Circle custom checklist indicator */}
                              <div
                                className={`w-5 h-5 rounded-full border-2 shrink-0 md:mt-0.5 flex items-center justify-center transition-all ${
                                  isCompleted
                                    ? 'bg-[#52876D] border-[#52876D] text-white'
                                    : 'border-[#FFBACF] bg-white'
                                }`}
                              >
                                {isCompleted && <Check className="w-3.5 h-3.5 stroke-[3px]" />}
                              </div>

                              <div className="flex-1 space-y-0.5">
                                <span
                                  className={`text-[11.5px] font-display font-semibold transition-all ${
                                    isCompleted ? 'text-emerald-950 line-through opacity-70' : 'text-[#2C1E43]'
                                  }`}
                                >
                                  {topic.name}
                                </span>
                                {topic.description && (
                                  <p className="text-[10.5px] text-gray-500 leading-normal font-sans font-medium">
                                    {topic.description}
                                  </p>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
