import { Question, CaseStudyVignette, PsychTest } from './types';

export const MOCK_QUESTIONS: Question[] = [
  // --- ABNORMAL PSYCHOLOGY ---
  {
    id: 'abn-1',
    subject: 'abnormal',
    question: 'A 28-year-old Filipina reports experiencing extreme anxiety when speaking in public or eating in restaurants. She fears that she will behave in a way that is highly embarrassing or humiliating, which would invite negative evaluation from others. These fears have caused her to decline career promotions. According to the DSM-5-TR, which is the most likely diagnosis?',
    options: [
      'Agoraphobia',
      'Social Anxiety Disorder (Social Phobia)',
      'Panic Disorder',
      'Generalized Anxiety Disorder (GAD)'
    ],
    correctIndex: 1,
    explanation: 'Social Anxiety Disorder is characterized by marked fear or anxiety about one or more social situations in which the individual is exposed to possible scrutiny by others. The fear of behaving in an embarrassing manner and receiving negative evaluation is central to the diagnosis, differentiating it from Generalized Anxiety (which involves a broad range of everyday worries) and Agoraphobia (which centers on inability to escape or get help).',
    reference: 'DSM-5-TR Section II: Anxiety Disorders'
  },
  {
    id: 'abn-2',
    subject: 'abnormal',
    question: 'Under DSM-5-TR criteria, what is the minimum duration of symptomatic presentation required for a diagnosis of Schizophrenia, including active-phase and prodromal or residual symptoms?',
    options: [
      'At least 1 month',
      'At least 3 months',
      'At least 6 months',
      'At least 12 months'
    ],
    correctIndex: 2,
    explanation: 'A diagnosis of Schizophrenia requires continuous signs of the disturbance persisting for at least 6 months. This 6-month period must include at least 1 month of active-phase symptoms (such as delusions, hallucinations, or disorganized speech) and may include periods of prodromal or residual symptoms.',
    reference: 'DSM-5-TR Section II: Schizophrenia Spectrum and Other Psychotic Disorders'
  },
  {
    id: 'abn-3',
    subject: 'abnormal',
    question: 'Which of the following is a primary clinical distinction between Bipolar I and Bipolar II Disorder under DSM-5-TR criteria?',
    options: [
      'Bipolar I requires at least one major depressive episode, while Bipolar II does not.',
      'Bipolar I requires the occurrence of at least one manic episode, whereas Bipolar II requires a hypomanic episode AND a major depressive episode.',
      'Bipolar II requires manic episodes with psychotic features, while Bipolar I does not.',
      'Bipolar I requires hypomanic episodes only, while Bipolar II requires full-fledged mania.'
    ],
    correctIndex: 1,
    explanation: 'Bipolar I Disorder requires the presence of at least one manic episode (depression is common but not strictly required for the diagnosis of Bipolar I). Bipolar II Disorder requires the occurrence of at least one hypomanic episode AND at least one major depressive episode, and there must never have been a manic episode.',
    reference: 'DSM-5-TR Section II: Bipolar and Related Disorders'
  },
  {
    id: 'abn-4',
    subject: 'abnormal',
    question: 'A client reports that for the past 2.5 years, he has felt chronically depressed, describing his mood as "low and blue" most of the day, for more days than not. He notes poor appetite, low energy, and low self-esteem, but denies any manic, hypomanic, or suicidal behavior. What is the most appropriate DSM-5-TR diagnosis?',
    options: [
      'Major Depressive Disorder, Chronic',
      'Cyclothymic Disorder',
      'Persistent Depressive Disorder (Dysthymia)',
      'Adjustment Disorder with Depressed Mood'
    ],
    correctIndex: 2,
    explanation: 'Persistent Depressive Disorder (Dysthymia) is diagnosed when a depressed mood is present for most of the day, for more days than not, for at least 2 years in adults (1 year in children/adolescents). Symptoms must include at least two vegetative/psychological signs (e.g., poor appetite, insomnia/hypersomnia, low self-esteem).',
    reference: 'DSM-5-TR Section II: Depressive Disorders'
  },

  // --- PSYCHOLOGICAL ASSESSMENT ---
  {
    id: 'ass-1',
    subject: 'assessment',
    question: 'In psychological testing, if a psychometrician administers the same test to the same group of test-takers at two different points in time to determine the consistency of the scores, they are establishing what type of reliability?',
    options: [
      'Internal Consistency Reliability',
      'Alternate-Form Reliability',
      'Inter-Scorer Reliability',
      'Test-Retest Reliability'
    ],
    correctIndex: 3,
    explanation: 'Test-retest reliability is established by administering the same assessment tool to the same sample of individuals on separate occasions and calculating the correlation coefficient between the first and second score sets.',
    reference: 'Gregory, R. J. (2016). Psychological Testing: History, Principles, and Applications.'
  },
  {
    id: 'ass-2',
    subject: 'assessment',
    question: 'A licensed psychologist is interpreting a client’s MMPI-2 profile and notes that Scale 1 (Hypochondriasis), Scale 2 (Depression), and Scale 3 (Hysteria) are elevated, forming what is classically referred to as:',
    options: [
      'The Neurotic Triad',
      'The Psychotic Tetrad',
      'The Cognitive Triad',
      'The Conversion Valley'
    ],
    correctIndex: 0,
    explanation: 'Scales 1 (Hs), 2 (D), and 3 (Hy) are collectively called the Neurotic Triad on the MMPI-2. When these scales are elevated, they suggest severe somatic preoccupation, sadness, depressive signs, and psychological factors manifesting in physical complaints.',
    reference: 'Butcher, J. M., et al. (2001). MMPI-2: Manual for Administration, Scoring, and Interpretation.'
  },
  {
    id: 'ass-3',
    subject: 'assessment',
    question: 'Which index on the Wechsler Adult Intelligence Scale - Fourth Edition (WAIS-IV) is specifically designed to measure the ability to hold information in immediate memory, perform a mental operation on it, and produce a result?',
    options: [
      'Verbal Comprehension Index (VCI)',
      'Perceptual Reasoning Index (PRI)',
      'Working Memory Index (WMI)',
      'Processing Speed Index (PSI)'
    ],
    correctIndex: 2,
    explanation: 'The Working Memory Index (WMI) of the WAIS-IV measures the ability to temporarily store and manipulate visual and auditory information in working memory. Subtests include Digit Span and Arithmetic.',
    reference: 'Wechsler, D. (2008). WAIS-IV Technical and Interpretive Manual.'
  },
  {
    id: 'ass-4',
    subject: 'assessment',
    question: 'When administering a Rorschach inkblot test using the Exner Comprehensive System, what does a "Determinant" code of "FC" represent?',
    options: [
      'Form-Color: Response is determined primarily by form/shape, with color as a secondary contributing factor.',
      'Color-Form: Response is determined primarily by color, with form as a secondary contributing factor.',
      'Pure Color: Response is determined solely by color with no form aspects.',
      'Form-Chiaroscuro: Texture is the main determinant of the form.'
    ],
    correctIndex: 0,
    explanation: 'In Exner Rorschach coding, "FC" refers to Form-Color, where a response is prompted primarily by the shape of the blot, but color is used as a secondary determinant (e.g., "This looks like a red bow tie because of the shape and also it is red"). "CF" denotes Color-Form (color is primary, shape secondary), and "C" is Pure Color.',
    reference: 'Exner, J. E. (2003). The Rorschach: A Comprehensive System.'
  },

  // --- COUNSELING & PSYCHOTHERAPY ---
  {
    id: 'cou-1',
    subject: 'counseling',
    question: 'Which therapeutic approach, developed by Viktor Frankl, focuses on helping clients discover unique personal meaning, transcend suffering, and recognize their personal agency and freedom of choice despite tragic or difficult circumstances?',
    options: [
      'Person-Centered Therapy',
      'Gestalt Therapy',
      'Logotherapy',
      'Reality Therapy'
    ],
    correctIndex: 2,
    explanation: 'Logotherapy (from the Greek "logos" meaning meaning/reason) is the existentialist therapy model developed by Viktor Frankl, which posits that the primary human drive is the "will to meaning." It emphasizes freedom of will, will to meaning, and meaning in life.',
    reference: 'Frankl, V. E. (1959). Man’s Search for Meaning.'
  },
  {
    id: 'cou-2',
    subject: 'counseling',
    question: 'According to Aaron Beck’s Cognitive Therapy, a client who instantly concludes, "I got a B on this quiz, which means I will flunk out of psychology and fail in my entire career," is displaying which cognitive distortion?',
    options: [
      'Catastrophizing / Magnification',
      'Personalization',
      'Emotional Reasoning',
      'Selective Abstraction'
    ],
    correctIndex: 0,
    explanation: 'Catastrophizing (or magnification/minimization) involves anticipating the absolute worst possible outcome from a minor event, magnifying errors, or viewing an inconvenience as a devastating failure.',
    reference: 'Beck, J. S. (2020). Cognitive Behavior Therapy: Basics and Beyond.'
  },
  {
    id: 'cou-3',
    subject: 'counseling',
    question: 'A counselor displays unconditional positive regard, congruence (genuineness), and accurate empathetic understanding. These three counselor characteristics are considered "necessary and sufficient conditions" for therapeutic personality change in which theoretical framework?',
    options: [
      'Rational Emotive Behavior Therapy (REBT)',
      'Adlerian Individual Psychology',
      'Client-Centered / Person-Centered Therapy',
      'Transaction Analysis (TA)'
    ],
    correctIndex: 2,
    explanation: 'Carl Rogers posited six conditions as necessary and sufficient for constructive change, led by Therapist Congruence (genuineness), Unconditional Positive Regard (acceptance), and Empathic Understanding.',
    reference: 'Rogers, C. R. (1957). The Necessary and Sufficient Conditions of Therapeutic Personality Change.'
  },
  {
    id: 'cou-4',
    subject: 'counseling',
    question: 'Under Republic Act No. 10029 (otherwise known as the Philippine Psychology Act of 2009), which governing body is directly empowered to formulate ethics guidelines and administer licensure examinations for psychologists and psychometricians?',
    options: [
      'Psychological Association of the Philippines (PAP)',
      'Professional Regulatory Board of Psychology under the PRC',
      'Philippine Mental Health Association (PMHA)',
      'Commission on Higher Education (CHED)'
    ],
    correctIndex: 1,
    explanation: 'The Professional Regulatory Board of Psychology (PRBOP), operating under the administrative authority of the Professional Regulation Commission (PRC), is the official body created by RA 10029 to regulate and license psychologists and psychometricians in the Philippines.',
    reference: 'Republic Act No. 10029 (Philippine Psychology Act of 2009)'
  },

  // --- CLINICAL PSYCHOLOGY ---
  {
    id: 'cli-1',
    subject: 'clinical',
    question: 'A clinical psychologist is conducting a mental status examination (MSE) and notices the client shifting rapidly from one topic to a completely different one, with only loose or tangential connections between thoughts. However, the client is lucid and speaks clearly. This observation is best documented in the MSE under the domain of:',
    options: [
      'Thought Content',
      'Perceptual Processes',
      'Thought Process/Form',
      'Sensorium and Cognitive Function'
    ],
    correctIndex: 2,
    explanation: 'The organization, path, or flow of a client’s thoughts is described under Thought Process (or thought form), which encompasses signs like flight of ideas, loose associations, tangentiality, or circumstantiality. Thought Content describes what the client is actually thinking about (e.g., delusions, obsessions, suicidal ideation).',
    reference: 'Sommers-Flanagan, J., & Sommers-Flanagan, R. (2017). Clinical Interviewing.'
  },
  {
    id: 'cli-2',
    subject: 'clinical',
    question: 'Which ethical concept protects clients from unauthorized disclosure of their personal disclosures during therapy sessions, but is legally bound to be breached if the client presents an imminent danger to themselves or others (under the Tarasoff "duty to protect/warn" guideline, as integrated into Philippine psychology practice)?',
    options: [
      'Informed Consent',
      'Confidentiality',
      'Internal Consistency',
      'Beneficence'
    ],
    correctIndex: 1,
    explanation: 'Confidentiality is an ethical duty to keep client information private. It is not absolute and must be breached in situations involving imminent harm to self or identified others, child/elder abuse, or court subpoenas.',
    reference: 'PRC Board of Psychology Resolution No. 03 Series of 2017 (Code of Ethics for Philippine Psychologists)'
  },
  {
    id: 'cli-3',
    subject: 'clinical',
    question: 'A clinical psychologist is practicing Dialectical Behavior Therapy (DBT) to treat a client with Borderline Personality Disorder. What are the four core module skills taught to clients in DBT?',
    options: [
      'Free Association, Catharsis, Resistance, Transference',
      'Mindfulness, Distress Tolerance, Emotion Regulation, Interpersonal Effectiveness',
      'Socratic Dialogue, Cognitive Reappraisal, Activity Scheduling, Exposure',
      'Empathy, Conformance, Genuineness, Reflection'
    ],
    correctIndex: 1,
    explanation: 'Marsha Linehan’s Dialectical Behavior Therapy (DBT) relies heavily on skills training across four specific modules: Mindfulness, Distress Tolerance, Emotion Regulation, and Interpersonal Effectiveness.',
    reference: 'Linehan, M. M. (2014). DBT Skills Training Manual.'
  },
  {
    id: 'cli-4',
    subject: 'clinical',
    question: 'Under Republic Act No. 11036 (The Philippine Mental Health Act), what is the key legal protective mandate regarding the human rights of service users receiving clinical psychological interventions?',
    options: [
      'Mental health service users must be confined to hospital quarters immediately upon receiving any diagnosis.',
      'Service users have the right to receive evidence-based services in the least restrictive environment possible and give fully informed consent.',
      'Licensed clinical psychologists have the absolute authority to enforce medications or detention without family consultation.',
      'Only psychometricians are authorized to establish involuntary confinement under RA 11036.'
    ],
    correctIndex: 1,
    explanation: 'Republic Act No. 11036 details the right of mental health service users to full civil, political, economic, social, and clinical protection, asserting their right to evidence-based services while emphasizing informed consent and treatment within the least restrictive setting.',
    reference: 'Republic Act No. 11036 (The Philippine Mental Health Act)'
  },
  {
    id: 'eth-1',
    subject: 'ethics',
    question: 'Under Republic Act No. 10029 (The Philippine Psychology Act of 2009), which body is empowered to regulate the practice of psychology and psychometrics in the Philippines?',
    options: [
      'The Professional Regulatory Board of Psychology under the PRC',
      'The Psychological Association of the Philippines (PAP)',
      'The Department of Health (DOH)',
      'The Philippine Psychiatric Association (PPA)'
    ],
    correctIndex: 0,
    explanation: 'RA 10029 created the Professional Regulatory Board of Psychology under the Professional Regulation Commission (PRC) to oversee licensing, registration, and regulation of psychologists and psychometricians.',
    reference: 'Republic Act No. 10029 Section 4'
  },
  {
    id: 'eth-2',
    subject: 'ethics',
    question: 'According to the PAP Code of Ethics, if a psychologist or psychometrician learns of a colleague violating ethical guidelines, what is the initial recommended action?',
    options: [
      'Immediately file a formal lawsuit in court.',
      'Report the colleague to the local news media.',
      'Bring the issue to the attention of the individual in an informal, collaborative attempt to resolve it, if appropriate and no harm is imminent.',
      'Publicly shame them on professional social media forums.'
    ],
    correctIndex: 2,
    explanation: 'The Code of Ethics recommends seeking an informal resolution by bringing the ethical issue to the individual\'s attention first, provided an informal resolution is appropriate and does not violate confidentiality or compromise client safety.',
    reference: 'PAP Code of Ethics Principle V'
  },
  {
    id: 'eth-3',
    subject: 'ethics',
    question: 'Under Republic Act No. 11036 (The Philippine Mental Health Act), involuntary confinement or treatment of a service user can only be initiated under which of the following conditions?',
    options: [
      'When the patient refuses to answer any psychometric test questions.',
      'When there is an imminent risk of serious harm to themselves or others, or deep incapacity, as certified by a mental health professional.',
      'Whenever the employer or landlord requests it due to behavioral complaints.',
      'Only if a licensed psychiatrist and psychologist are married to each other.'
    ],
    correctIndex: 1,
    explanation: 'RA 11036 dictates that involuntary treatment or confinement is an exception and can only be done when a clinical assessment shows a mental health condition exists and there is an imminent risk of harm to self/others, as certified by authorized mental health professionals.',
    reference: 'Republic Act No. 11036 Section 17'
  }
];

