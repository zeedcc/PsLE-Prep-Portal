import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Helper to get Gemini client or throw descriptive error if key is missing
function getGeminiClient(customApiKey?: string): GoogleGenAI {
  const apiKey = customApiKey || process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error('GEMINI_API_KEY is not configured. Please supply your custom Gemini API key in the PSYnc panel, or configure it key-level in Settings > Secrets.');
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// 1. API: Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// 2. API: Generate Customized Study Schedule
app.post('/api/gemini/generate-plan', async (req, res) => {
  try {
    const { examDate, daysLeft, comfortLevels, studyHoursPerDay } = req.body;

    const ai = getGeminiClient();

    // Construct detailed instruction
    const prompt = `You are an elite clinical psychology reviewer for the Professional Regulation Commission (PRC) Psychologist Licensure Examination (PsLE) in the Philippines.
The examinee is preparing for the board exam. Here are their current state details:
- Exam Target Date: ${examDate}
- Days left to review: ${daysLeft} days
- Study hours allocated per day: ${studyHoursPerDay} hours
- Subject competency comfort level (1 = completely unconfident, 5 = extremely confident):
  * Clinical Psychology: ${comfortLevels.clinical || 3}/5
  * Psychological Assessment (Psychometrics): ${comfortLevels.assessment || 3}/5
  * Abnormal Psychology (Psychopathology): ${comfortLevels.abnormal || 3}/5
  * Counseling and Psychotherapy: ${comfortLevels.counseling || 3}/5

Construct a comprehensive, week-by-week personalized study plan targeting the 4 major board subjects.
Because they have ${daysLeft} days left, formulate exactly ${Math.max(1, Math.ceil(daysLeft / 7))} weekly timeline slices. Use the comfort levels to prioritize weaker subjects with more concrete topics and focus areas.
Ensure tips are contextualized to the Philippine regulatory exam, referencing Philippine Laws like RA 10029 (Psychology Act of 2009) and RA 11036 (Mental Health Act) where relevant.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        systemInstruction: 'You are an authority on the Philippine Psychologist Licensure Examination. Generate precise week-by-week curriculum plans in JSON format using the specified schema.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            timeline: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  week: { type: Type.INTEGER, description: 'The week number.' },
                  focusArea: { type: Type.STRING, description: 'The main subject area or hybrid objective of the week.' },
                  topics: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: 'Specific syllabus topics to master (e.g., DSM-5-TR Schizophrenia, Ethics of Psych Testing).'
                  },
                  recommendedReadings: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: 'Key textbooks recommended (e.g., Gregory, Barlow, Beck, RA 10029, PRC Resolution 2017).'
                  }
                },
                required: ['week', 'focusArea', 'topics', 'recommendedReadings']
              }
            },
            tips: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Examinee psychological tips, stress-reduction techniques, and specific domestic exam strategies.'
            }
          },
          required: ['timeline', 'tips']
        }
      }
    });

    const resultText = response.text || '{}';
    res.json(JSON.parse(resultText.trim()));
  } catch (error: any) {
    console.error('Error generating study plan:', error);
    res.status(500).json({ error: error.message || 'Failed to generate study plan.' });
  }
});

// 3. API: Evaluate Clinical Case formulation
app.post('/api/gemini/evaluate-case', async (req, res) => {
  try {
    const { vignette, answerText } = req.body;

    const ai = getGeminiClient();

    const prompt = `You are a Board of Psychology Examiner grading the clinical formulation portion of the Philippine Psychologist Licensure Exam.
Evaluate this student's response.

=== THE DIAGNOSTIC CASE VIGNETTE ===
Title: ${vignette.title}
Age / Gender: ${vignette.age} y/o ${vignette.gender}
Presenting Problems: ${vignette.presentingProblems}
History: ${vignette.historyOfPresentIllness}
Mental Status Exam: ${vignette.mentalStatusExam}

=== EXPERT-GUIDED BENCHMARKS ===
Expected Diagnosis: ${vignette.expectedDiagnosis}
Our Recommended Interventions: ${vignette.suggestedInterventions.join(', ')}

=== THE STUDENT'S DIAGNOSTIC FORMULATION ===
${answerText}

=== EVALUATION TASK ===
Critique the student's submission. Evaluate the diagnostic accuracy of the Principal Diagnosis, their rationale under DSM-5-TR, correct identification of differential diagnoses, appropriateness of recommended psychometric tests (e.g., WAIS-IV, MMPI-2, Rorschach Exner, TAT), and therapeutic treatment goals.
Provide an assessment score from 0-100 and write a powerful clinical critique in professional analysis markdown. Mention RA 10029 or PRC psychological ethics where relevant to strengthen professional practice logic.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        systemInstruction: 'You are a Senior Clinical Psychologist Examiner. Respond in a highly professional, encouraging, yet rigorous educational tone in JSON matching the specified schema.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            accuracyScore: { type: Type.INTEGER, description: 'Score between 0 and 100.' },
            criteriaFeedback: {
              type: Type.OBJECT,
              properties: {
                diagnosis: { type: Type.STRING, description: 'Evaluation of the diagnostic formulation choice.' },
                rationale: { type: Type.STRING, description: 'Critique of how well they applied diagnostic criteria.' },
                differentialDiagnosis: { type: Type.STRING, description: 'Critique of their diagnostic exclusions & differential logic.' },
                recommendedAssessment: { type: Type.STRING, description: 'Critique of psych testing alignments recommended.' },
                treatmentPlan: { type: Type.STRING, description: 'Critique of proposed psychological therapies or interventions.' }
              },
              required: ['diagnosis', 'rationale', 'differentialDiagnosis', 'recommendedAssessment', 'treatmentPlan']
            },
            clinicalGrade: {
              type: Type.STRING,
              description: 'Grading tier: e.g., "Excellent (Pass)", "Satisfactory (Pass)", "Incomplete (Review Required)", "Needs Critical Realignment"'
            },
            professionalAnalysisMarkdown: {
              type: Type.STRING,
              description: 'A detailed, formal psychiatric/psychological masterclass report written in clear markdown (with headers, bullet points).'
            }
          },
          required: ['accuracyScore', 'criteriaFeedback', 'clinicalGrade', 'professionalAnalysisMarkdown']
        }
      }
    });

    const resultText = response.text || '{}';
    res.json(JSON.parse(resultText.trim()));
  } catch (error: any) {
    console.error('Error evaluating clinician formulation:', error);
    res.status(500).json({ error: error.message || 'Failed to analyze diagnostics response.' });
  }
});

// 4. API: PSYnc AI Co-Pilot Queries
app.post('/api/gemini/copilot', async (req, res) => {
  try {
    const { mode, question, subjectContext, customApiKey } = req.body;
    const clientKey = (req.headers['x-custom-api-key'] as string) || customApiKey;
    const ai = getGeminiClient(clientKey);

    let systemInstruction = 'You are PSYnc, an elite board-exam AI Co-pilot for psychology students in the Philippines.';
    let prompt = '';

    if (mode === 'tutor') {
      systemInstruction = 'You are a warm, supportive yet rigorous Clinical Psychology Tutor. Expose concepts clearly, outline step-by-step reasoning, cite standards, laws (RA 10029, RA 11036), or textbooks, and ask a small trivia check at the end.';
      prompt = `Review the following psychology query: "${question}" in relation to the subject context of "${subjectContext || 'General Psychology'}".
Provide a helpful, structured review lesson in standard markdown format (including headers, bullets, and bold terms). Keep it scannable, detailed, and directly useful for passing the board exam.`;
    } else if (mode === 'mnemonic') {
      systemInstruction = 'You are a grandmaster of memory palaces and diagnostic mnemonics. Help the student construct unforgettable psychological hooks, acronyms, or visual recall stories.';
      prompt = `Create a brilliant mnemonic hook or visual Recall Palace for: "${question}".
Subject Context: "${subjectContext || 'General Psychology'}".
Provide the mnemonic, explain each element, and describe a quick mental walkthrough to lock it into long-term memory.`;
    } else if (mode === 'spaced-rep') {
      systemInstruction = 'You are an advanced Spaced Repetition Coach. Translate complex psychology concepts into active-recall questions and answer checklists.';
      prompt = `The user wants a spaced repetition quiz card for: "${question}".
Analyze this concept and outline:
1. Central recall prompt (The question).
2. Bulleted active-recollection answers (What to review out loud).
3. Suggested review schedule intervals based on difficulty (e.g. 1 day, 3 days, 7 days).
Ensure it is concise and fits on a flashcard.`;
    } else if (mode === 'weakspots') {
      systemInstruction = 'You are a clinical board diagnostics analyst. Examine user weaknesses and generate a targeted remediation masterplan.';
      prompt = `The student notes the following academic weakspot / anxiety area in their review: "${question}".
Subject Area: "${subjectContext || 'General'}"
Create a diagnostic weakness analysis and concrete remedial action items:
- Underlying cognitive trap (why it is tricky on the boards)
- Key distinctions (how the PRC tries to trick students using this concept)
- Recommended textbooks, drills, or specific laws to master.`;
    } else {
      throw new Error('Invalid copilot mode requested.');
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: 'text/plain',
      },
    });

    res.json({ text: response.text || 'No response generated.' });
  } catch (error: any) {
    console.error('Error in PSYnc AI Co-Pilot route:', error);
    res.status(500).json({ error: error.message || 'Failed to query PSYnc AI Tutor.' });
  }
});