export const MOCK_CASE_VIGNETTES: CaseStudyVignette[] = [
  {
    id: 'vignette-1',
    title: 'The Overwhelmed Project Lead',
    age: 34,
    gender: 'Female',
    presentingProblems: 'Complains of intense chest pains, heart palpitations, shortness of breath, and a choking sensation. These experiences occur suddenly and unexpectedly, peaking within 10 minutes. Because of this, she has developed an overwhelming fear of having another attack in places where escape might be difficult or embarrassing, such as taking the MRT train to work.',
    historyOfPresentIllness: 'The somatic symptoms began 4 months ago when she was appointed as the regional project director. She has since visited the emergency department three times, but all ECGs, cardiac enzymes, and physical investigations are completely clear. She isolated herself at home, taking long sick leaves, fearing a catastrophic heart failure or "going crazy" if she departs her safe house.',
    mentalStatusExam: 'Slightly anxious facial expressions, speaks rapidly when describing her physiological attacks. Cognitive capability is unimpaired. Shows great insight that her physical complaints might be linked to stress, but is incapacitated by the recurrent fear.',
    expectedDiagnosis: 'Panic Disorder with comorbid Agoraphobia',
    suggestedInterventions: [
      'Cognitive CBT for Panic: Psychoeducation about the fight-or-flight response, cognitive restructuring of catastrophic misinterpretations of physical sensations.',
      'Interoceptive Exposure: Intentional, controlled exposure to somatic cues (e.g., hyperventilating, spinning in a chair) to desensitize the client’s conditioned fear of panic.',
      'In Vivo Exposure / Gradual Desensitization: Gradually traveling on public transit (e.g., starting with brief walks near train stations, then boarding short MRT stations with her therapist or support system).'
    ]
  },
  {
    id: 'vignette-2',
    title: 'Chronic Self-Doubt and Mood Shifts',
    age: 23,
    gender: 'Male',
    presentingProblems: 'Extreme emotional volatility, chronic feelings of emptiness, and intense difficulties maintaining relationships. Describes a cycle of falling deeply in love with a partner, praising them as "absolute perfection," and then abruptly switching to intense anger, abandonment fears, and labeling them as "cruel and abusive" after minor scheduling changes.',
    historyOfPresentIllness: 'Has histories of recurrent non-suicidal self-injury (cutting on forearms) during relationship arguments to "dampen the emotional pain." Reportedly has had 5 romantic relationships in the last 2 years, all ending in dramatic arguments. Confesses that he doesn’t really know "who he is," regularly shifting his career goals, sexual identity, style of dress, and core values based on whom he is socializing with.',
    mentalStatusExam: 'Highly reactive affect, shifting from laughter to tearfulness. Speaks intensely. Intellection is clear. Denies current active suicidal intent but shows chronic suicidal ideation.',
    expectedDiagnosis: 'Borderline Personality Disorder (BPD)',
    suggestedInterventions: [
      'Dialectical Behavior Therapy (DBT): Formulate weekly individual therapy sessions paired with active skills training groups focusing on mindfulness and distress tolerance.',
      'Validation & Dialectic: Emphasize validation of current emotional pain while encouraging functional behavior change.',
      'Safety Planning: Formulate a highly structured, collaborative written crisis response plan.'
    ]
  },
  {
    id: 'vignette-3',
    title: 'The Isolated Technical Genius',
    age: 29,
    gender: 'Male',
    presentingProblems: 'Social detachment, flat affect, and persistent lack of interest in close interpersonal connections. The client was referred by human resources because he has resided in total isolation, has declined all corporate team activities, and works purely during night shifts to avoid conversations with colleagues.',
    historyOfPresentIllness: 'His family reports he has never had close companions, has never engaged in romantic/sexual relationships, and explicitly enjoys solitary pastimes like coding or playing video games alone in a dark room. When asked, he calmly states he feels no sadness, doesn\'t feel lonely, and doesn\'t care what others think of him (denying any anxiety or fear of social judgment).',
    mentalStatusExam: 'Appears neat but completely expressionless. Rare eye contact. Speech is monotone and sparse. Thought process is organized, and thought content is completely devoid of psychotic or depressive themes.',
    expectedDiagnosis: 'Schizoid Personality Disorder',
    suggestedInterventions: [
      'Collaborative Goal Setting: Respect the client\'s low desire for socialization while focusing on practical coping and vocational functioning.',
      'Social Skills Training: If client consents, practice role-playing daily life scenarios to ease occupational/interpersonal tasks.',
      'Gradual Cognitive Appraisal: Examine core beliefs related to safety in independence vs. connection to others.'
    ]
  }
];