// 5. API: Generate Simulated BLEPP Board Exam Questions
app.post('/api/gemini/generate-question', async (req, res) => {
  try {
    const { subject } = req.body;
    const ai = getGeminiClient();

    // Map subject values
    const targetSubject = (subject && ['clinical', 'assessment', 'abnormal', 'counseling', 'ethics'].includes(subject))
      ? subject
      : ['clinical', 'assessment', 'abnormal', 'counseling', 'ethics'][Math.floor(Math.random() * 5)];

    let userPrompt = '';

    if (targetSubject === 'clinical') {
      userPrompt = `Act as a clinical psychologist and board exam reviewer for the BLEPP / PsLE. Generate items of high-quality, scenario-based multiple-choice questions focusing on Advanced Theories of Personality.

Structure the items based on these strict rules:
1. Vignette-Based: Frame questions around brief vignettes detailing an individual's behavioral patterns, personality dynamics, cultural background (especially within the Philippine context), and life challenges across different settings (school, industry, family).
2. Differential Theory / "Best Fit" Focus: Design the choices so that multiple theoretical interpretations (e.g., distinguishing between Adlerian striving vs. Horney's neurotic needs, or comparing specific Sikolohiyang Filipino concepts like Kapwa vs. Pakikisama) seem highly plausible. The user must analyze subtle behavioral markers to select the single "best" underlying theory or concept. Include double negative questions and those with options "all of the above" or "none of the above".
3. Content Scope: Strictly follow the BLEPP TOS: Major Tenets of personality theories (Psychoanalytic, Cognitive, Behavioral, Humanistic, Existential, Biological, Evolutionary), Strengths/Limitations of these theories, Impact of Globalization on Filipino values, Sikolohiyang Filipino concepts/traditions, and applying personality theories in different settings.
4. Formatting: Provide 4 choices (A, B, C, D), clearly state the correct answer, and include a detailed "Rationale" highlighting the subtle theoretical marker that eliminates the other plausible options.
5. Challenge Level: Do not make obvious answers. Randomize the correct letter choice and do not always make the longest choice the correct answer.`;
    } else if (targetSubject === 'counseling') {
      userPrompt = `Act as a clinical psychologist and board exam reviewer for the BLEPP / PsLE. Generate items of high-quality, scenario-based multiple-choice questions focusing on Counseling & Psychotherapy.

Structure the items based on these strict rules:
1. Vignette-Based: Frame questions around brief excerpts of therapy session transcripts, specific client-therapist interactions, ethical dilemmas in practice, or treatment planning and goal-setting phases.
2. Differential Technique / "Best Action" Focus: Design the choices so that multiple interventions or therapeutic responses (e.g., CBT cognitive restructuring vs. REBT disputation, or distinguishing between different microskills like reflecting feeling vs. paraphrasing) seem highly plausible. The user must analyze subtle session cues or ethical nuances to select the single "best" therapeutic response, approach, or ethical action. Include double negative questions and those with options "all of the above," "none of the above," or "no intervention needed/referral required."
3. Content Scope: Strictly follow the BLEPP TOS: Major tenets and application of techniques (Systemic, Constructivist, Existential, etc.), Goals and Steps of approaches, Therapeutic Responses/Microskills, Therapist-Client Issues/Challenges, Supervision/Research in psychotherapy, and Standards/Philippine Laws (PAP Code of Ethics and RA 10029).
4. Formatting: Provide 4 choices (A, B, C, D), clearly state the correct answer, and include a detailed "Rationale" explaining why the other interventions or actions are clinically or ethically less appropriate.
5. Challenge Level: Do not make obvious answers. Randomize the correct letter choice and do not always make the longest choice the correct answer.`;
    } else if (targetSubject === 'assessment') {
      userPrompt = `Act as a clinical psychologist and board exam reviewer for the BLEPP / PsLE. Generate items of high-quality, scenario-based multiple-choice questions focusing on Advanced Psychological Assessment.

Structure the items based on these strict rules:
1. Vignette-Based: Frame questions around complex assessment referrals, test administration anomalies, interpretation of conflicting test profiles, test construction procedures, or ethical considerations in testing specific populations.
2. Differential Assessment / "Best Tool" Focus: Design the choices so that multiple psychological tests or assessment methods seem highly plausible. The user must analyze subtle referral questions, demographic variables, psychometric properties (construct validity, specific reliabilities), or test limitations to select the single "best" test battery, psychometric statistic, or ethical decision. Include double negative questions and those with options "all of the above" or "none of the above".
3. Content Scope: Strictly follow the BLEPP TOS: Test Construction and Standardization procedures, Test Batteries in different settings (Clinical, Industrial, Educational), Uses/Benefits/Limitations of assessment tools, Selection of Assessment Methods, and the Ethical/Legal considerations of psychometric data handling.
4. Formatting: Provide 4 choices (A, B, C, D), clearly state the correct answer, and include a detailed "Rationale" explaining the psychometric nuances or situational appropriateness that makes the correct answer superior.
5. Challenge Level: Do not make obvious answers. Randomize the correct letter choice and do not always make the longest choice the correct answer.`;
    } else if (targetSubject === 'ethics') {
      userPrompt = `Act as a clinical psychologist and board exam reviewer for the BLEPP / PsLE. Generate items of high-quality, scenario-based multiple-choice questions focusing on Ethics & Laws.

Structure the items based on these strict rules:
1. Vignette-Based: Frame questions around professional practice dilemmas, licensing board cases, confidentiality concerns in testing, dual relationships, or child protection and mental health statutory provisions in the Philippines.
2. Differential Concept / "Best Ethical Action" Focus: Design the choices so that multiple actions or ethical interpretations (e.g., reporting a colleague vs providing feedback, breaching confidentiality for danger to self/others under the Mental Health Act) seem plausible. The user must analyze subtle laws or PAP/APA codex guidelines to select the single "best" clinical/legal action.
3. Content Scope: PAP Code of Ethics (Principles, standards on records, assessments, therapy, etc.), APA Ethical Principles, RA 10029 (Philippine Psychology Act of 2009), RA 11036 (Mental Health Law), Child Abuse/Protection Laws, Family Code, and other local statutory provisions.
4. Formatting: Provide 4 choices (A, B, C, D), clearly state the correct answer, and include a detailed "Rationale" highlighting the ethical principles/statutes that dictates the correct answer.
5. Challenge Level: Do not make obvious answers. Randomize the correct letter choice and do not always make the longest choice the correct answer.`;
    } else {
      // abnormal
      userPrompt = `Act as a clinical psychologist and board exam reviewer for the BLEPP / PsLE. Generate items of high-quality, scenario-based multiple-choice questions focusing on Advanced Abnormal Psychology.

Structure the items based on these strict rules:
1. Vignette-Based: Frame questions around brief clinical case vignettes detailing a client's presentation, distress levels, cultural context (specifically within the Philippines context), and exact timeframe of symptoms.
2. Differential Diagnosis / "Best Option" Focus: Design the choices so that multiple disorders within a spectrum (e.g., Schizophreniform vs. Schizophrenia vs. Schizoaffective; or Bipolar I vs. Bipolar II vs. Cyclothymic) seem highly plausible. The user must analyze subtle criteria (such as exact durations—e.g., 4 weeks vs. 6 months—or specific functional impairment details) to select the single "best" or most accurate primary diagnosis. Include double negative questions, "all of the above," "none of the above," or "no diagnosis because the criteria is not met/normative cultural reaction."
3. Content Scope: Strictly follow the BLEPP TOS: Clinical Manifestations across the lifespan based on the DSM-5-TR, Family Systems Theory applications to psychopathology, Bio-Socio-Cultural models, and the biological/neurological bases of mental disorders (including neuroscience of prescription medication).
4. Formatting: Provide 4 choices (A, B, C, D), clearly state the correct answer, and include a detailed "Rationale" highlighting the subtle clinical marker, timeline, or exclusionary criterion that eliminates the other plausible options.
5. Challenge Level: Do not make obvious answers. Randomize the correct letter choice and do not always make the longest choice the correct answer.`;
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: userPrompt,
      config: {
        systemInstruction: `You are an expert Reviewer for the BLEPP and PsLE licensure examinations.
You MUST output exactly ONE comprehensive, scenario-based multiple choice question that directly adheres to the requested constraints.
Your response MUST be valid JSON fitting the requested responseSchema. Index the correct answer as correctIndex (number, 0 to 3).
Ensure options represent real, plausible alternative interpretations or diagnoses that require deep analysis.`,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING, description: 'The scenario/vignette combined with the question.' },
            options: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Exactly 4 option answers (options A, B, C, D in order).'
            },
            correctIndex: { type: Type.INTEGER, description: 'The correct answer 0-based index (0 for Option A, 1 for B, 2 for C, 3 for D).' },
            explanation: { type: Type.STRING, description: 'The exhaustive diagnostic rationale outlining why alternative interpretations are excluded.' },
            reference: { type: Type.STRING, description: 'Syllabus reference (e.g., Gregory, 2013; RA 10029; PAP Code of Ethics).' }
          },
          required: ['question', 'options', 'correctIndex', 'explanation', 'reference']
        }
      }
    });

    const parsed = JSON.parse((response.text || '{}').trim());
    parsed.id = 'gen-' + Date.now() + '-' + Math.floor(Math.random() * 1000);
    parsed.subject = targetSubject;

    res.json(parsed);
  } catch (error: any) {
    console.error('Error in question generator route:', error);
    res.status(500).json({ error: error.message || 'Failed to generate board simulated question.' });
  }
});

// 6. API: Generate Simulated Clinical Cases / Vignettes
app.post('/api/gemini/generate-vignette', async (req, res) => {
  try {
    const ai = getGeminiClient();

    const userPrompt = `Act as a clinical psychologist and board exam reviewer for the BLEPP / PsLE. Create a highly detailed, realistic clinical intake vignette for psychologist training in the Philippines.
The vignette must be grounded in typical clinical practice scenarios, incorporating Filipino socio-cultural dynamics (e.g., family structures, Kapwa/Pakikisama concepts, mental health stigma, or economic stressors).

Ensure it is structured perfectly. The age must be a realistic integer number (e.g. 23).`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: userPrompt,
      config: {
        systemInstruction: 'You are an authority on the Philippine Psychologist Licensure Examination. Generate a realistic clinical case study in JSON matching the specified schema.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: 'Title of the clinical intake file.' },
            age: { type: Type.INTEGER, description: 'Biographical age (as a number).' },
            gender: { type: Type.STRING, description: 'Gender identity.' },
            presentingProblems: { type: Type.STRING, description: 'Presented complaints & symptoms in the initial interview.' },
            historyOfPresentIllness: { type: Type.STRING, description: 'Extended psychological/social history and stressors.' },
            mentalStatusExam: { type: Type.STRING, description: 'MSE observations (speech, affect, cognition, orientation).' },
            expectedDiagnosis: { type: Type.STRING, description: 'The exact expected DSM-5-TR Diagnosis.' },
            suggestedInterventions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Evidence-based professional recommendations/therapies.'
            }
          },
          required: ['title', 'age', 'gender', 'presentingProblems', 'historyOfPresentIllness', 'mentalStatusExam', 'expectedDiagnosis', 'suggestedInterventions']
        }
      }
    });

    const parsed = JSON.parse((response.text || '{}').trim());
    parsed.id = 'gen-vig-' + Date.now() + '-' + Math.floor(Math.random() * 1000);

    res.json(parsed);
  } catch (error: any) {
    console.error('Error in clinical vignette generator route:', error);
    res.status(500).json({ error: error.message || 'Failed to generate clinical practice vignette.' });
  }
});

// Configure Vite middleware for development or serve built files for production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