export const PSYCH_TEST_LIBRARY: PsychTest[] = [
  {
    id: 'test-1',
    name: 'Minnesota Multiphasic Personality Inventory-2',
    acronym: 'MMPI-2',
    type: 'Objective Personality',
    description: 'A widely used objective personality inventory designed to assist in clinical diagnosis and assess psychopathology. It consists of 567 true/false items.',
    clinicalUtility: 'Assesses major clinical syndromes (e.g., depression, paranoia, schizophrenia) and provides sturdy validation scales (L, F, K) to capture lying, faking-hot, or defensive responding styles.',
    keyScales: [
      'L (Lie) Scale: Measures naive attempts to present oneself in an overly favorable moral light.',
      'F (Infrequency) Scale: Detects unusual or atypical responses, indicating faking-bad or high distress.',
      'K (Correction) Scale: Measures defensiveness and clinical psychological sophistication.',
      'Scale 2 (Depression): Assesses depressive symptoms, dysphoria, and hopelessness.',
      'Scale 7 (Psychasthenia): Assesses anxiety, obsession, and perfectionist traits.'
    ],
    phContextTip: 'In the Philippines, the MMPI-2 is standard in neuropsychiatric screenings, military/police selections, and forensic cases. Mind the K scale, as Filipinos tend to score slightly higher on defensiveness due to cultural norms concerning "pakikisama" and loss of face ("hiya").'
  },
  {
    id: 'test-2',
    name: 'Wechsler Adult Intelligence Scale - Fourth Edition',
    acronym: 'WAIS-IV',
    type: 'Cognitive/Intelligence',
    description: 'An individually administered clinical test of intellectual ability for adults aged 16 to 90. Includes 10 core subtests and 5 supplemental subtests.',
    clinicalUtility: 'Provides a Full Scale IQ (FSIQ) scoring metric alongside index scores assessing specific cognitive domains.',
    keyScales: [
      'Verbal Comprehension Index (VCI): Measures verbal reasoning and concept formation (e.g., Vocabulary, Similarities).',
      'Perceptual Reasoning Index (PRI): Measures fluid intelligence and spatial processing (e.g., Block Design, Matrix Reasoning).',
      'Working Memory Index (WMI): Measures attention, concentration, and mental manipulation (e.g., Digit Span, Arithmetic).',
      'Processing Speed Index (PSI): Measures mental speed and motor coordination (e.g., Coding, Symbol Search).'
    ],
    phContextTip: 'In the Philippines, the WAIS-IV is the gold standard for diagnosing intellectual disabilities, learning disorders, and neurological deficits. Ensure that the test-taker has sufficient English or Filipino fluency, and document standard deviations carefully.'
  },
  {
    id: 'test-3',
    name: 'Thematic Apperception Test',
    acronym: 'TAT',
    type: 'Projective Personality',
    description: 'A projective assessment created by Henry Murray where clients are shown ambiguous picture cards and asked to create a beginning, middle, and end story containing the characters’ thoughts and feelings.',
    clinicalUtility: 'Unveils unconscious needs (e.g., Need for Achievement, Affiliation, Power), core environmental conflicts (press), and defense mechanisms by projecting them onto ambiguous human depictions.',
    keyScales: [
      'Need for Achievement (n Ach)',
      'Need for Affiliation (n Aff)',
      'Need for Power (n Power)',
      'Presses: Obstacles or actions from others in the environment.'
    ],
    phContextTip: 'Frequently used in pre-employment clinical profiles of executive personnel in major domestic banks or firms. Evaluators must look for culturally bound narratives (e.g., tight mother-family ties, duty to family versus personal aspiration), which reflect local behavioral schemas.'
  },
  {
    id: 'test-4',
    name: 'Bender Visual-Motor Gestalt Test, Sec. Ed.',
    acronym: 'Bender-Gestalt II',
    type: 'Neuropsychological',
    description: 'A brief, expressive test measuring visual-motor integration skills and developmental abilities in individuals aged 4 to 85+. Involves copying 16 geometric designs page-by-page.',
    clinicalUtility: 'Screens for organic neuropsychological brain damage, learning disorders, and developmental delay patterns.',
    keyScales: [
      'Copy Phase: Client copies drawings directly.',
      'Recall Phase: Client redraws figures from memory after a brief pause.',
      'Global Scoring System: Assesses rotational errors, intersections, overlaps, and fragmentation.'
    ],
    phContextTip: 'Often used alongside the WAIS-IV in clinical assessments to differentiate cognitive/personality disorders from genuine neuropathology (e.g., traumatic brain injury, dementia, or substances).'
  },
  {
    id: 'test-5',
    name: 'Sixteen Personality Factor Questionnaire Fifth Edition',
    acronym: '16PF',
    type: 'Objective Personality',
    description: 'An objective, comprehensive test measuring key primary personality traits developed by Raymond Cattell. Consists of 185 multiple-choice items.',
    clinicalUtility: 'Maps out normal personality profiles across 16 primary factors plus 5 global/second-order factors (Extraversion, Anxiety, Tough-Mindedness, Independence, Self-Control).',
    keyScales: [
      'Warmth (A), Reasoning (B), Emotional Stability (C), Dominance (E), Liveliness (F)',
      'Rule-Consciousness (G), Social Boldness (H), Sensitivity (I), Vigilance (L)',
      'Abstractedness (M), Privateness (N), Apprehension (O), Openness to Change (Q1)',
      'Self-Reliance (Q2), Perfectionism (Q3), Tension (Q4)'
    ],
    phContextTip: 'Ubiquitous in industry recruitment profiles and counseling settings across Philippine universities. Useful for career consulting and identifying general team-building characteristics.'
  },
  {
    id: 'test-6',
    name: 'NEO Personality Inventory 3',
    acronym: 'NEO-PI-3',
    type: 'Objective Personality',
    description: 'A standard evaluation tool for normal adult personality utilizing the Big Five/Five-Factor Model (FFM) framework, designed by Costa & McCrae. Contains 240 items.',
    clinicalUtility: 'Provides comprehensive profiles of Neuroticism (N), Extraversion (E), Openness (O), Agreeableness (A), and Conscientiousness (C), along with 30 underlying facet scales.',
    keyScales: [
      'Neuroticism (N): Anxiety, Angry Hostility, Depression, Self-Consciousness, Impulsiveness, Vulnerability.',
      'Extraversion (E): Warmth, Gregariousness, Assertiveness, Activity, Excitement-Seeking, Positive Emotions.',
      'Openness (O): Fantasy, Aesthetics, Feelings, Actions, Ideas, Values.',
      'Agreeableness (A): Trust, Straightforwardness, Altruism, Compliance, Modesty, Tender-Mindedness.',
      'Conscientiousness (C): Competence, Order, Dutifulness, Achievement Striving, Self-Discipline, Deliberation.'
    ],
    phContextTip: 'Highly researched test for educational counseling and performance projections in office setups in Manila and Cebu. Great to contrast with MMPI-2 because NEO measures healthy traits rather than clinical pathology.'
  },
  {
    id: 'test-7',
    name: 'Rorschach Inkblot Test',
    acronym: 'Rorschach',
    type: 'Projective Personality',
    description: 'A master clinical projective test featuring ten symmetrical inkblots (5 achromatic, 2 black/red, 3 chromatic) created by Hermann Rorschach.',
    clinicalUtility: 'Reveals the structural organization of personality, emotional integration, cognitive schemas, and ego-defense strategies by analyzing perception patterns (using Exner’s Comprehensive System or R-PAS).',
    keyScales: [
      'Location: Whole (W), Common Detail (D), Unusual Detail (Dd), Space (S).',
      'Determinants: Form (F), Color (C), Movement (M), Shading (T/V/Y).',
      'Content: Human (H), Animal (A), Anatomy (An), Blood (Bl).',
      'Popular Responses (P): Measures standard, culturally-normative consensus perceptions.'
    ],
    phContextTip: 'A legendary tool in clinical trials and heavy assessment clinics in the Philippines. Mind the developmental and emotional interpretation limits. High color responses index strong emotional reactors!'
  },
  {
    id: 'test-8',
    name: 'Sacks Sentence Completion Test',
    acronym: 'SSCT',
    type: 'Projective Personality',
    description: 'A semi-structured projective instrument consisting of 60 incomplete sentence stems. Designed to prompt quick subjective projections across key human relations.',
    clinicalUtility: 'Pinpoints emotional conflicts, defense orientations, and adjustment dynamics across 4 main life categories: Family, Sex, Interpersonal Relations, and Self-Concept.',
    keyScales: [
      'Family Category: Mother, Father, Family Unit attitudes.',
      'Sex Category: Attitudes toward women, heterosexual relationships, or marital unions.',
      'Interpersonal Relations: Attitudes toward friends, colleagues, authority figures, and supervisors.',
      'Self-Concept: Fears, guilt, goals, past/future outlooks, and general coping.'
    ],
    phContextTip: 'Exceptionally popular in Philippine psychometrics due to its quick administration and rich qualitative feedback. Ideal for counseling interviews and detecting underlying family tensions.'
  },
  {
    id: 'test-9',
    name: 'House-Tree-Person & Draw-A-Person Test',
    acronym: 'HTP / DAP',
    type: 'Projective Personality',
    description: 'Expressive drawing projectile tests where test-takers draw standard objects on separate blank sheets, followed by a post-drawing structured questionnaire.',
    clinicalUtility: 'Elicits projections of self-image, somatic attitudes, family environments, domestic conflicts, and defense patterns.',
    keyScales: [
      'House: Reflects home life, safety, domestic relationships, and warmth.',
      'Tree: Represents core growth, vitality, natural development, and deep subconscious states.',
      'Person: Symbolizes actual self-concept, body image, and interpersonal social interactions.'
    ],
    phContextTip: 'A primary assessment component in local diagnostic and educational profiles. Highly valued for non-verbal or anxious subjects, especially children in the Philippines where drawing is intuitive.'
  },
  {
    id: 'test-10',
    name: "Raven's Progressive Matrices",
    acronym: 'RPM',
    type: 'Cognitive/Intelligence',
    description: 'A non-verbal, group-administered intelligence test measuring observation and logical reasoning skills. Contains sets of visual geometric matrices with missing elements.',
    clinicalUtility: 'Measures Spearman’s general intelligence factor ("g") and fluid reasoning ability with zero linguistic barrier.',
    keyScales: [
      'Standard Progressive Matrices (SPM): For general normal adults and adolescents.',
      'Coloured Progressive Matrices (CPM): For children, elderly, and clinically weak profiles.',
      'Advanced Progressive Matrices (APM): For high-functioning individuals, managers, and scholarship selectees.'
    ],
    phContextTip: 'Indispensable in bilingual or multilingual environments in the Philippines, neutralizing language bias in intellectual checks across regions.'
  },
  {
    id: 'test-11',
    name: 'Culture Fair Intelligence Test',
    acronym: 'CFIT',
    type: 'Cognitive/Intelligence',
    description: 'A non-verbal intelligence test designed by Raymond Cattell to measure fluid intelligence (gf) without the confounding effect of scholastic education or verbal talent.',
    clinicalUtility: 'Estimates intellectual capacity cleanly across visual puzzles, series completion, classification, and topology matrices.',
    keyScales: [
      'Scale 1: For children aged 4-8 or individuals with developmental delays.',
      'Scale 2: For general adolescents and adults (most common board topic).',
      'Scale 3: For high-ability adults, executives, and graduate test-takers.'
    ],
    phContextTip: 'Commonly queried in Philippine board questions regarding "fairness" and environmental bias. Great for assessing raw cognitive capability in rural or underprivileged student pools.'
  },
  {
    id: 'test-12',
    name: 'Stanford-Binet Intelligence Scales Fifth Edition',
    acronym: 'SB5',
    type: 'Cognitive/Intelligence',
    description: 'An individually administered cognitive ability assessment for individuals aged 2 to 85+. Measures intelligence across five crucial cognitive domains.',
    clinicalUtility: 'Yields a Full Scale IQ (FSIQ), Verbal IQ (VIQ), and Nonverbal IQ (NVIQ), alongside detailed domain factor indexes.',
    keyScales: [
      'Fluid Reasoning: Verbal/Nonverbal problem solutions.',
      'Knowledge: Learned facts, definitions, and environmental familiarity.',
      'Quantitative Reasoning: Mathematics, numerical patterns, and mathematical word logic.',
      'Visual-Spatial Processing: Assembling puzzle parts, geometry, and spatial directions.',
      'Working Memory: Holding information active (e.g., Block Span, Last Word).'
    ],
    phContextTip: 'Widely used in specialized Philippine schools to catalog gifted children or diagnose severe learning deficits. Essential for school psychologists.'
  },
  {
    id: 'test-13',
    name: 'Millon Clinical Multiaxial Inventory-IV',
    acronym: 'MCMI-IV',
    type: 'Objective Personality',
    description: 'A premier objective diagnostics personality test specifically aligned to DSM-5 personality disorders and clinical syndromes. Consists of 195 true/false items.',
    clinicalUtility: 'Assesses severe clinical traits, personality pathologies (e.g., Borderline, Narcissistic, Antisocial) and major emotional syndromes.',
    keyScales: [
      'Personality Patterns: Schizoid, Avoidant, Melancholic, Dependent, Histrionic, Narcissistic, Antisocial, Sadistic, Compulsive, Negativistic, Masochistic.',
      'Severe Pathologies: Schizotypal, Borderline, Paranoid.',
      'Clinical Syndromes: Generalized Anxiety, Somatoform, Bipolar, Dysthymia, Substance use.',
      'Severity Checks: Disclosure, Desirability, Debasement.'
    ],
    phContextTip: 'Increasingly standard in private clinics and psychiatric consultation hospitals in Manila. Ideal for psychologists doing serious psychiatric triage.'
  }
];
