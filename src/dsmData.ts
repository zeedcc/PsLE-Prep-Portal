// Automatically generated from Google Sheets data. DO NOT EDIT DIRECTLY.
export interface DSMDisorder {
  code: string;
  name: string;
  category: 'Neurodevelopmental' | 'Schizophrenia-Psychotic' | 'Anxiety-OCD-Trauma' | 'Mood-Suicide' | 'Personality-Clusters' | 'Eating-Sleep' | 'Neurocognitive-Others';
  durationRequired: string;
  criteriaSummary: string[];
  differentials: string[];
  clinicalGem: string;
  specifiers?: string[];
}

export const DSM_DATA: DSMDisorder[] = [
  {
    "code": "DSM5-ANXI-1",
    "name": "Separation Anxiety Disorder",
    "category": "Anxiety-OCD-Trauma",
    "durationRequired": "Children/Adolescents: ≥4 weeks\nAdults: ≥6 months",
    "criteriaSummary": [
      "Key Feature: Developmentally inappropriate and excessive fear or anxiety concerning separation from attachment figures.",
      "Must meet ≥3 of 8:",
      "1) Distress anticipating/experiencing separation",
      "2) Worry about losing attachment figures",
      "3) Worry about untoward events causing separation",
      "4) Reluctance to go out/school",
      "5) Fear of being alone",
      "6) Refusal to sleep away from home",
      "7) Nightmares about separation",
      "8) Physical symptoms (nausea, headache) when separated"
    ],
    "differentials": [
      "Generalized anxiety disorder (GAD)",
      "Panic Disorder",
      "Agoraphobia",
      "Conduct Disorder",
      "Bereavement",
      "Major depressive disorder and bipolar disorders",
      "Social anxiety disorder",
      "Posttraumatic stress disorder (PTSD)"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\nAcute Anxiety: STUDENTS Fear C's\n\nSweating\nTrembling\nUnsteadiness/dizziness\nDissociation\nElevated heart rate\nNausea\nTingling\nShortness of breath\n\nFear of dying/losing control/going crazy\n\nChest pain\nChills\nChoking\n\nChronic Anxiety: MISERA-ble\n\nMuscle tension\nIrritability\nSleep difficulty\nEnergy ↓\nRestlessness\nAttention ↓\n\n⏳ ONSET: • typically childhood\n• can occur in adulthood\n\n🤝 COMORBIDITIES:\n• Specific Phobia\n• GAD\n• Panic Disorder\n• Agoraphobia\n• OCD\n• Personality Disorders\n\n🧬 ETIOLOGY:\n• environmental: life stress, loss, moving\n\n• genetic: high heritability (up to 73% in community samples)\n\n🗣️ PSYCHOTHERAPY:\n• CBT - involves psychoeducation, cognitive restructuring to challenge catastrophic thinking about separation, and graduated exposure to separation to reduce avoidance behaviors and build distress tolerance\n\n💊 PHARMACOTHERAPY:\n• SSRIs (e.g., Fluoxetine, fluvoxamine, and sertraline) - inhibits serotonin reuptake, increasing synaptic serotonin to regulate mood/anxiety\n→ used if CBT is insufficient \n→ reduces baseline hyperarousal\n\nNOTE!! Benzodiazepines should never be used"
  },
  {
    "code": "DSM5-ANXI-2",
    "name": "Selective Mutism",
    "category": "Anxiety-OCD-Trauma",
    "durationRequired": "≥1 month (not limited to the 1st month of school)",
    "criteriaSummary": [
      "Key Feature: Consistent failure to speak in specific social situations where there is an expectation for speaking, despite speaking in other situations.",
      "Must meet all:",
      "1) Failure to speak in specific situations",
      "2) Interferes with educational/occupational achievement",
      "3) Not attributable to lack of knowledge of the spoken language",
      "4) Not better explained by a communication disorder"
    ],
    "differentials": [
      "Communication Disorders (language disorder, stuttering, etc.)",
      "Neurodevelopmental Disorders / Psychotic Disorders",
      "Social Anxiety Disorder"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\nCATS don't talk at school\n\nConsistent failure to speak in specific situations\nAble to speak in other situations (e.g., home)\nTakes more than 1 month (not just adjustment period)\nSocial/school settings are the usual trigger\n\n⏳ ONSET: • usually before age 5\n\n🤝 COMORBIDITIES:\n• Social Anxiety Disorder (extremely high)\n• Separation Anxiety\n• Specific Phobia\n\n🧬 ETIOLOGY:\n• temperamental: behavioral inhibition, negative affectivity\n\n• environmental: controlling or overprotective parents\n\n🗣️ PSYCHOTHERAPY:\n• CBT/Behavioral Therapy - utilizes stimulus fading and shaping to systematically desensitizes the child to speaking\n\n💊 PHARMACOTHERAPY:\n• SSRIs (e.g., Fluoxetine) - used for severe, refractory cases to lower the underlying social anxiety threshold, making behavioral interventions more effective"
  },
  {
    "code": "DSM5-ANXI-3",
    "name": "Specific Phobia",
    "category": "Anxiety-OCD-Trauma",
    "durationRequired": "≥6 months",
    "criteriaSummary": [
      "Key Feature: Marked fear or anxiety about a specific object or situation (e.g., flying, heights, animals, seeing blood).",
      "Must meet all:",
      "1) Marked fear/anxiety about object",
      "2) Object almost always provokes immediate fear",
      "3) Object is actively avoided",
      "4) Fear is out of proportion to actual danger"
    ],
    "differentials": [
      "Agoraphobia",
      "Social Anxiety Disorder",
      "Separation Anxiety Disorder",
      "Panic Disorder",
      "OCD",
      "PTSD — A phobia can develop after a traumatic event — but so can PTSD. Key",
      "Eating Disorders",
      "Psychotic Disorders"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • usually early childhood (7-11 yrs)\n• situational often later\n\n🤝 COMORBIDITIES:\n• Other anxiety disorders\n• Depressive disorders\n• Substance use disorders\n\n🧬 ETIOLOGY:\n• temperamental: neuroticism\n\n• environmental: traumatic encounter with the object, observational learning (seeing others fear it), informational transmission\n\n🗣️ PSYCHOTHERAPY:\n• Exposure Therapy (CBT) - systematic desensitization or flooding where the patient is exposed to fear hierarchy in vivo or virtually to extinguish the conditioned fear response via habituation and inhibitory learning\n\n💊 PHARMACOTHERAPY:\n• typically not indicated\n\n• Benzodiazepines (e.g., Lorazepam) may be used PRN for infrequent, unavoidable exposures (like flying)\n→ they enhance GABA to cause acute sedation/anxiolysis",
    "specifiers": [
      "Animal",
      "Natural environment",
      "Blood-injection-injury",
      "Situational",
      "Other"
    ]
  },
  {
    "code": "DSM5-ANXI-4",
    "name": "Social Anxiety Disorder",
    "category": "Anxiety-OCD-Trauma",
    "durationRequired": "≥6 months",
    "criteriaSummary": [
      "Key Feature: Marked fear or anxiety about one or more social situations in which the individual is exposed to possible scrutiny by others.",
      "Must meet all:",
      "1) Fear of situations where scrutiny is possible",
      "2) Fear of acting in a humiliating way (negative evaluation)",
      "3) Social situations almost always provoke fear",
      "4) Situations are avoided",
      "5) Fear is out of proportion"
    ],
    "differentials": [
      "Normal Shyness",
      "Agoraphobia",
      "Panic Disorder",
      "GAD",
      "Separation Anxiety Disorder",
      "Specific Phobia",
      "Selective Mutism",
      "MDD"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • median age: 13 years\n\n🤝 COMORBIDITIES:\n• Other anxiety disorders\n• Major Depressive Disorder\n• Substance Use Disorders (often self-medication)\n\n🧬 ETIOLOGY:\n• temperamental: behavioral inhibition\n\n• genetic: gene-environment interaction, highly heritable\n\n🗣️ PSYCHOTHERAPY:\n• CBT - cognitive restructuring targets maladaptive beliefs about social performance; in-vivo exposure exercises challenge social fears\n\n• Interpersonal Psychotherapy (IPT)\n- family-based treatment\n→ better than individual treatment if parents\nalso have an anxiety disorder\n\n💊 PHARMACOTHERAPY:\n• SSRIs (Sertraline, Paroxetine, Paxil, Zoloft) / SNRIs (Venlafaxine) - downregulates 5-HT receptors over time, reducing amygdala hyperreactivity to social threats\n\n• D-cycloserine (DCS) + CBT treatments =\nenhanced effect of treatment",
    "specifiers": [
      "Performance only"
    ]
  },
  {
    "code": "DSM5-ANXI-5",
    "name": "Panic Disorder",
    "category": "Anxiety-OCD-Trauma",
    "durationRequired": "≥1 month of worry/avoidance after an attack",
    "criteriaSummary": [
      "Key Feature: Recurrent and unexpected panic attacks with subsequent persistent concern about having more attacks.",
      "Must meet:",
      "A) Recurrent unexpected panic attacks",
      "B) At least 1 attack followed by ≥1 month of:",
      "1) Persistent worry about additional attacks/consequences, OR",
      "2) Maladaptive change in behavior (avoidance)",
      "C) Attack needs ≥4 of 13 symptoms:",
      "palpitations",
      "sweating",
      "trembling",
      "shortness of breath",
      "choking",
      "chest pain",
      "nausea",
      "dizziness",
      "chills/heat",
      "paresthesias",
      "derealization/depersonalization",
      "fear of losing control",
      "fear of dying"
    ],
    "differentials": [
      "Other Specified / Unspecified Anxiety Disorder",
      "Anxiety Due to Another Medical Condition",
      "Substance",
      "Other Anxiety Disorders with Panic Attacks"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\nSTUDENTS Fear C's\n\nSweating\nTrembling\nUnsteadiness/dizziness\nDissociation\nElevated heart rate\nNausea\nTingling\nShortness of breath\n\nFear of dying/losing control/going crazy\n\nChest pain\nChills\nChoking\n\n⏳ ONSET: • median age: 20-24 years\n\n🤝 COMORBIDITIES:\n• Agoraphobia\n• Major Depressive Disorder\n• Bipolar Disorder\n• Mild Alcohol Use Disorder\n\n🧬 ETIOLOGY:\n• temperamental: negative affectivity, anxiety sensitivity (belief that physical symptoms are harmful)\n\n• genetic: multiple genes conferring vulnerability to stress\n\n🗣️ PSYCHOTHERAPY:\n• CBT (Panic Control Treatment / PCT) - involves interoceptive exposure (intentionally inducing physical sensations like spinning or hyperventilating to prove they are harmless) to extinguish the conditioned fear of physical somatic sensations\n\n• Psychodynamic therapy has also been used in the treatment of panic disorder\n\n💊 PHARMACOTHERAPY:\n• SSRIs/SNRIs - prevent attacks by regulating serotonin/norepinephrine\n\n• Benzodiazepines (Alprazolam) - provide rapid relief by enhancing GABAA receptors but carry dependence risks",
    "specifiers": [
      "None (Panic attack can be a specifier for other disorders)"
    ]
  },
  {
    "code": "DSM5-ANXI-6",
    "name": "Agoraphobia",
    "category": "Anxiety-OCD-Trauma",
    "durationRequired": "≥6 months",
    "criteriaSummary": [
      "Key Feature: Marked fear or anxiety about situations from which escape might be difficult or help might not be available in the event of panic-like symptoms.",
      "Must fear ≥2 of 5 situations:",
      "1) Using public transportation",
      "2) Being in open spaces",
      "3) Being in enclosed places",
      "4) Standing in line or being in a crowd",
      "5) Being outside of the home alone. Situations are avoided, require a companion, or endured with intense fear."
    ],
    "differentials": [
      "Specific Phobia (Situational)",
      "Separation Anxiety Disorder",
      "Social Anxiety Disorder",
      "Panic Disorder",
      "Acute Stress Disorder / PTSD",
      "Major Depressive Disorder",
      "Other Medical Conditions"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • late adolescence / early adulthood\n• most cases begin after age 13 and before 35\n\n🤝 COMORBIDITIES:\n• Panic Disorder\n• Specific Phobias\n• MDD\n• PTSD\n• Alcohol Use Disorder\n\n🧬 ETIOLOGY:\n• temperamental: behavioral inhibition, anxiety sensitivity\n\n• environmental: negative childhood events\n\n• genetic: high heritability (61%)\n\n🗣️ PSYCHOTHERAPY:\n• CBT with Graduated Exposure - therapists help patients build a hierarchy of feared locations and systematically enter them until anxiety subsides, promoting habituation and increasing self-efficacy\n\n💊 PHARMACOTHERAPY:\n• SSRIs/SNRIs - modulate monoamines to reduce overall anxiety tone, making it easier for the patient to engage in exposure therapy",
    "specifiers": [
      "None."
    ]
  },
  {
    "code": "DSM5-ANXI-7",
    "name": "Generalized Anxiety Disorder (GAD)",
    "category": "Anxiety-OCD-Trauma",
    "durationRequired": "≥6 months",
    "criteriaSummary": [
      "Key Feature: Excessive anxiety and worry (apprehensive expectation), occurring more days than not, about a number of events or activities.",
      "Must meet:",
      "1) Excessive worry more days than not",
      "2) Difficulty controlling the worry",
      "3) Requires ≥3 of 6 physical symptoms (only 1 required for children):",
      "restlessness/keyed up",
      "easily fatigued",
      "difficulty concentrating/mind going blank",
      "irritability",
      "muscle tension",
      "sleep disturbance"
    ],
    "differentials": [
      "Anxiety Due to a Medical Condition",
      "Substance/Medication",
      "Social Anxiety Disorder",
      "OCD",
      "PTSD / Adjustment Disorder",
      "Depressive, Bipolar, and Psychotic Disorders",
      "Other Childhood Disorders"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\nBESKIM\n\nBlank mind\nEasily fatigued\nSleep disturbance\nKeyed Up/Restless/On-edge\nIrritability\nMuscle tension\n\n⏳ ONSET: • median age: 30 years\n\n🤝 COMORBIDITIES:\n• Other Anxiety Disorders\n• MDD\n• Substance Use Disorders\n\n🧬 ETIOLOGY:\n• temperamental: behavioral inhibition, harm avoidance\n\n• genetic: 1/3 of risk is genetic (overlaps with risk for MDD)\n\n🗣️ PSYCHOTHERAPY:\n• CBT - teaches patients to identify and challenge cognitive distortions, combined with applied relaxation techniques, to reduce autonomic arousal and worry spirals\n\n💊 PHARMACOTHERAPY:\n• SSRIs (Escitalopram, Paroxetine) / SNRIs (Venlafaxine, Duloxetine) - correct monoamine imbalance\n\n• Buspirone (5-HT1A partial agonist) - helps without the sexual side effects of SSRIs\n\n• Benzodiazepines - give short term relief",
    "specifiers": [
      "None."
    ]
  },
  {
    "code": "DSM5-TRAU-1",
    "name": "Reactive Attachment Disorder (RAD)",
    "category": "Anxiety-OCD-Trauma",
    "durationRequired": "present for >12 months",
    "criteriaSummary": [
      "Key Feature: A consistent pattern of inhibited, emotionally withdrawn behavior toward adult caregivers.",
      "Must meet all:",
      "1) Rarely/minimally seeks comfort when distressed",
      "2) Rarely/minimally responds to comfort",
      "3) Social/emotional disturbance (≥2)",
      "minimal responsiveness",
      "limited positive affect",
      "unexplained irritability/sadness",
      "4) Experienced pattern of extreme insufficient care (neglect, repeated changes of primary caregivers)"
    ],
    "differentials": [
      "Autism Spectrum Disorder",
      "Intellectual Disability",
      "Depressive Disorders"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • onset before age 5\n• developmental age must be ≥9 months\n\n🤝 COMORBIDITIES:\n• Developmental delays (especially cognitive/language)\n• Severe malnutrition\n• Depressive Disorders\n\n🧬 ETIOLOGY:\n• etiology: pathogenic care / extreme social neglect or deprivation during sensitive periods of attachment formation (e.g., institutionalization)\n\n🗣️ PSYCHOTHERAPY:\n• Attachment-Focused Family Therapy - focuses on the caregiver, teaching them to provide consistent, nurturing, and sensitive responses to the child's needs to facilitate the formation of a secure attachment bond\n\n💊 PHARMACOTHERAPY:\n• NOT a primary treatment\n• focus must be on psychosocial and environmental modification",
    "specifiers": [
      "None."
    ]
  },
  {
    "code": "DSM5-TRAU-2",
    "name": "Disinhibited Social Engagement Disorder (DSED)",
    "category": "Anxiety-OCD-Trauma",
    "durationRequired": "• not explicitly specified in duration criteria, but traits must be present",
    "criteriaSummary": [
      "Key Feature: A pattern of behavior in which a child actively approaches and interacts with unfamiliar adults.",
      "Must meet ≥2 of:",
      "1) Reduced/absent reticence in approaching unfamiliar adults",
      "2) Overly familiar verbal/physical behavior",
      "3) Diminished/absent checking back with caregiver",
      "4) Willingness to go off with an unfamiliar adult without hesitation",
      "AND experienced extreme insufficient care (neglect)"
    ],
    "differentials": [
      "ADHD",
      "RAD"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • developmental age must be ≥9 months\n\n🤝 COMORBIDITIES:\n• ADHD\n• Cognitive and language delays\n\n🧬 ETIOLOGY:\n• etiology: identical to RAD (severe social neglect/institutionalization in early life), but manifests as disinhibition rather than withdrawal\n\n🗣️ PSYCHOTHERAPY:\n• Play Therapy / Caregiver-Child Relational Therapy - enhances the caregiver-child relationship to help the child learn appropriate social boundaries and rely on the primary caregiver rather than strangers\n\n💊 PHARMACOTHERAPY:\n• not indicated for DSED itself, though medications like stimulants may be used if highly comorbid ADHD is present and impairing",
    "specifiers": [
      "None."
    ]
  },
  {
    "code": "DSM5-TRAU-3",
    "name": "Posttraumatic Stress Disorder (PTSD)",
    "category": "Anxiety-OCD-Trauma",
    "durationRequired": ">1 month",
    "criteriaSummary": [
      "Key Feature: Development of characteristic symptoms following exposure to one or more traumatic events.",
      "Must meet Criteria A-E:",
      "A) Exposure to actual/threatened death, serious injury, sexual violence",
      "B) ≥1 Intrusion symptom",
      "memories",
      "nightmares",
      "flashbacks",
      "distress to cues",
      "C) ≥1 Avoidance symptom",
      "internal memories",
      "external reminders",
      "D) ≥2 Negative alterations in cognition/mood",
      "amnesia",
      "negative beliefs",
      "distorted blame",
      "negative emotions",
      "detachment",
      "anhedonia",
      "E) ≥2 Arousal/reactivity symptoms",
      "irritability",
      "recklessness",
      "hypervigilance",
      "startle response",
      "concentration issues",
      "sleep issues"
    ],
    "differentials": [
      "Adjustment Disorder",
      "Acute Stress Disorder",
      "Anxiety Disorders",
      "OCD",
      "Major Depressive Disorder",
      "Personality Disorders",
      "Dissociative Disorders",
      "Conversion Disorder"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\nTRAUMA\n\nTraumatic event\nRe-experiencing \nAvoidance\nUnable to function\n1 Month of symptoms (at least)\nArousal increased\n\n⏳ ONSET: • any age after 1 year\n• symptoms usually begin within 3 months of trauma\n\n🤝 COMORBIDITIES:\n• Major Depressive Disorder\n• Substance Use Disorders\n• Anxiety Disorders\n• TBI\n\n🧬 ETIOLOGY:\n• pre-trauma: prior trauma, low SES, female gender\n\n• peri-trauma: severity of trauma, perceived life threat\n\n• post-trauma: lack of social support, subsequent life stress\n\n🗣️ PSYCHOTHERAPY:\n• Trauma-Focused CBT (Prolonged Exposure or Cognitive Processing Therapy) / EMDR - involves safely revisiting the trauma narrative to habituate the fear response (PE) or restructuring maladaptive beliefs (CPT).\n\n• Psychoanalytic Therapy - catharsis (relieving emotional trauma) or imaginal exposure (content of the trauma and emotions associated with it are worked through systematically)\n\n💊 PHARMACOTHERAPY:\n• SSRIs (Sertraline, Paroxetine, Prozac, Paxil) - decrease amygdala hyperreactivity and stabilize mood/anxiety\n\n• Prazosin (alpha-1 blocker) may be used specifically for trauma nightmares by blocking sympathetic outflow",
    "specifiers": [
      "With dissociative symptoms (Depersonalization/Derealization)",
      "With delayed expression (full criteria not met until ≥6 months post-event)"
    ]
  },
  {
    "code": "DSM5-TRAU-4",
    "name": "Acute Stress Disorder",
    "category": "Anxiety-OCD-Trauma",
    "durationRequired": "• 3 days to 1 month after trauma exposure",
    "criteriaSummary": [
      "Key Feature: Development of characteristic symptoms following exposure to one or more traumatic events, lasting less than a month.",
      "Criterion A (same as PTSD)",
      "Must have ≥9 of 14 symptoms from any of the 5 categories:",
      "• intrusion",
      "• negative mood",
      "• dissociation",
      "• avoidance",
      "• arousal"
    ],
    "differentials": [
      "PTSD",
      "Adjustment Disorder",
      "Mild Traumatic Brain Injury"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • immediately post-trauma\n\n🤝 COMORBIDITIES:\n• Often precedes PTSD\n• Depressive symptoms common\n\n🧬 ETIOLOGY:\n• same as PTSD\n• increased risk with high severity of the traumatic event and high peri-traumatic dissociation\n\n🗣️ PSYCHOTHERAPY:\n• Trauma-Focused CBT - administered shortly after the trauma to prevent the consolidation of traumatic memories and progression to chronic PTSD, accelerating natural recovery mechanisms\n\n💊 PHARMACOTHERAPY:\n• Brief course of SSRIs/Beta-blockers can be considered to reduce acute autonomic hyperarousal, but psychological debriefing is generally not recommended as it may worsen outcomes",
    "specifiers": [
      "None."
    ]
  },
  {
    "code": "DSM5-TRAU-5",
    "name": "Adjustment Disorder",
    "category": "Anxiety-OCD-Trauma",
    "durationRequired": "• resolves within 6 months of stressor/consequences terminating",
    "criteriaSummary": [
      "Key Feature: The presence of emotional or behavioral symptoms in response to an identifiable stressor.",
      "Must meet all:",
      "1) Symptoms develop within 3 months of stressor onset",
      "2) Clinically significant (distress out of proportion to severity of stressor AND/OR significant impairment)",
      "3) Does not meet criteria for another mental disorder",
      "4) Not normal bereavement",
      "5) Once stressor terminates, symptoms do not persist >6 months"
    ],
    "differentials": [
      "MDD",
      "PTSD/ASD",
      "Normal Stress"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • within 3 months of stressor\n\n🤝 COMORBIDITIES:\n• Can co-occur with almost any medical or psychiatric condition as an exacerbating factor\n\n🧬 ETIOLOGY:\n• etiology: an identifiable psychosocial stressor (e.g., divorce, business failure, medical illness diagnosis)\n\n🗣️ PSYCHOTHERAPY:\n• Supportive Psychotherapy / CBT - focuses on coping mechanisms, resilience building, and problem-solving to adapt to or remove the stressor, enhance adaptation, and reduce subjective distress\n\n💊 PHARMACOTHERAPY:\n• Symptom-targeted pharmacotherapy (e.g., brief use of hypnotics for sleep, or SSRIs if evolving into MDD), though therapy is primary",
    "specifiers": [
      "With depressed mood",
      "With anxiety",
      "With mixed anxiety/depressed mood",
      "With disturbance of conduct",
      "With mixed disturbance of emotions and conduct"
    ]
  },
  {
    "code": "DSM5-TRAU-6",
    "name": "Prolonged Grief Disorder",
    "category": "Anxiety-OCD-Trauma",
    "durationRequired": "• present most days, to a clinically significant degree, ≥12 months after the death (adults)",
    "criteriaSummary": [
      "Key Feature: Intense, persistent grief that causes problems and interferes with everyday life.",
      "Death of a close person ≥12 months ago (6 months in children)",
      "Must have ≥1:",
      "1) Intense yearning/longing",
      "2) Preoccupation with deceased",
      "AND ≥3:",
      "• identity disruption",
      "• disbelief about the death",
      "• avoidance of reminders",
      "• intense emotional pain",
      "• difficulty reintegrating",
      "• emotional numbness",
      "• feeling life is meaningless",
      "• intense loneliness"
    ],
    "differentials": [
      "MDD",
      "PTSD",
      "Normal Grief"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • follows the death of a close person\n\n🤝 COMORBIDITIES:\n• MDD\n• Anxiety Disorders\n• Substance Use Disorders\n\n🧬 ETIOLOGY:\n• etiology: death of a loved one\n\n• risk factors: unexpected/violent death, high dependency on the deceased, lack of social support\n\n🗣️ PSYCHOTHERAPY:\n• Complicated Grief Treatment (CGT) - integrates CBT and attachment theory involving imaginal exposure to the death and restructuring of the future without the deceased to facilitate grief processing and integration\n\n💊 PHARMACOTHERAPY:\n• SSRIs if comorbid MDD is present, though pharmacotherapy does not robustly treat the core yearning symptoms of grief\n• psychotherapy is superior",
    "specifiers": [
      "None."
    ]
  },
  {
    "code": "DSM5-OBSE-1",
    "name": "Obsessive-Compulsive Disorder (OCD)",
    "category": "Anxiety-OCD-Trauma",
    "durationRequired": "• chronic, fluctuating if untreated\n• time-consuming (>1 hr/day)",
    "criteriaSummary": [
      "Key Feature: Presence of obsessions, compulsions, or both, that are time-consuming and cause significant distress.",
      "Must meet:",
      "1) Obsessions (recurrent/intrusive thoughts, urges, images causing anxiety) AND/OR Compulsions (repetitive behaviors or mental acts driven to perform in response to an obsession, aimed at preventing a dreaded event)",
      "2) Time-consuming (>1 hour per day) or cause significant impairment"
    ],
    "differentials": [
      "Substance/Medication",
      "Anxiety Disorders",
      "Specific Phobia",
      "Social Anxiety Disorder",
      "Major Depressive Disorder",
      "Body Dysmorphic Disorder",
      "Trichotillomania",
      "Hoarding Disorder"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\nHaving OCD is MURDER\n\nMind (patient aware symptoms arise in the mind)\nUnpleasant thoughts\nResist (patient must want and try to resist the obsessive thoughts)\nDispleasure of feeling the obsession\nEgo-dystonic\nRepetitive thoughts\n\n⏳ ONSET: • mean age: 19.5 years\n• 25% start by age 14\n\n🤝 COMORBIDITIES:\n• Anxiety Disorders (76%)\n• Depressive Disorders (63%)\n• Tic Disorders (up to 30%)\n\n🧬 ETIOLOGY:\n• temperamental: greater internalizing symptoms\n\n• genetic: high concordance in monozygotic twins\n\n• neurobiological: dysfunction in cortico-striato-thalamo-cortical (CSTC) loops\n\n🗣️ PSYCHOTHERAPY:\n• Exposure and Response Prevention (ERP) - a specific CBT where the patient is exposed to the anxiety-provoking stimulus (e.g., dirty doorknob) and strictly prevented from performing the compulsion (e.g., hand washing)\n→ Most effective approach\n→ Rituals are actively prevented and patient is systematically and gradually exposed to the feared thoughts or situations\n\n• Cognitive treatments - overestimation of threat, importance and control of intrusive thoughts, sense of inflated responsibility, need for perfectionism and certainty\n\n• Psychosurgery - a misnomer that refers to neurosurgery for a psychological disorder\n\n💊 PHARMACOTHERAPY:\n• SSRIs (e.g., Fluoxetine, Fluvoxamine, Sertraline) - typically require much higher doses than depression\n\n• Clomipramine (TCA) is highly effective\n→ Relapse occurs when discontinued",
    "specifiers": [
      "With good/fair insight",
      "With poor insight",
      "With absent insight/delusional beliefs",
      "Tic-related"
    ]
  },
  {
    "code": "DSM5-OBSE-2",
    "name": "Body Dysmorphic Disorder (BDD)",
    "category": "Anxiety-OCD-Trauma",
    "durationRequired": "• often chronic\n• time consuming (typically 3-8 hours/day)",
    "criteriaSummary": [
      "Key Feature: Preoccupation with one or more perceived defects or flaws in physical appearance that are not observable to others.",
      "Must meet:",
      "1) Preoccupation with perceived defect",
      "2) Individual has performed repetitive behaviors (mirror checking, excessive grooming, skin picking) or mental acts (comparing appearance to others) in response to the concern",
      "3) Causes significant distress/impairment",
      "4) Not better explained by an eating disorder"
    ],
    "differentials": [
      "Normal Appearance Concerns / Noticeable Defects",
      "Eating Disorders",
      "OCD",
      "Excoriation (Skin Picking) Disorder",
      "Trichotillomania",
      "Illness Anxiety Disorder",
      "Anxiety Disorders",
      "Major Depressive Disorder"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\nFix ME DOC!\n\nFixation on flaw\nMedical care-seeking\nEgo-syntonic\nDisabling\nObsessive thoughts\nCompulsive behaviors\n\n⏳ ONSET: • mean age: 16-17 years\n\n🤝 COMORBIDITIES:\n• Major Depressive Disorder\n• Social Anxiety Disorder\n• OCD\n• Substance Use Disorders\n\n🧬 ETIOLOGY:\n• high rates of childhood neglect/abuse\n\n• genetic vulnerability overlaps with OCD\n\n• cultural pressures regarding aesthetics\n\n🗣️ PSYCHOTHERAPY:\n• CBT specifically for BDD - involves perceptual retraining (looking at the whole body rather than fixating on the flaw), exposure (going out without makeup), and response prevention (stopping mirror checking)\n→ Exposure and response prevention\n→Produce better and longer lasting outcomes than medication alone\n\n• Dermatology (skin) treatment - most often received\n\n• Plastic surgery - most common procedures: rhinoplasties (nose jobs), facelifts, eyeshadow elevations, liposuction, breast augmentation, surgery to alter the jawline\n\n💊 PHARMACOTHERAPY:\n• SSRIs (e.g., Fluoxetine, Escitalopram, Fluvoxamine) - help reduce the obsessive thoughts and depressive comorbidities; high doses often required\n\n• Clomipramine (Anafranil)",
    "specifiers": [
      "With muscle dysmorphia",
      "Insight specifiers (Good/fair, Poor, Absent/delusional)"
    ]
  },
  {
    "code": "DSM5-OBSE-3",
    "name": "Hoarding Disorder",
    "category": "Anxiety-OCD-Trauma",
    "durationRequired": "• persistent and chronic, worsening with age",
    "criteriaSummary": [
      "Key Feature: Persistent difficulty discarding or parting with possessions, regardless of their actual value.",
      "Must meet:",
      "1) Persistent difficulty discarding items",
      "2) Difficulty is due to a perceived need to save the items and distress associated with discarding them",
      "3) Results in the accumulation of possessions that congest and clutter active living areas, compromising their intended use"
    ],
    "differentials": [
      "OCD",
      "Neurocognitive Disorders (Dementia)",
      "Other Medical Conditions",
      "Neurodevelopmental Disorders",
      "Psychotic Disorders",
      "Major Depressive Disorder"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • symptoms often start age 11-15, but impairment peaks in older adulthood\n\n🤝 COMORBIDITIES:\n• Major Depressive Disorder\n• Social Anxiety\n• GAD\n\n🧬 ETIOLOGY:\n• temperamental: indecisiveness is a prominent feature\n\n• genetic: familial transmission is common (50% report having a relative who hoards)\n\n🗣️ PSYCHOTHERAPY:\n• CBT for Hoarding - focuses on decision-making training, categorization skills, and in-vivo exposure to sorting and discarding without saving to improve executive functioning related to items\n\n💊 PHARMACOTHERAPY:\n• SSRIs - moderately helpful for comorbid depression/anxiety, but generally much less effective for core hoarding symptoms compared to traditional OCD",
    "specifiers": [
      "With excessive acquisition",
      "Insight specifiers (Good/fair, Poor, Absent/delusional)"
    ]
  },
  {
    "code": "DSM5-OBSE-4",
    "name": "Trichotillomania (Hair-Pulling Disorder)",
    "category": "Anxiety-OCD-Trauma",
    "durationRequired": "• chronic, waxing and waning",
    "criteriaSummary": [
      "Key Feature: Recurrent pulling out of one's hair, resulting in hair loss.",
      "Must meet:",
      "1) Recurrent pulling of hair",
      "2) Repeated attempts to decrease or stop hair pulling",
      "3) Causes clinically significant distress/impairment",
      "4) Not attributable to another medical condition (e.g., dermatological issue)",
      "5) Not better explained by symptoms of another mental disorder (e.g., BDD)"
    ],
    "differentials": [
      "Normative Hair Removal/Manipulation",
      "OCD",
      "Body",
      "Neurodevelopmental Disorders",
      "Tic Disorders",
      "Psychotic Disorders",
      "Medical Conditions",
      "Substance"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • often coincides with or follows the onset of puberty\n\n🤝 COMORBIDITIES:\n• Major Depressive Disorder\n• Excoriation Disorder\n\n🧬 ETIOLOGY:\n• genetic vulnerability\n• often triggered by stress or periods of sedentary inactivity (e.g., watching TV)\n\n🗣️ PSYCHOTHERAPY:\n• Habit Reversal Training (HRT) - patient learns to recognize the urge to pull (awareness training) and immediately perform a physically incompatible competing response (e.g., clenching fists), breaking the automatic motor loop\n\n💊 PHARMACOTHERAPY:\n• limited FDA-approved options\n\n• N-acetylcysteine (NAC) - a glutamate modulator which has shown efficacy in reducing urges\n\n• SSRIs mainly used for comorbidities",
    "specifiers": [
      "None."
    ]
  },
  {
    "code": "DSM5-OBSE-5",
    "name": "Excoriation (Skin-Picking) Disorder",
    "category": "Anxiety-OCD-Trauma",
    "durationRequired": "• chronic, waxing and waning",
    "criteriaSummary": [
      "Key Feature: Recurrent skin picking resulting in skin lesions.",
      "Must meet:",
      "1) Recurrent skin picking causing lesions",
      "2) Repeated attempts to decrease or stop picking",
      "3) Causes clinically significant distress/impairment",
      "4) Not attributable to physiological effects of a substance (e.g., meth) or medical condition (scabies)",
      "5) Not better explained by another mental disorder (e.g., tactile hallucinations, BDD)"
    ],
    "differentials": [
      "Psychotic Disorders",
      "OCD",
      "Body Dysmorphic Disorder",
      "Body",
      "Neurodevelopmental Disorders",
      "Factitious Disorder",
      "Nonsuicidal Self",
      "Medical Conditions"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • often begins in adolescence, frequently coincident with onset of acne\n\n🤝 COMORBIDITIES:\n• OCD\n• Trichotillomania\n• Major Depressive Disorder\n\n🧬 ETIOLOGY:\n• higher rates in individuals with OCD and their first-degree relatives\n• triggered by stress, anxiety, or boredom\n\n🗣️ PSYCHOTHERAPY:\n• Habit Reversal Training (HRT) and Stimulus Control - blocking access to the skin (wearing gloves) and using competing physical responses\n\n• Acceptance and Commitment Therapy (ACT) also used\n\n💊 PHARMACOTHERAPY:\n• SSRIs (e.g., Fluoxetine) - can help reduce obsessive picking urges\n\n• N-acetylcysteine (NAC) also shows strong evidence for modulating glutamate to reduce compulsive behavior",
    "specifiers": [
      "None."
    ]
  },
  {
    "code": "DSM5-SOMA-1",
    "name": "Somatic Symptom Disorder",
    "category": "Neurocognitive-Others",
    "durationRequired": "≥6 months",
    "criteriaSummary": [
      "Key Feature: One or more somatic symptoms that are distressing or result in significant disruption of daily life, accompanied by excessive thoughts/behaviors related to them.",
      "Must meet:",
      "1) ≥1 distressing somatic symptom",
      "2) Excessive thoughts/feelings/behaviors related to symptoms manifested by ≥1 of:",
      "disproportionate thoughts about seriousness",
      "persistently high anxiety about health",
      "excessive time/energy devoted to symptoms"
    ],
    "differentials": [
      "Depressive Disorders",
      "Anxiety Disorders",
      "Other medical conditions"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n• typically before age 30\n\n⏳ ONSET: • Other Medical Conditions - Having unexplained somatic symptoms alone isn't enough for SSD — Criterion B (excessive thoughts, feelings, behaviors about the symptoms) must also be met. Importantly, having a confirmed medical condition (e.g., diabetes, heart disease) does not rule out SSD if Criterion B is otherwise met.\n\n• Panic Disorder - Both involve somatic symptoms and health anxiety, but panic disorder's symptoms occur in acute, episodic bursts. SSD's anxiety and somatic symptoms are persistent and ongoing.\n\n• GAD - GAD worries are broad and varied (work, relationships, future), with health being just one of many concerns. In SSD, somatic symptoms and fear of illness are the central focus.\n\n• Depressive Disorders - Somatic symptoms commonly accompany depression, but depressive disorders are distinguished by their core features: dysphoric mood and anhedonia — not present in SSD itself.\n\n• Illness Anxiety Disorder - Key distinction is the presence of somatic symptoms. SSD has prominent somatic symptoms with excessive worry. IAD has minimal or no somatic symptoms but intense health preoccupation.\n\n• Conversion Disorder - Conversion disorder's hallmark is loss of function (e.g., paralysis, blindness). SSD focuses on distress caused by symptoms, not loss of function. Criterion B features help differentiate the two.\n\n• Delusional Disorder - In SSD, beliefs about illness are firmly held but not delusional — the person retains some flexibility. In delusional disorder (somatic subtype), somatic beliefs are fixed and held with delusional intensity.\n\n• Body Dysmorphic Disorder - BDD's preoccupation is about a perceived flaw in appearance. SSD's concern is about somatic symptoms reflecting underlying illness — a different focus entirely.\n\n• OCD - Both involve recurrent illness-related thoughts, but OCD's obsessions are more intrusive and ego-dystonic, accompanied by compulsions to reduce anxiety. SSD lacks those compulsive rituals.\n\n🤝 COMORBIDITIES:\n• temperamental: negative affectivity, anxiety sensitivity\n\n• environmental: low education/SES, recent stressful life events, history of sexual abuse\n\n🧬 ETIOLOGY:\n• education\n\n• CBT - cognitive restructuring to challenge catastrophic beliefs about physical symptoms and behavioral activation to reduce avoidance and checking behaviors reducing health anxiety and improves daily functioning\n\n🗣️ PSYCHOTHERAPY:\n• SSRIs (e.g., Fluoxetine Paroxetine) / SNRIs (Duloxetine) - used off-label to treat the underlying anxiety/depressive components and modulate central pain pathways\n→ SSRIs do not improve the somatic symptoms themselves!",
    "specifiers": [
      "With predominant pain",
      "Persistent",
      "Mild/Moderate/Severe"
    ]
  },
  {
    "code": "DSM5-SOMA-2",
    "name": "Illness Anxiety Disorder",
    "category": "Neurocognitive-Others",
    "durationRequired": "≥6 months",
    "criteriaSummary": [
      "Key Feature: Preoccupation with having or acquiring a serious, undiagnosed medical illness.",
      "Must meet:",
      "1) Preoccupation with having a serious illness",
      "2) Somatic symptoms are absent or mild",
      "3) High level of anxiety about health",
      "4) Performs excessive health-related behaviors (checking body) or exhibits maladaptive avoidance (avoids doctors)"
    ],
    "differentials": [
      "GAD",
      "Panic Disorder",
      "Major Depressive Disorder",
      "OCD"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n• early to middle adulthood\n\n⏳ ONSET: • Other Medical Conditions - A real medical condition doesn't rule out IAD, but in IAD the health anxiety is clearly disproportionate to the actual seriousness of the condition. Transient, time-limited worry about a medical condition alone does not qualify as IAD.\n\n• Adjustment Disorder / Normal Health Anxiety - Health anxiety in response to illness is normal and expected. It becomes an adjustment disorder when severe enough, but IAD requires continuous, disproportionate health anxiety persisting for at least 6 months before the diagnosis is made.\n\n• Somatic Symptom Disorder - The key split: SSD has significant somatic symptoms as the centerpiece. IAD involves minimal or no somatic symptoms — the preoccupation is with the idea of being ill, not the symptoms themselves.\n\n• GAD - GAD worries are broad and wide-ranging, with health as just one of many concerns. IAD's worry is specifically and persistently about having a serious illness.\n\n• Panic Disorder - Health anxiety can occur in panic disorder, but it's acute and episodic. IAD's health fears are persistent and enduring. IAD individuals may have panic attacks, but they're triggered by illness concerns specifically.\n\n• OCD - Both have intrusive illness-related thoughts and possible reassurance-seeking behaviors, but:\n→ IAD focuses on fears of currently having a disease\n→ OCD focuses on fears of getting a disease in the future\n→ OCD also typically involves obsessions/compulsions across multiple themes, not just illness\n\n• BDD - Concerns are limited to perceived flaws in physical appearance, not fear of underlying disease.\n\n• Major Depressive Disorder - Health rumination can occur in depression, but IAD is not separately diagnosed if it only occurs during a depressive episode. If illness worry persists after remission, then IAD should be considered.\n\n• Psychotic Disorders - IAD individuals retain insight — they can acknowledge the feared disease might not be present. In psychotic disorders, somatic delusions are fixed, bizarre, and held with delusional intensity (e.g., believing an organ is rotting). IAD concerns, while unfounded, remain plausible and reality-adjacent.\n\n🤝 COMORBIDITIES:\n• history of childhood abuse or serious childhood illness\n\n• cognitive vulnerability: misinterpretation of normal bodily sensations as signs of disease\n\n🧬 ETIOLOGY:\n• education and follow up\n\n• CBT / Exposure and Response Prevention (ERP) - exposes the patient to disease-related triggers while preventing reassurance-seeking (Googling symptoms, asking doctors) to extinguish health anxiety loops\n\n🗣️ PSYCHOTHERAPY:\n• SSRIs (e.g., Escitalopram Paroxetine) - downregulates 5-HT receptors to reduce generalized anxiety and obsessive health-related preoccupations.",
    "specifiers": [
      "Care-seeking type",
      "Care-avoidant type"
    ]
  },
  {
    "code": "DSM5-SOMA-3",
    "name": "Conversion Disorder (Functional Neurological Symptom Disorder)",
    "category": "Neurocognitive-Others",
    "durationRequired": "Acute (<6 months) or Persistent (≥6 months)",
    "criteriaSummary": [
      "Key Feature: Altered voluntary motor or sensory function that is clinically incompatible with recognized neurological or medical conditions.",
      "Must meet:",
      "1) ≥1 symptom of altered voluntary motor/sensory function",
      "2) Clinical findings provide evidence of incompatibility between symptom and recognized neurological/medical conditions",
      "3) Not better explained by another disorder"
    ],
    "differentials": [
      "Somatic Symptom Disorder",
      "Major Depressive Disorder",
      "Dissociative Disorders",
      "Personality Disorders"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n• any age\n• often follows significant psychological stress/trauma\n\n⏳ ONSET: • Another Mental Disorder - If another mental disorder better explains the symptoms, that diagnosis takes priority. However, conversion disorder can still be diagnosed alongside another mental disorder if criteria are met.\n\n• Neurological Disease - The primary rule-out. A thorough neurological assessment is required, but an actual neurological cause is rarely found at follow-up. Conversion disorder can coexist with neurological disease, but reassessment is needed if symptoms appear progressive.\n\n• Somatic Symptom Disorder - Both can be diagnosed together. Key difference: SSD's somatic symptoms can't be shown to be neurologically incompatible (e.g., pain, fatigue are subjective). Conversion disorder requires symptoms that are clearly incompatible with known pathophysiology. Also, SSD's excessive thoughts/feelings/behaviors (Criterion B) are often absent in conversion disorder.\n\n• Factitious Disorder / Malingering - Conversion disorder does not require ruling out intentional feigning — conscious intent is too unreliable to assess. However, if clear evidence of feigning exists:\n→ Factitious disorder - feigning to assume the sick role\n→ Malingering - feigning for external gain (e.g., money, avoiding work)\n\n• Dissociative Disorders - Dissociative symptoms commonly co-occur with conversion disorder. If both are present, both diagnoses are made.\n\n• Body Dysmorphic Disorder - BDD involves preoccupation with a perceived appearance flaw, without complaints about sensory or motor functioning in that body part — the defining feature of conversion disorder.\n\n• Depressive Disorders - Depression may cause general limb heaviness, but conversion disorder's weakness is more focal and prominent. Depression is also differentiated by its core features: dysphoric mood and anhedonia.\n\n• Panic Disorder - Both can have episodic neurological symptoms (tremors, paresthesias), but in panic attacks they are transient and accompanied by cardiorespiratory symptoms. Non-epileptic attacks (conversion) may involve loss of awareness, amnesia, and violent limb movements — absent in panic attacks.\n\n🤝 COMORBIDITIES:\n• temperamental: maladaptive personality traits\n\n• environmental: history of childhood abuse/neglect, stressful life events acting as triggers\n\n🧬 ETIOLOGY:\n• education\n\n• CBT / Physical Therapy Matrix - combines cognitive reframing of the symptoms with intensive physical/occupational therapy to retrain the brain's motor/sensory pathways without reinforcing the 'sick' role\n\n🗣️ PSYCHOTHERAPY:\n• no specific FDA-approved medication\n\n• antidepressants used strictly to treat highly comorbid depression or anxiety if present",
    "specifiers": [
      "Symptom type (weakness, abnormal movement, swallowing, speech, seizures, sensory loss)",
      "Acute/Persistent",
      "With/Without psychological stressor"
    ]
  },
  {
    "code": "DSM5-SOMA-4",
    "name": "Psychological Factors Affecting Other Medical Conditions",
    "category": "Neurocognitive-Others",
    "durationRequired": "duration varies based on the medical condition",
    "criteriaSummary": [
      "Key Feature: Presence of a diagnosed medical condition whose course or treatment is negatively affected by psychological or behavioral factors.",
      "Must meet:",
      "1) A medical symptom/condition is present",
      "2) Psychological/behavioral factors adversely affect the condition by:",
      "influencing its course (exacerbation)",
      "interfering with treatment (non-adherence)",
      "constituting an additional health risk, or",
      "influencing underlying pathophysiology"
    ],
    "differentials": [
      "Any medical condition",
      "Anxiety",
      "Depression"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n• any age\n\n⏳ ONSET: • Mental Disorder Due to Another Medical Condition - The key difference is reversed causality:\n→ PFAOMC - psychological factors worsen or affect a medical condition\n→ Mental disorder due to another medical condition - the medical condition causes the mental disorder\nSame two players, opposite direction of influence.\n\n• Adjustment Disorder - Both involve psychological responses to medical conditions, but:\n→ PFAOMC - psychological factor directly triggers or worsens the medical condition (e.g., anger precipitating angina)\n→ Adjustment disorder - the medical condition causes a maladaptive psychological response (e.g., developing anticipatory anxiety because of angina)\nIn reality, the two often exist in a bidirectional, mutually exacerbating relationship.\n\n• Somatic Symptom Disorder - Both may involve a real medical condition, but:\n→ SSD - emphasis is on excessive, maladaptive thoughts/feelings/behaviors about symptoms (e.g., non-stop worry, checking blood pressure repeatedly, restricting activity)\n→ PFAOMC - emphasis is on psychological factors adversely affecting the medical condition — the thoughts/feelings don't need to be excessive, just impactful (e.g., anger triggering angina)\n\n• Illness Anxiety Disorder - Both involve health-related anxiety, but:\n→ IAD - focus is on the person's worry about having a disease, often without a serious condition present\n→ PFAOMC - anxiety is present but the clinical concern is its adverse effect on an existing medical condition, not the worry itself\n\n🤝 COMORBIDITIES:\n• chronic stress, poor coping mechanisms, psychiatric comorbidities that interfere with medical adherence\n\n🧬 ETIOLOGY:\n• Behavioral Medicine / CBT - focuses on stress management, relaxation training, and improving treatment adherence (e.g., biofeedback for hypertension) to lower physiological arousal and improves medical outcomes\n\n🗣️ PSYCHOTHERAPY:\n• Psychotropic medications targeted at the specific interfering psychological factor (e.g., anxiolytics for stress-induced exacerbations)",
    "specifiers": [
      "Mild",
      "Moderate",
      "Severe",
      "Extreme"
    ]
  },
  {
    "code": "DSM5-SOMA-5",
    "name": "Factitious Disorder",
    "category": "Neurocognitive-Others",
    "durationRequired": "single episode or recurrent over years",
    "criteriaSummary": [
      "Key Feature: Falsification of physical or psychological signs or symptoms, or induction of injury or disease, associated with identified deception.",
      "Must meet:",
      "1) Falsification of symptoms or induction of injury associated with deception",
      "2) Presents self (or victim) to others as ill/impaired/injured",
      "3) Deceptive behavior is evident even in the ABSENCE of obvious external rewards (e.g., financial gain)"
    ],
    "differentials": [
      "Borderline Personality Disorder",
      "Depressive Disorders",
      "Substance Use Disorders"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n• usually early adulthood\n• often after hospitalization for a general medical condition\n\n⏳ ONSET: • Self-Protection from Liability - Caregivers who lie about abuse injuries solely to protect themselves are not diagnosed with FDIA because there's an obvious external reward (avoiding legal consequences). FDIA is only diagnosed when deception goes beyond immediate self-protection.\n\n• Early-Stage Medical Conditions - Always rule out a genuine medical condition that hasn't been identified yet before concluding symptoms are fabricated.\n\n• Somatic Symptom Disorder - SSD involves excessive health-related thoughts and treatment-seeking, but no deliberate deception or falsification of symptoms. Factitious disorder requires intentional fabrication.\n\n• Malingering - The critical distinction is motivation:\n→ Factitious disorder - fabricates symptoms for primary/internal gain (to assume the sick role, get sympathy/medical attention)\n→ Malingering - fabricates symptoms for secondary/external gain (money, avoiding work, legal benefit)\nNo obvious external reward = factitious disorder. Obvious external reward = malingering.\n\n• Conversion Disorder - Both may present with neurological symptoms, but conversion disorder involves symptoms genuinely inconsistent with pathophysiology without intentional fabrication. Factitious disorder with neurological symptoms requires evidence of deliberate falsification.\n\n• Borderline Personality Disorder - BPD can involve deliberate self-harm, but it occurs without deception. Factitious disorder requires that self-induced injury be associated with deception.\n\n• True Medical Conditions - Symptoms not fitting any known condition raise suspicion for factitious disorder, but a real medical condition does not rule it out — comorbidity is common (e.g., a person with diabetes who also manipulates their blood sugar to produce symptoms).\n\n🤝 COMORBIDITIES:\n• etiology poorly understood\n\n• risk factors include extensive medical treatment during childhood, working in the healthcare field, and severe personality disorders\n\n🧬 ETIOLOGY:\n• Supportive Psychotherapy / Family Therapy - confrontation is generally ineffective so therapy focuses on managing underlying emotional distress, trauma, and identity issues without needing to assume the sick role\n\n🗣️ PSYCHOTHERAPY:\n• No effective psychopharmacotherapy for the core deception.\n\n• SSRIs may be used to treat comorbid depression or severe cluster B personality traits.",
    "specifiers": [
      "Imposed on self",
      "Imposed on another (Munchausen by proxy)",
      "Single/Recurrent episodes"
    ]
  },
  {
    "code": "DSM5-DISS-1",
    "name": "Dissociative Identity Disorder (DID)",
    "category": "Neurocognitive-Others",
    "durationRequired": "chronic if untreated",
    "criteriaSummary": [
      "Key Feature: Disruption of identity characterized by two or more distinct personality states (alters).",
      "Must meet:",
      "1) Disruption of identity with 2+ distinct personality states, involving marked discontinuity in sense of self and agency",
      "2) Recurrent gaps in the recall of everyday events, important personal info, and/or traumatic events (not ordinary forgetting)",
      "3) Causes significant distress/impairment"
    ],
    "differentials": [
      "PTSD (most common)",
      "Depressive Disorders",
      "Substance Use",
      "Somatic Symptom Disorders"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n• symptoms usually begin in childhood following severe trauma, but diagnosis is often in adulthood\n\n⏳ ONSET: • PTSD - Highly comorbid, but PTSD does not involve distinct identity fragmentation or amnesia for everyday non-traumatic events.\n\n• Borderline Personality Disorder - BPD involves identity instability, but not distinct, independent personality states with amnesia.\n\n• Schizophrenia - Voices in DID are internal ego states; in schizophrenia, they are perceived as external auditory hallucinations.\n\n🤝 COMORBIDITIES:\n• extreme, repeated childhood trauma (physical, sexual, or emotional abuse) occurring before personality integration (usually before age 6-9)\n\n🧬 ETIOLOGY:\n• Phase-Oriented Trauma Therapy:\n1) Establishing safety and stabilization.\n2) Trauma processing (EMDR or TF-CBT modified for alters).\n3) Integration and fusion of identities.\nEffect: Reduces dissociative barriers and creates a cohesive self.\n\n🗣️ PSYCHOTHERAPY:\n• No specific medication for DID.\n\n• Pharmacotherapy (Antidepressants, Prazosin for nightmares, Mood Stabilizers) targets severe PTSD symptoms, depression, and mood lability.",
    "specifiers": [
      "None."
    ]
  },
  {
    "code": "DSM5-DISS-2",
    "name": "Dissociative Amnesia",
    "category": "Neurocognitive-Others",
    "durationRequired": "minutes to decades; usually acute onset and offset",
    "criteriaSummary": [
      "Key Feature: An inability to recall important autobiographical information, usually of a traumatic or stressful nature, that is inconsistent with ordinary forgetting.",
      "Must meet:",
      "1) Inability to recall important autobiographical info (localized, selective, or generalized amnesia)",
      "2) Causes significant distress/impairment",
      "3) Not due to substance, neurological, or medical condition",
      "4) Not better explained by DID, PTSD, or Somatic Symptom Disorder"
    ],
    "differentials": [
      "Depressive Disorders",
      "PTSD",
      "Adjustment Disorders"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n• any age\n• generalized amnesia usually peaks in young adulthood\n\n⏳ ONSET: • Traumatic Brain Injury (TBI) - Memory loss in TBI is due to structural damage and is usually anterograde or immediately retrograde to the injury. Dissociative amnesia is psychologically driven and strictly retrograde.\n\n• PTSD - Amnesia in PTSD is restricted solely to the trauma event; Dissociative Amnesia can be broader.\n\n🤝 COMORBIDITIES:\n• overwhelming psychological stress, trauma, or internal conflict\n\n• represents a psychological defense mechanism (repression/dissociation) against intolerable emotional pain\n\n🧬 ETIOLOGY:\n• Psychodynamic Psychotherapy / Hypnotherapy / EMDR - focuses on safely accessing and processing the repressed/dissociated traumatic memories to facilitate memory retrieval and emotional integration\n\n🗣️ PSYCHOTHERAPY:\n• No specific medication. \n\n• 'Truth serums' (barbiturate interviews) are largely historical and generally not recommended due to the risk of false memories.\n\n• Treat comorbid depression.",
    "specifiers": [
      "With dissociative fugue"
    ]
  },
  {
    "code": "DSM5-DISS-3",
    "name": "Depersonalization/Derealization Disorder",
    "category": "Neurocognitive-Others",
    "durationRequired": "persistent or episodic over years",
    "criteriaSummary": [
      "Key Feature: Persistent or recurrent episodes of depersonalization, derealization, or both.",
      "Must meet:",
      "1) Depersonalization (experiences of unreality, detachment, or being an outside observer to one's thoughts/body) AND/OR Derealization (experiences of unreality or detachment with respect to surroundings)",
      "2) Reality testing remains INTACT during episodes",
      "3) Causes significant distress"
    ],
    "differentials": [
      "Major Depressive Disorder",
      "Anxiety Disorders"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n• mean age of onset is 16 years\n\n⏳ ONSET: • Schizophrenia/Psychotic Disorders - In psychosis, reality testing is LOST (they believe the unreality is a literal fact). In this disorder, reality testing is intact (they know it 'feels' unreal but isn't actually).\n\n• Panic Disorder - If depersonalization only occurs during a panic attack, diagnose Panic Disorder.\n\n🤝 COMORBIDITIES:\n• severe stress, emotional abuse or neglect in childhood, illicit drug use (especially hallucinogens/marijuana) acting as a trigger\n\n🧬 ETIOLOGY:\n• CBT - utilizes grounding techniques (e.g., focusing on sensory input like holding ice) and cognitive restructuring to reduce the catastrophic fear of 'going crazy' caused by the symptoms\n\n🗣️ PSYCHOTHERAPY:\n• Often treatment-resistant to medications. \n\n• Lamotrigine (glutamate release inhibitor) or SSRIs combined with Clonazepam may offer partial relief in some cases by modulating cortical excitability.",
    "specifiers": [
      "None."
    ]
  },
  {
    "code": "DSM5-DEPR-1",
    "name": "Disruptive Mood Dysregulation Disorder (DMDD)",
    "category": "Mood-Suicide",
    "durationRequired": "onset must be before 10 years; diagnosis cannot be made before age 6 or after age 18",
    "criteriaSummary": [
      "Key Feature: Severe recurrent temper outbursts manifested verbally and/or behaviorally that are grossly out of proportion to the situation, with chronic irritability between outbursts.",
      "Must meet:",
      "1) Severe temper outbursts ≥3 times per week",
      "2) Mood between outbursts is persistently irritable/angry most of the day, nearly every day",
      "3) Present in ≥2 settings (home, school, peers)",
      "4) Symptoms present ≥12 months",
      "5) No manic/hypomanic episodes lasting >1 day"
    ],
    "differentials": [
      "Bipolar Disorders",
      "ODD",
      "ADHD, MDD, Anxiety Disorders, ASD",
      "Intermittent Explosive Disorder (IED)"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • before age 10\n\n🤝 COMORBIDITIES:\n• ADHD\n• MDD\n• Anxiety Disorders\n• Autism Spectrum Disorder\n\n🧬 ETIOLOGY:\n• etiology is linked to severe deficits in emotion regulation and frustration tolerance\n\n• high familial rates of depression and anxiety, but NOT bipolar disorder\n\n🗣️ PSYCHOTHERAPY:\n• Cognitive Behavioral Therapy / Parent Management Training (PMT) - teaches the child emotion regulation skills and teaches parents highly structured contingency management to avoid reinforcing outbursts\n\n💊 PHARMACOTHERAPY:\n• No single FDA-approved drug specifically for DMDD. \n\n• SSRIs (for underlying mood/anxiety), stimulants (if comorbid ADHD is a trigger), or low-dose Atypical Antipsychotics (Risperidone) for severe aggression.",
    "specifiers": [
      "None."
    ]
  },
  {
    "code": "DSM5-DEPR-2",
    "name": "Major Depressive Disorder (MDD)",
    "category": "Mood-Suicide",
    "durationRequired": "≥2 weeks",
    "criteriaSummary": [
      "Key Feature: A period of at least 2 weeks featuring depressed mood or loss of interest/pleasure, accompanied by specific cognitive and physical symptoms.",
      "Must meet ≥5 of 9 symptoms for 2 weeks (must include #1 or #2):",
      "1) Depressed mood",
      "2) Anhedonia",
      "3) Significant weight/appetite change",
      "4) Insomnia/Hypersomnia",
      "5) Psychomotor agitation/retardation",
      "6) Fatigue",
      "7) Feelings of worthlessness/guilt",
      "8) Diminished concentration",
      "9) Suicidal ideation/attempts"
    ],
    "differentials": [
      "Bipolar Disorder (Manic/Mixed Episodes with Irritable Mood)",
      "Adjustment Disorder with Depressed Mood",
      "Depressive Disorder Due to Another Medical Condition",
      "Obstructive Sleep Apnea",
      "Substance/Medication",
      "ADHD",
      "Normal Sadness",
      "Other Conditions (Focus of Clinical Attention)"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\nSIGECAPS\n\nSleep\nInterest\nGuilt/Worthlessness\nEnergy\nConcentration\nAppetite\nPsychomotor Slowing\nSuicide\n\n⏳ ONSET: • any age\n• peak onset in 20s\n\n🤝 COMORBIDITIES:\n• Anxiety Disorders\n• Substance Use Disorders\n• Personality Disorders\n• Medical conditions\n\n🧬 ETIOLOGY:\n• biological: monoamine deficiency (5-HT, NE, DA), HPA axis hyperactivity\n\n• genetic: 3-fold increased risk in first-degree relatives\n\n• environmental: stress, loss, trauma\n\n🗣️ PSYCHOTHERAPY:\n• CBT / Behavioral Activation (BA) / Interpersonal Therapy (IPT) - CBT challenges negative cognitive triads, BA forces re-engagement with reinforcing activities, and IPT resolves interpersonal disputes\n\n💊 PHARMACOTHERAPY:\n• SSRIs (Sertraline, Escitalopram) / SNRIs / Bupropionic - SSRIs block the SERT transporter, increasing synaptic serotonin. Downregulates hyperactive amygdala and promotes hippocampal neurogenesis (BDNF).\n\n• Fluoxetine (Prozac) -  best known",
    "specifiers": [
      "Single/Recurrent",
      "Severity",
      "With psychotic features",
      "With peripartum onset",
      "With seasonal pattern",
      "With atypical features",
      "With melancholic features",
      "With anxious distress"
    ]
  },
  {
    "code": "DSM5-DEPR-3",
    "name": "Persistent Depressive Disorder (Dysthymia)",
    "category": "Mood-Suicide",
    "durationRequired": "≥2 years",
    "criteriaSummary": [
      "Key Feature: Chronically depressed mood that occurs for most of the day, more days than not, for at least 2 years.",
      "Must meet:",
      "1) Depressed mood for ≥2 years (1 year for children/adolescents)",
      "2) ≥2 of 6 symptoms",
      "poor appetite/overeating",
      "insomnia/hypersomnia",
      "low energy",
      "low self-esteem",
      "poor concentration",
      "feelings of hopelessness",
      "3) Has not been without symptoms for >2 months at a time"
    ],
    "differentials": [
      "Major Depressive Disorder",
      "Psychotic Disorders",
      "Depressive/Bipolar Disorder Due to Another Medical Condition",
      "Substance/Medication",
      "Personality Disorders"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\nHE'S 2 SAD\n\nHopelessness\nEnergy low\nSelf-esteem\n2 years of symptoms\nSleep decreased\nAppetite poor\nDifficulty making decisions\n\n⏳ ONSET: • often early/insidious (childhood, adolescence, or early adult)\n\n🤝 COMORBIDITIES:\n• Anxiety Disorders\n• Substance Use Disorders\n• Personality Disorders\n\n🧬 ETIOLOGY:\n• similar to MDD\n\n• stronger association with early childhood trauma, parental loss, and chronic ongoing stress\n\n• greater genetic loading for chronic depression\n\n🗣️ PSYCHOTHERAPY:\n• Cognitive Behavioral Analysis System of Psychotherapy (CBASP) - specifically designed for chronic depression which focuses on resolving interpersonal avoidance and teaching patients how their behavior affects others\n\n💊 PHARMACOTHERAPY:\n• SSRIs/SNRIs - effective, though chronic depression often requires a combination of robust pharmacotherapy and intensive psychotherapy for full remission.\n\n• Fluoxetine (Prozac) - best known",
    "specifiers": [
      "With pure dysthymic syndrome",
      "With persistent major depressive episode",
      "With intermittent major depressive episodes"
    ]
  },
  {
    "code": "DSM5-DEPR-4",
    "name": "Premenstrual Dysphoric Disorder (PMDD)",
    "category": "Mood-Suicide",
    "durationRequired": "repeated cycles over a year",
    "criteriaSummary": [
      "Key Feature: Expression of severe mood lability, irritability, dysphoria, and anxiety symptoms that occur repeatedly during the premenstrual phase of the cycle.",
      "In the majority of menstrual cycles, ≥5 symptoms must be present in the final week before onset of menses, start to improve after onset, and become minimal postmenses.",
      "Must include ≥1 core (affective lability, irritability/anger, depressed mood, anxiety) AND ≥1 physical/cognitive (decreased interest, concentration issues, fatigue, appetite change, sleep change, physical swelling/pain)."
    ],
    "differentials": [
      "Premenstrual Syndrome (PMS)",
      "Dysmenorrhea",
      "Bipolar Disorder / MDD / PDD",
      "Substance/Medication"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • any point after menarche\n\n🤝 COMORBIDITIES:\n• MDD\n• Anxiety Disorders\n\n🧬 ETIOLOGY:\n• biological: abnormal sensitivity to normal fluctuations of neurosteroids (allopregnanolone) and estrogen/progesterone during the luteal phase\n\n• genetic heritability ~50%\n\n🗣️ PSYCHOTHERAPY:\n• CBT - helps women develop coping strategies for the luteal phase, cognitive reframing of irritability, and stress management\n\n💊 PHARMACOTHERAPY:\n• SSRIs (Fluoxetine, Sertraline) - specifically approved for MDD for it can be dosed continuously or just during the luteal phase. \n→ They act rapidly (unlike in MDD) by altering neurosteroid synthesis via 5-HT modulation.\n\n• Hormonal/oral contraceptives (Drospirenone) including drospirenone can also be effective for PMDD",
    "specifiers": [
      "None."
    ]
  },
  {
    "code": "DSM5-DEPR-5",
    "name": "Substance/Medication-Induced Depressive Disorder",
    "category": "Mood-Suicide",
    "durationRequired": "during intoxication/withdrawal, resolving after clearance (usually <1 month)",
    "criteriaSummary": [
      "Key Feature: Prominent and persistent disturbance in mood characterized by depressed mood/anhedonia directly resulting from substance use.",
      "Must meet:",
      "1) Symptoms of a depressive episode",
      "2) Evidence that symptoms developed during or soon after substance intoxication or withdrawal, or after exposure to a medication",
      "3) The involved substance is capable of producing the symptoms"
    ],
    "differentials": [
      "Substance Intoxication and Withdrawal",
      "Primary Depressive Disorder (MDD)",
      "Depressive Disorder Due to Another Medical Condition"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • varies based on substance use\n\n🤝 COMORBIDITIES:\n• Other Substance Use Disorders\n\n🧬 ETIOLOGY:\n• direct neurotoxic or neurochemical disruption (e.g., severe dopamine/serotonin depletion following cocaine/methamphetamine withdrawal, or depressant effects of heavy alcohol intoxication)\n\n🗣️ PSYCHOTHERAPY:\n• Substance Use Treatment - motivational interviewing, CBT for relapse prevention. \n\n• The primary psychological intervention is maintaining abstinence.\n\n💊 PHARMACOTHERAPY:\n• Generally, standard antidepressants are NOT first-line.\n\n• The primary treatment is detoxification and abstinence; symptoms usually resolve as the brain's neurochemistry achieves homeostasis.",
    "specifiers": [
      "With onset during intoxication",
      "With onset during withdrawal"
    ]
  },
  {
    "code": "DSM5-DEPR-6",
    "name": "Depressive Disorder Due to Another Medical Condition",
    "category": "Mood-Suicide",
    "durationRequired": "tied to the medical condition",
    "criteriaSummary": [
      "Key Feature: A prominent and persistent period of depressed mood that is the direct pathophysiological consequence of another medical condition.",
      "Must meet:",
      "1) Prominent depressed mood",
      "2) Evidence from history/labs that the disturbance is the DIRECT pathophysiological consequence of a medical condition (e.g., Parkinson's, Hypothyroidism, Stroke)"
    ],
    "differentials": [
      "Primary Depressive Disorders (not due to a medical condition)",
      "Medication",
      "Adjustment Disorder"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • varies\n\n🤝 COMORBIDITIES:\n• Anxiety Disorders\n\n🧬 ETIOLOGY:\n• direct central nervous system lesions (stroke, MS, Parkinson's, Huntington's), endocrine abnormalities (hypo/hyperthyroidism, Cushing's), or systemic illness\n\n🗣️ PSYCHOTHERAPY:\n• Supportive Therapy / CBT - helps the patient cope with the physical illness and the resultant mood changes.\n\n💊 PHARMACOTHERAPY:\n• Treat the underlying medical condition first (e.g., Levothyroxine for hypothyroidism). If depression persists, SSRIs are used cautiously, considering medical contraindications.",
    "specifiers": [
      "With depressive features",
      "With major depressive-like episode",
      "With mixed features"
    ]
  },
  {
    "code": "DSM5-DEPR-7",
    "name": "Other Specified / Unspecified Depressive Disorder",
    "category": "Mood-Suicide",
    "durationRequired": "varies",
    "criteriaSummary": [
      "Key Feature: Symptoms characteristic of a depressive disorder that cause significant distress but do not meet full criteria for any specific depressive disorder.",
      "Clinician chooses to communicate the specific reason the presentation doesn't meet criteria (Other Specified) OR chooses not to specify the reason, often due to insufficient information in ER settings (Unspecified)."
    ],
    "differentials": [
      "Rule out full criteria for MDD, PDD, Adjustment Disorder, and Bipolar Disorders."
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • varies\n\n🤝 COMORBIDITIES:\n• Varies.\n\n🧬 ETIOLOGY:\n• Varies.\n\n🗣️ PSYCHOTHERAPY:\n• CBT\n• Behavioral Activation\n\n💊 PHARMACOTHERAPY:\n• Targeted symptom relief based on severity.",
    "specifiers": [
      "Examples: Recurrent brief depression, Short-duration depressive episode (4-13 days)"
    ]
  },
  {
    "code": "DSM5-BIPO-1",
    "name": "Bipolar I Disorder",
    "category": "Mood-Suicide",
    "durationRequired": "≥1 week for Mania",
    "criteriaSummary": [
      "Key Feature: Characterized by the occurrence of at least one manic episode, often alternating with major depressive episodes.",
      "Must meet criteria for at least 1  Manic Episode: A distinct period of abnormally and persistently elevated, expansive, or irritable mood AND persistently increased goal-directed activity/energy, lasting ≥1 week (or any duration if hospitalized).",
      "Plus ≥3 symptoms (4 if mood is only irritable): Inflated self-esteem/grandiosity, Decreased need for sleep, More talkative, Flight of ideas, Distractibility, Increased goal-directed activity, Excessive involvement in activities with high potential for painful consequences."
    ],
    "differentials": [
      "MDD / PDD",
      "Other Bipolar Disorders",
      "Bipolar Due to Another Medical Condition",
      "Substance/Medication",
      "Cyclothymic Disorder",
      "DMDD",
      "Psychotic Disorders",
      "Anxiety Disorders (GAD, Panic, PTSD)"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\nDIGFAST\n\nDistractibility\nIndiscretion\nGrandiosity\nFlight of ideas\nActivity increased\nSleep decreased\nTalkativeness\n\n⏳ ONSET: • mean age of onset is 18 years\n\n🤝 COMORBIDITIES:\n• Anxiety Disorders\n• ADHD\n• Substance Use Disorders (very high)\n• Medical (metabolic syndrome)\n\n🧬 ETIOLOGY:\n• biological: dysregulation of dopamine and glutamate; altered intracellular signaling (GSK-3)\n\n• genetic: extremely high heritability (~80%)\n\n• environmental: stressful life events or sleep deprivation trigger episodes\n\n🗣️ PSYCHOTHERAPY:\n• Interpersonal and Social Rhythm Therapy (IPSRT) / Family-Focused Therapy (FFT) - focuses on stabilizing circadian rhythms (sleep/wake cycles, daily routines) and reducing family expressed emotion/conflict to prevent relapse\n\n💊 PHARMACOTHERAPY:\n• Mood Stabilizers (Lithium, Valproate) / Atypical Antipsychotics (Quetiapine, Olanzapine) - lithium inhibits GSK-3 and IP3, regulating cellular activity and preventing manic spikes.\n\n• Antidepressants are generally AVOIDED as monotherapy due to the risk of triggering mania.",
    "specifiers": [
      "Mild/Moderate/Severe",
      "With psychotic features",
      "With mixed features",
      "With rapid cycling (≥4 mood episodes/year)",
      "With seasonal pattern"
    ]
  },
  {
    "code": "DSM5-BIPO-2",
    "name": "Bipolar II Disorder",
    "category": "Mood-Suicide",
    "durationRequired": "Hypomania ≥4 days; MDD ≥2 weeks",
    "criteriaSummary": [
      "Key Feature: Characterized by a clinical course of recurring mood episodes consisting of one or more major depressive episodes and at least one hypomanic episode.",
      "Must meet:",
      "1) ≥1 Hypomanic Episode (same symptoms as mania, but lasting ≥4 days, clear change in functioning, but NOT severe enough to cause marked impairment or require hospitalization, no psychosis)",
      "2) ≥1 Major Depressive Episode",
      "3) Has NEVER had a full Manic Episode"
    ],
    "differentials": [
      "MDD / PDD",
      "Other Bipolar Disorders",
      "Bipolar Due to Another Medical Condition",
      "Substance/Medication",
      "Cyclothymic Disorder",
      "DMDD",
      "Psychotic Disorders",
      "Anxiety Disorders (GAD, Panic, PTSD)"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\nDIGFAST\n\nDistractibility\nIndiscretion\nGrandiosity\nFlight of ideas\nActivity increased\nSleep decreased\nTalkativeness\n\n⏳ ONSET: • mid-20s\n\n🤝 COMORBIDITIES:\n• Anxiety Disorders (75%)\n• Substance Use Disorders\n• Eating Disorders\n\n🧬 ETIOLOGY:\n• similar to Bipolar I, highly genetic\n\n• severe depressive burden often drives the morbidity and suicide risk in Bipolar II\n\n🗣️ PSYCHOTHERAPY:\n• CBT / IPSRT - therapy often heavily focuses on managing the severe, chronic depressive episodes, identifying hypomanic triggers, and ensuring medication adherence.\n\n💊 PHARMACOTHERAPY:\n• Mood Stabilizers (Lamotrigine, Lithium) / Atypical Antipsychotics (Lurasidone, Quetiapine) - Lamotrigine inhibits glutamate release and is excellent for preventing bipolar depression while Lurasidone blocks D2 and 5-HT7 receptors, highly effective for bipolar depression.",
    "specifiers": [
      "Current/most recent episode (Hypomanic, Depressed)",
      "With rapid cycling",
      "With mixed features"
    ]
  },
  {
    "code": "DSM5-BIPO-3",
    "name": "Cyclothymic Disorder",
    "category": "Mood-Suicide",
    "durationRequired": "≥2 years",
    "criteriaSummary": [
      "Key Feature: A chronic, fluctuating mood disturbance involving numerous periods of hypomanic symptoms and depressive symptoms.",
      "Must meet:",
      "1) For ≥2 years (1 year in children), numerous periods with hypomanic symptoms (not meeting full criteria for hypomanic episode) and depressive symptoms (not meeting full criteria for MDD)",
      "2) Symptoms present ≥half the time; not without symptoms for >2 months",
      "3) Criteria for major depressive, manic, or hypomanic episode have never been met"
    ],
    "differentials": [
      "Bipolar/Depressive Disorder Due to Another Medical Condition",
      "Substance/Medication",
      "Bipolar I/II with Rapid Cycling",
      "Borderline Personality Disorder"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • adolescence or early adulthood\n\n🤝 COMORBIDITIES:\n• Substance Use Disorders\n• Sleep Disorders\n\n🧬 ETIOLOGY:\n• shares genetic etiology with Bipolar I and II\n\n• 15-50% risk of eventually developing Bipolar I or II\n\n🗣️ PSYCHOTHERAPY:\n• CBT / IPSRT - helps patients recognize mood swings, build coping strategies, repair interpersonal relationships damaged by mood lability, and regulate sleep.\n\n💊 PHARMACOTHERAPY:\n• Mood Stabilizers (Lithium, Valproate) or low-dose Atypical Antipsychotics to dampen the amplitude of the continuous mood oscillations.",
    "specifiers": [
      "None."
    ]
  },
  {
    "code": "DSM5-BIPO-4",
    "name": "Substance/Medication-Induced Bipolar and Related Disorder",
    "category": "Mood-Suicide",
    "durationRequired": "tied to substance exposure",
    "criteriaSummary": [
      "Key Feature: Prominent and persistent elevation, expansion, or irritability of mood, with or without depressed mood, caused by a substance.",
      "Must meet:",
      "1) Prominent elevated/irritable mood",
      "2) Evidence that symptoms developed during/after intoxication/withdrawal of a substance (e.g., stimulants, cocaine, corticosteroids, antidepressants)",
      "3) Not better explained by primary bipolar disorder"
    ],
    "differentials": [
      "Primary Bipolar Disorder"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • varies\n\n🤝 COMORBIDITIES:\n• Substance Use Disorders\n\n🧬 ETIOLOGY:\n• direct pharmacological induction of excess dopamine/norepinephrine in the synaptic cleft (e.g., by cocaine/amphetamines) or iatrogenic induction via corticosteroids or SSRIs\n\n🗣️ PSYCHOTHERAPY:\n• Substance Use Counseling / Psychoeducation - discontinuation of the offending agent.\n\n💊 PHARMACOTHERAPY:\n• Discontinue the offending substance/medication.\n\n• Short-term use of Benzodiazepines or Antipsychotics may be required to manage acute severe agitation/mania until the substance clears.",
    "specifiers": [
      "With onset during intoxication",
      "With onset during withdrawal"
    ]
  },
  {
    "code": "DSM5-BIPO-5",
    "name": "Bipolar and Related Disorder Due to Another Medical Condition",
    "category": "Mood-Suicide",
    "durationRequired": "tied to medical condition",
    "criteriaSummary": [
      "Key Feature: A prominent and persistent period of abnormally elevated, expansive, or irritable mood that is a direct consequence of a medical condition.",
      "Must meet:",
      "1) Prominent elevated/irritable mood",
      "2) Evidence from history/labs that the disturbance is the DIRECT pathophysiological consequence of another medical condition (e.g., Multiple Sclerosis, Stroke, Hyperthyroidism)"
    ],
    "differentials": [
      "Delirium, Catatonia, and Acute Anxiety",
      "Medication"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • varies\n\n🤝 COMORBIDITIES:\n• Medical comorbidities\n\n🧬 ETIOLOGY:\n• direct structural or endocrine disruption of mood-regulating brain circuits (e.g., hyperthyroidism, systemic lupus erythematosus, right hemispheric stroke)\n\n🗣️ PSYCHOTHERAPY:\n• Supportive Therapy - to cope with the underlying medical illness.\n\n💊 PHARMACOTHERAPY:\n• Treat the underlying medical condition (e.g., antithyroid medications).\n\n• Symptomatic management with low-dose antipsychotics or mood stabilizers if necessary.",
    "specifiers": [
      "With manic features",
      "With manic- or hypomanic-like episode",
      "With mixed features"
    ]
  },
  {
    "code": "DSM5-BIPO-6",
    "name": "Other Specified / Unspecified Bipolar and Related Disorder",
    "category": "Mood-Suicide",
    "durationRequired": "varies",
    "criteriaSummary": [
      "Key Feature: Symptoms characteristic of a bipolar disorder that cause significant distress but do not meet full criteria.",
      "Used when the clinician chooses to communicate the reason (Other Specified) or lacks sufficient information (Unspecified) for why the presentation doesn't meet full bipolar criteria."
    ],
    "differentials": [
      "Rule out MDD, Bipolar I, Bipolar II, Cyclothymia."
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • varies\n\n🤝 COMORBIDITIES:\n• Varies\n\n🧬 ETIOLOGY:\n• varies\n\n🗣️ PSYCHOTHERAPY:\n• Mood monitoring, sleep hygiene, CBT\n\n💊 PHARMACOTHERAPY:\n• Targeted symptomatic management",
    "specifiers": [
      "Examples: Short-duration hypomanic episodes (2-3 days), Hypomanic episode without prior major depressive episode."
    ]
  },
  {
    "code": "DSM5-EATI-1",
    "name": "Pica",
    "category": "Eating-Sleep",
    "durationRequired": "≥1 month",
    "criteriaSummary": [
      "Key Feature: Persistent eating of nonnutritive, nonfood substances.",
      "Must meet:",
      "1) Eating nonnutritive/nonfood substances (e.g., dirt, paint, hair)",
      "2) Inappropriate to the developmental level",
      "3) Not part of a culturally supported practice",
      "4) If occurring with another disorder, it warrants independent clinical attention"
    ],
    "differentials": [
      "Other Mental Disorders (ASD, Schizophrenia, Kleine",
      "Anorexia Nervosa",
      "Factitious Disorder",
      "Non"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • childhood, adolescence, or adulthood (minimum age 2 years)\n\n🤝 COMORBIDITIES:\n• Autism Spectrum Disorder\n• Intellectual Disability\n• Schizophrenia\nvIron-deficiency anemia\n\n🧬 ETIOLOGY:\n• biological: iron/zinc deficiencies\n\n• environmental: neglect, lack of supervision, developmental delays\n\n🗣️ PSYCHOTHERAPY:\n• Applied Behavior Analysis (ABA) / Behavioral Therapy - uses differential reinforcement of incompatible behaviors and environmental modification to reduce access to nonfood items.\n\n💊 PHARMACOTHERAPY:\n• No specific FDA-approved medication. \n\n• Treat underlying nutritional deficiencies (e.g., iron supplements).\n\n• SSRIs occasionally used for compulsive variants.",
    "specifiers": [
      "In remission"
    ]
  },
  {
    "code": "DSM5-EATI-2",
    "name": "Rumination Disorder",
    "category": "Eating-Sleep",
    "durationRequired": "≥1 month",
    "criteriaSummary": [
      "Key Feature: Repeated regurgitation of food, which may be re-chewed, re-swallowed, or spit out.",
      "Must meet:",
      "1) Repeated regurgitation of food",
      "2) Not attributable to a gastrointestinal or other medical condition (e.g., GERD, pyloric stenosis)",
      "3) Does not occur exclusively during another eating disorder"
    ],
    "differentials": [
      "Gastrointestinal conditions",
      "Anorexia nervosa and bulimia nervosa"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • can occur in infancy, childhood, adolescence, or adulthood\n\n🤝 COMORBIDITIES:\n• Intellectual Disability\n• Generalized Anxiety Disorder\n\n🧬 ETIOLOGY:\n• psychosocial stress, neglect, lack of stimulation (in infants)\n\n• habitual learned response\n\n🗣️ PSYCHOTHERAPY:\n• Diaphragmatic Breathing / Habit Reversal - teaches the patient to engage in deep breathing immediately after eating, which relaxes the diaphragm and physically prevents regurgitation.\n\n💊 PHARMACOTHERAPY:\n• Generally not treated with medications.\n\n• Baclofen (muscle relaxant) may be used off-label to increase lower esophageal sphincter pressure in refractory cases.",
    "specifiers": [
      "In remission"
    ]
  },
  {
    "code": "DSM5-EATI-3",
    "name": "Avoidant/Restrictive Food Intake Disorder (ARFID)",
    "category": "Eating-Sleep",
    "durationRequired": "persistent (no specific duration, but long enough to cause medical/psychosocial impact)",
    "criteriaSummary": [
      "Key Feature: An eating or feeding disturbance manifested by persistent failure to meet appropriate nutritional and/or energy needs.",
      "Must meet:",
      "1) Failure to meet nutritional needs leading to ≥1 of:",
      "significant weight loss (or faltering growth)",
      "significant nutritional deficiency",
      "dependence on enteral feeding/supplements, or",
      "marked interference with psychosocial functioning",
      "2) Not due to lack of available food/culture",
      "3) NO evidence of body image disturbance"
    ],
    "differentials": [
      "Other Medical Conditions",
      "Neurological/Neuromuscular/Structural Conditions",
      "Reactive Attachment Disorder",
      "ASD",
      "Specific Phobia / Social Anxiety / Anxiety Disorders",
      "Anorexia Nervosa",
      "OCD",
      "MDD"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • typically infancy or early childhood\n• can persist into adulthood\n\n🤝 COMORBIDITIES:\n• Autism Spectrum Disorder\n• ADHD\n• Anxiety Disorders\n• OCD\n\n🧬 ETIOLOGY:\n• sensory sensitivities (texture/smell/color), negative conditioned response (past choking/vomiting event), or generalized lack of interest in eating\n\n🗣️ PSYCHOTHERAPY:\n• Cognitive Behavioral Therapy (CBT-AR) / Family-Based Treatment - involves systematic desensitization to feared/disliked foods and parent-led nutritional rehabilitation.\n\n💊 PHARMACOTHERAPY:\n• Cyproheptadine (antihistamine) is sometimes used off-label to stimulate appetite.\n\n• Treat comorbid anxiety with SSRIs if needed.",
    "specifiers": [
      "In remission"
    ]
  },
  {
    "code": "DSM5-EATI-4",
    "name": "Anorexia Nervosa",
    "category": "Eating-Sleep",
    "durationRequired": "symptoms usually present for ≥3 months",
    "criteriaSummary": [
      "Key Feature: Restriction of energy intake leading to a significantly low body weight, accompanied by intense fear of gaining weight and body image disturbance.",
      "Must meet:",
      "1) Restriction of energy intake leading to significantly low body weight (BMI < 18.5 in adults)",
      "2) Intense fear of gaining weight or becoming fat, or persistent behavior interfering with weight gain",
      "3) Disturbance in self-perceived weight/shape, undue influence of weight on self-evaluation, or lack of recognition of the seriousness of low weight"
    ],
    "differentials": [
      "Medical Conditions",
      "MDD",
      "Schizophrenia",
      "Substance Use Disorders",
      "Social Anxiety / OCD / BDD",
      "Bulimia Nervosa",
      "ARFID"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\nindividuals with anorexia want to get RID of their weight\n\nRestriction of intake leading to significantly low body weight\nIntense fear of weight gain\nDisturbance in perception of one's weight or body image\n\nUNDER-rexia\n\n⏳ ONSET: • usually adolescence or young adulthood\n\n🤝 COMORBIDITIES:\n• Bipolar, Depressive, and Anxiety Disorders\n• OCD\n• Substance Use Disorders\n\n🧬 ETIOLOGY:\n• genetic: highly heritable (50-60%)\n\n• neurobiological: altered serotonin/dopamine pathways related to reward and cognitive control\n\n• cultural: idealization of thinness\n\n🗣️ PSYCHOTHERAPY:\n• Hospitalization\n\n• Refeeding\n\n• Family-Based Treatment (FBT) for adolescents (Maudsley approach) - empowers parents to take control of the child's eating until weight is restored.\n\n• CBT-E for adults - targets perfectionism and shape-checking behaviors.\n\n💊 PHARMACOTHERAPY:\n• Nutritional rehabilitation is paramount.\n\n• SSRIs are INEFFECTIVE at low body weight.\n\n• Olanzapine (Atypical Antipsychotic) is sometimes used to promote weight gain and reduce severe obsessive ruminations about food.",
    "specifiers": [
      "Restricting type",
      "Binge-eating/purging type",
      "Mild/Moderate/Severe/Extreme (based on BMI)"
    ]
  },
  {
    "code": "DSM5-EATI-5",
    "name": "Bulimia Nervosa",
    "category": "Eating-Sleep",
    "durationRequired": "≥1x/week for 3 months",
    "criteriaSummary": [
      "Key Feature: Recurrent episodes of binge eating followed by inappropriate compensatory behaviors to prevent weight gain.",
      "Must meet:",
      "1) Recurrent binge eating (eating an abnormally large amount of food in a discrete period with a sense of lack of control)",
      "2) Recurrent inappropriate compensatory behaviors (vomiting, laxatives, fasting, excessive exercise)",
      "3) Both occur at least once a week for 3 months",
      "4) Self-evaluation is unduly influenced by body shape/weight",
      "5) Does not occur exclusively during Anorexia Nervosa"
    ],
    "differentials": [
      "Anorexia Nervosa, Binge",
      "Binge",
      "Kleine",
      "MDD with Atypical Features",
      "Borderline Personality Disorder"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\nBOWL-emia\n\nBinging\nOffsetting (purging)\nWeekly for >=3 months\nLinked to self-esteem\n\n⏳ ONSET: • adolescence or young adulthood\n\n🤝 COMORBIDITIES:\n• Depressive Disorders\n• Anxiety Disorders\n• Borderline Personality Disorder\n• Substance Use\n\n🧬 ETIOLOGY:\n• genetic vulnerabilities, childhood obesity, early pubertal maturation, childhood physical/sexual abuse. Internalization of thin ideal\n\n🗣️ PSYCHOTHERAPY:\n• CBT-E (Enhanced CBT) - the gold standard which focuses on normalizing eating patterns, disrupting the binge-purge cycle, and challenging cognitive distortions regarding body shape and weight.\n\n💊 PHARMACOTHERAPY:\n• SSRIs (Fluoxetine) - high doses (60 mg/day) reduce the frequency of binge eating and vomiting, independently of its antidepressant effects. \n\nNote: Bupropion is CONTRAINDICATED due to seizure risk in purging patients.",
    "specifiers": [
      "Mild/Moderate/Severe/Extreme (based on frequency of compensatory behaviors)"
    ]
  },
  {
    "code": "DSM5-EATI-6",
    "name": "Binge-Eating Disorder (BED)",
    "category": "Eating-Sleep",
    "durationRequired": "≥1x/week for 3 months",
    "criteriaSummary": [
      "Key Feature: Recurrent episodes of binge eating without the regular use of inappropriate compensatory behaviors.",
      "Must meet:",
      "1) Recurrent binge eating with a sense of lack of control",
      "2) Binges are associated with ≥3 of:",
      "eating rapidly",
      "eating until uncomfortably full",
      "eating large amounts when not hungry",
      "eating alone out of embarrassment",
      "feeling disgusted/guilty afterward",
      "3) Marked distress regarding binges",
      "4) Occurs at least once a week for 3 months",
      "5) NO compensatory behaviors"
    ],
    "differentials": [
      "Bulimia Nervosa",
      "Obesity",
      "Anxiety Disorders",
      "Kleine",
      "Depressive / Bipolar Disorders",
      "Borderline Personality Disorder"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • typically young adulthood or later adulthood\n\n🤝 COMORBIDITIES:\n• Bipolar Disorders\n• Depressive Disorders\n• Anxiety Disorders\n\n🧬 ETIOLOGY:\n• genetic inheritance\n\n• often triggered by periods of dietary restriction, negative affect, or interpersonal stress\n\n• associated with altered dopamine reward circuitry\n\n🗣️ PSYCHOTHERAPY:\n• CBT / Interpersonal Psychotherapy (IPT) - CBT targets the triggers for binge eating and establishes regular eating patterns while IPT focuses on resolving the interpersonal stressors that trigger emotional eating.\n\n💊 PHARMACOTHERAPY:\n• Do not offer medication as the sole treatment for binge eating disorder.\n\n• Lisdexamfetamine (Vyvanse) - FDA-approved for severe BED; a stimulant that suppresses appetite and impulsive eating.\n\n• SSRIs and Topiramate are also used off-label to reduce binge frequency.",
    "specifiers": [
      "Mild/Moderate/Severe/Extreme (based on frequency of binges)"
    ]
  },
  {
    "code": "DSM5-EATI-7",
    "name": "Enuresis",
    "category": "Eating-Sleep",
    "durationRequired": "≥2x/week for 3 months",
    "criteriaSummary": [
      "Key Feature: Repeated voiding of urine into bed or clothes, whether involuntary or intentional.",
      "Must meet:",
      "1) Repeated voiding of urine into bed/clothes",
      "2) Clinically significant: ≥2 times/week for 3 consecutive months OR causes significant distress/impairment",
      "3) Chronological age is at least 5 years (or equivalent developmental level)",
      "4) Not attributable to a substance (diuretic) or medical condition (diabetes, spina bifida)"
    ],
    "differentials": [
      "Medical Conditions",
      "Medication"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: age ≥5 years\n\n🤝 COMORBIDITIES:\n• ADHD\n• Sleep Arousal Disorders\n\n🧬 ETIOLOGY:\n• delayed maturation of the central nervous system regarding bladder control, genetic factors (highly familial), decreased nocturnal antidiuretic hormone (ADH) secretion\n\n🗣️ PSYCHOTHERAPY:\n• Urine Alarm Therapy (Bell-and-Pad) - moisture triggers an alarm, waking the child, conditioning them to associate bladder fullness with waking; the most effective long-term treatment.\n\n💊 PHARMACOTHERAPY:\n• Desmopressin (DDAVP) - synthetic antidiuretic hormone that reduces urine production at night.\n→ Fast-acting but high relapse rate upon discontinuation.\n\n• Imipramine (TCA) is second-line due to toxicity risk.",
    "specifiers": [
      "Nocturnal only",
      "Diurnal only",
      "Nocturnal and diurnal"
    ]
  },
  {
    "code": "DSM5-EATI-8",
    "name": "Encopresis",
    "category": "Eating-Sleep",
    "durationRequired": "≥1x/month for 3 months",
    "criteriaSummary": [
      "Key Feature: Repeated passage of feces into inappropriate places, whether involuntary or intentional.",
      "Must meet:",
      "1) Repeated passage of feces into inappropriate places",
      "2) At least one such event occurs each month for ≥3 months",
      "3) Chronological age is at least 4 years",
      "4) Not attributable to a substance (laxatives) or medical condition (except through a mechanism involving constipation)"
    ],
    "differentials": [
      "Medical Conditions",
      "Medication"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: age ≥4 years\n\n🤝 COMORBIDITIES:\n• Oppositional Defiant Disorder\n• Conduct Disorder\n• ADHD\n• Urinary Incontinence\n\n🧬 ETIOLOGY:\n• usually results from chronic constipation leading to impacted feces and loss of rectal tone\n\n• the child ignores the urge to defecate due to pain, leading to involuntary overflow leakage\n\n🗣️ PSYCHOTHERAPY:\n• Behavioral Treatment + Medical Evacuation - demystification, establishing a structured toilet sitting routine after meals (to utilize the gastrocolic reflex), and positive reinforcement systems.\n\n💊 PHARMACOTHERAPY:\n• Laxatives (e.g., Polyethylene glycol/Miralax) - used aggressively to clear the impaction and maintain soft stools until the colon regains normal muscle tone and sensory feedback.",
    "specifiers": [
      "With constipation and overflow incontinence",
      "Without constipation and overflow incontinence"
    ]
  },
  {
    "code": "DSM5-EATI-9",
    "name": "Insomnia Disorder",
    "category": "Eating-Sleep",
    "durationRequired": "≥3 nights/week for ≥3 months",
    "criteriaSummary": [
      "Key Feature: A predominant complaint of dissatisfaction with sleep quantity or quality, associated with difficulty initiating or maintaining sleep.",
      "Must meet:",
      "1) Dissatisfaction with sleep quantity/quality with ≥1:",
      "difficulty initiating sleep",
      "difficulty maintaining sleep",
      "early-morning awakenings",
      "2) Causes significant distress/impairment",
      "3) Occurs ≥3 nights/week",
      "4) Present for ≥3 months",
      "5) Occurs despite adequate opportunity for sleep",
      "6) Not better explained by another sleep-wake disorder, substance, or medical condition"
    ],
    "differentials": [
      "Normal sleep variations",
      "Delayed Sleep Phase Type",
      "MDD/GAD"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • can occur at any age\n• common in young adulthood or late life\n\n🤝 COMORBIDITIES:\n• MDD\n• GAD\n• Medical conditions (pain, cardiovascular disease)\n\n🧬 ETIOLOGY:\n• hyperarousal of the central nervous system, poor sleep hygiene, stress, conditioned anxiety around the bed/sleeping\n\n🗣️ PSYCHOTHERAPY:\n• Sleep Hygiene\n\n• Cognitive Behavioral Therapy for Insomnia (CBT-I) - gold standard that involves sleep restriction therapy, stimulus control (bed is only for sleep/sex), cognitive restructuring of sleep anxiety, and sleep hygiene.\n\n💊 PHARMACOTHERAPY:\n• Z-Drugs (Zolpidem, Eszopiclone), Melatonin Agonists (Ramelteon), Dual Orexin Receptor Antagonists (Suvorexant) - they enhance GABA or block wakefulness pathways but is recommended only for short-term use due to tolerance.",
    "specifiers": [
      "With non-sleep disorder mental comorbidity",
      "With other medical comorbidity"
    ]
  },
  {
    "code": "DSM5-EATI-10",
    "name": "Hypersomnolence Disorder",
    "category": "Eating-Sleep",
    "durationRequired": "≥3 times/week for ≥3 months",
    "criteriaSummary": [
      "Key Feature: Self-reported excessive sleepiness despite a main sleep period lasting at least 7 hours.",
      "Must meet:",
      "1) Excessive sleepiness despite ≥7 hours sleep, with ≥1:",
      "recurrent periods of sleep/lapses into sleep within the same day",
      "a prolonged main sleep episode >9 hours that is unrefreshing",
      "difficulty being fully awake after abrupt awakening",
      "2) Occurs ≥3x/week for ≥3 months",
      "3) Causes significant impairment"
    ],
    "differentials": [
      "Narcolepsy",
      "Sleep Apnea",
      "MDD (Atypical features)"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • usually early adulthood (age 15-25)\n\n🤝 COMORBIDITIES:\n• Depressive Disorders\n• Bipolar Disorders\n• Substance Use\n\n🧬 ETIOLOGY:\n• often idiopathic\n\n• viral infections can be triggers\n\n• associated with dysfunction in histamine, dopamine, or orexin wake-promoting pathways\n\n🗣️ PSYCHOTHERAPY:\n• Behavioral Management - planned daytime napping (though often unrefreshing), consistent sleep schedules, and avoidance of shift work or heavy meals.\n\n💊 PHARMACOTHERAPY:\n• Stimulants (Modafinil, Methylphenidate) or Wake-Promoting Agents (Armodafinil) - act on dopamine/norepinephrine transporters to artificially maintain wakefulness during the day.",
    "specifiers": [
      "With mental comorbidity",
      "With medical comorbidity",
      "Acute/Subacute/Persistent"
    ]
  },
  {
    "code": "DSM5-EATI-11",
    "name": "Narcolepsy",
    "category": "Eating-Sleep",
    "durationRequired": "≥3 times/week for ≥3 months",
    "criteriaSummary": [
      "Key Feature: Recurrent periods of an irrepressible need to sleep, lapsing into sleep, or napping occurring within the same day.",
      "Must meet:",
      "1) Irrepressible need to sleep ≥3x/week for 3 months",
      "2) Requires ≥1 of:",
      "A) Cataplexy",
      "B) Hypocretin-1 deficiency (measured in CSF)",
      "C) Nocturnal sleep polysomnography showing REM sleep latency ≤15 minutes or Multiple Sleep Latency Test showing rapid REM onset"
    ],
    "differentials": [
      "Hypersomnolence Disorder",
      "Sleep Apnea",
      "Seizure Disorders"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • typically childhood, adolescence, or young adulthood\n\n🤝 COMORBIDITIES:\n• Obesity\n• Obstructive Sleep Apnea\n• MDD\n\n🧬 ETIOLOGY:\n• autoimmune destruction of hypocretin (orexin)-producing neurons in the lateral hypothalamus, strongly associated with HLA-DQB1 allele\n\n🗣️ PSYCHOTHERAPY:\n• behavioral: scheduled prophylactic naps (which are typically highly refreshing, unlike in Hypersomnolence) and strict sleep hygiene\n\n💊 PHARMACOTHERAPY:\n• Modafinil/Armodafinil for daytime sleepiness.\n\n• Sodium Oxybate (GHB) given at night to consolidate fragmented nighttime sleep and dramatically reduce daytime cataplexy.\n\n• SNRIs/SSRIs (Venlafaxine) used to suppress REM and treat cataplexy.",
    "specifiers": [
      "Narcolepsy without cataplexy but with hypocretin deficiency",
      "Autosomal dominant cerebellar ataxia/deafness/narcolepsy, etc."
    ]
  },
  {
    "code": "DSM5-EATI-12",
    "name": "Obstructive Sleep Apnea Hypopnea (OSAH)",
    "category": "Eating-Sleep",
    "durationRequired": "N/A (Diagnosed via PSG).",
    "criteriaSummary": [
      "Key Feature: Recurrent episodes of upper airway collapse and obstruction during sleep.",
      "Must meet:",
      "A) Polysomnography shows ≥5 obstructive apneas/hypopneas per hour of sleep + nocturnal breathing disturbances (snoring, gasping) OR daytime sleepiness/fatigue. OR",
      "B) Evidence by polysomnography of ≥15 obstructive apneas/hypopneas per hour of sleep regardless of accompanying symptoms"
    ],
    "differentials": [
      "Central Sleep Apnea",
      "Narcolepsy"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • any age\n• prevalence increases with age\n\n🤝 COMORBIDITIES:\n• Hypertension\n• Type 2 Diabetes\n• Heart Failure\n• MDD\n• ADHD (especially in children)\n\n🧬 ETIOLOGY:\n• anatomical factors (obesity, thick neck, enlarged tonsils/adenoids), reduced upper airway muscle tone during sleep\n\n🗣️ PSYCHOTHERAPY:\n• CPAP (Continuous Positive Airway Pressure) Therapy - the mechanical gold standard that acts as a pneumatic splint to keep the airway open. \n\n• Weight loss and positional therapy (sleeping on the side) are behavioral cornerstones.\n\n• Surgical\n• Dental Device\n• Positional Sleep Trainer\n• Lifestyle\n\n💊 PHARMACOTHERAPY:\n• No specific psychiatric pharmacotherapy. \n\n• Modafinil is FDA-approved as an adjunct to CPAP for residual daytime sleepiness, but the underlying obstruction must be mechanically treated first.",
    "specifiers": [
      "Mild, Moderate, Severe (based on Apnea-Hypopnea Index)"
    ]
  },
  {
    "code": "DSM5-EATI-13",
    "name": "Central Sleep Apnea",
    "category": "Eating-Sleep",
    "durationRequired": "N/A (Diagnosed via PSG).",
    "criteriaSummary": [
      "Key Feature: Repeated episodes of apneas and hypopneas during sleep caused by variability in respiratory effort.",
      "Must meet:",
      "1) Evidence by polysomnography of ≥5 central apneas per hour of sleep",
      "2) Not better explained by another current sleep disorder (Central apneas are defined by a complete lack of respiratory effort, distinguishing them from obstructive apneas)"
    ],
    "differentials": [
      "Obstructive Sleep Apnea",
      "Sleep"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • often late adulthood, tied to medical conditions\n\n🤝 COMORBIDITIES:\n• Heart Failure\n• Stroke\n• Renal Failure\n\n🧬 ETIOLOGY:\n• heart failure (causes Cheyne-Stokes breathing), brainstem lesions, or chronic opioid use (depresses the medullary respiratory center)\n\n🗣️ PSYCHOTHERAPY:\n• Treat the underlying medical condition (e.g., optimize heart failure meds).\n\n• Adaptive Servo-Ventilation (ASV) or BiPAP machines to mechanically regulate the breathing pattern.\n\n💊 PHARMACOTHERAPY:\n• Acetazolamide or Theophylline may be used off-label to stimulate the respiratory drive in idiopathic cases.",
    "specifiers": [
      "Idiopathic",
      "Cheyne-Stokes breathing",
      "With comorbid opioid use"
    ]
  },
  {
    "code": "DSM5-EATI-14",
    "name": "Sleep-Related Hypoventilation",
    "category": "Eating-Sleep",
    "durationRequired": "N/A (Diagnosed via PSG).",
    "criteriaSummary": [
      "Key Feature: Episodes of decreased respiration associated with elevated CO2 levels during sleep.",
      "Must meet:",
      "1) Polysomnography demonstrates episodes of decreased respiration associated with elevated CO2 levels (Often defined as PaCO2 > 45 mm Hg)",
      "2) Not better explained by another sleep disorder"
    ],
    "differentials": [
      "Obstructive/Central Sleep Apnea"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • varies by etiology (congenital vs acquired)\n\n🤝 COMORBIDITIES:\n• Pulmonary hypertension,\n• Cor pulmonale\n• Obesity\n\n🧬 ETIOLOGY:\n• obesity hypoventilation syndrome (Pickwickian syndrome), severe COPD, neuromuscular disorders (ALS, Muscular Dystrophy), or use of CNS depressants\n\n🗣️ PSYCHOTHERAPY:\n• Non-Invasive Positive Pressure Ventilation (NIPPV) / BiPAP to assist ventilation and blow off excess CO2 during sleep.\n\n• Weight loss if obesity-related.\n\n💊 PHARMACOTHERAPY:\n• Avoid CNS depressants (benzodiazepines, alcohol, opioids) as they will fatally worsen the hypoventilation.\n\n• No specific psychotropic medication.",
    "specifiers": [
      "Idiopathic",
      "Congenital central alveolar hypoventilation",
      "Comorbid sleep-related hypoventilation"
    ]
  },
  {
    "code": "DSM5-EATI-15",
    "name": "Circadian Rhythm Sleep-Wake Disorders",
    "category": "Eating-Sleep",
    "durationRequired": "persistent.",
    "criteriaSummary": [
      "Key Feature: A persistent or recurrent pattern of sleep disruption primarily due to an alteration of the circadian system or a misalignment between the endogenous circadian rhythm and the sleep-wake schedule.",
      "Must meet:",
      "1) Persistent sleep disruption due to circadian misalignment",
      "2) Leads to excessive sleepiness, insomnia, or both",
      "3) Causes clinically significant distress or impairment in social, occupational, or other important areas of functioning"
    ],
    "differentials": [
      "Insomnia Disorder"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • varies (delayed phase often begins in adolescence)\n\n🤝 COMORBIDITIES:\n• Depressive Disorders\n• Bipolar Disorder\n\n🧬 ETIOLOGY:\n• genetic clock gene mutations, environmental demands (night shifts, jet travel), blindness (Non-24-hour type)\n\n🗣️ PSYCHOTHERAPY:\n• Chronotherapy / Light Therapy - systematically delaying or advancing sleep times.\n\n• Timed exposure to bright full-spectrum light (to suppress melatonin and reset the suprachiasmatic nucleus) and light restriction at night.\n\n💊 PHARMACOTHERAPY:\n• Exogenous Melatonin - given at specific times (e.g., early evening for delayed phase) to chronobiotically shift the internal clock.\n\n• Tasimelteon is approved for Non-24-hour disorder in the blind.",
    "specifiers": [
      "Delayed sleep phase",
      "Advanced sleep phase",
      "Irregular",
      "Non-24-hour",
      "Shift work"
    ]
  },
  {
    "code": "DSM5-EATI-16",
    "name": "Non-Rapid Eye Movement (NREM) Sleep Arousal Disorders",
    "category": "Eating-Sleep",
    "durationRequired": "Recurrent.",
    "criteriaSummary": [
      "Key Feature: Recurrent episodes of incomplete awakening from sleep, usually occurring during the first third of the major sleep episode, accompanied by either sleep terrors or sleepwalking.",
      "Must meet:",
      "1) Recurrent episodes of incomplete awakening",
      "2) Includes Sleepwalking (rising from bed and walking about, blank stare, unresponsive) OR Sleep Terrors (abrupt terror arousal, panicky scream, intense fear, autonomic arousal)",
      "3) Little or no dream imagery is recalled",
      "4) Amnesia for the episode"
    ],
    "differentials": [
      "Nightmare Disorder",
      "REM Sleep Behavior Disorder"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\nYou can REMember events (i.e. - no confusion, no amnesia) in REM parasomnias!\n\n⏳ ONSET: • mostly childhood\n• usually resolves by adolescence\n\n🤝 COMORBIDITIES:\n• Enuresis\n• Sleep Apnea\n\n🧬 ETIOLOGY:\n• genetic predisposition\n\n• episodes are strongly triggered by sleep deprivation, fever, stress, or CNS depressants\n\n• immaturity of the CNS\n\n🗣️ PSYCHOTHERAPY:\n• Reassurance and Safety - for children, primary treatment is securing the environment (locks on doors, removing hazards).\n\n• Scheduled awakenings (waking the child 15 mins before typical episodes) can break the cycle.\n\n💊 PHARMACOTHERAPY:\n• Medications rarely needed in children.\n\n• In severe, refractory adult cases, low-dose Benzodiazepines (Clonazepam) or TCAs can be used to suppress deep slow-wave sleep.",
    "specifiers": [
      "Sleepwalking type (with sleep-related eating / sexual behavior)",
      "Sleep terror type"
    ]
  },
  {
    "code": "DSM5-EATI-17",
    "name": "Nightmare Disorder",
    "category": "Eating-Sleep",
    "durationRequired": "Acute (<1 mo), Subacute (1-6 mos), Persistent (>6 mos)",
    "criteriaSummary": [
      "Key Feature: Repeated occurrences of extended, extremely dysphoric, and well-remembered dreams that usually involve efforts to avoid threats to survival, security, or physical integrity.",
      "Must meet:",
      "1) Repeated frightening dreams",
      "2) On awakening from the nightmare, the individual rapidly becomes oriented and alert",
      "3) Causes significant distress/impairment",
      "4) Usually occurs during the second half of the sleep episode (REM sleep)"
    ],
    "differentials": [
      "Sleep Terrors",
      "PTSD"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • usually begins in childhood\n• can persist or onset in adulthood after trauma\n\n🤝 COMORBIDITIES:\n• PTSD\n• MDD\n• Anxiety Disorders\n\n🧬 ETIOLOGY:\n• trauma, stress, withdrawal from REM-suppressing drugs (alcohol, SSRIs) causing REM rebound\n\n🗣️ PSYCHOTHERAPY:\n• Imagery Rehearsal Therapy (IRT) - a CBT technique where the patient writes down the nightmare, changes the ending to something positive/empowering, and mentally rehearses the new ending during the day.\n\n💊 PHARMACOTHERAPY:\n• Prazosin (Alpha-1 adrenergic antagonist) - off-label, highly effective that blocks the sympathetic noradrenergic arousal in the brain during REM sleep, preventing the physiological panic response.",
    "specifiers": [
      "During sleep onset",
      "With associated non-sleep disorder",
      "Acute/Subacute/Persistent"
    ]
  },
  {
    "code": "DSM5-EATI-18",
    "name": "Rapid Eye Movement (REM) Sleep Behavior Disorder",
    "category": "Eating-Sleep",
    "durationRequired": "Recurrent.",
    "criteriaSummary": [
      "Key Feature: Repeated episodes of arousal during sleep associated with vocalization and/or complex motor behaviors.",
      "Must meet:",
      "1) Repeated episodes of vocalization/motor behaviors",
      "2) Behaviors arise during REM sleep (typically >90 mins after sleep onset)",
      "3) Upon awakening, the individual is completely awake and alert",
      "4) Polysomnography shows REM sleep without atonia OR a history suggestive of it and an established synucleinopathy diagnosis"
    ],
    "differentials": [
      "Narcolepsy",
      "Non",
      "Sleep Paralysis",
      "Hypnopompic/Hypnagogic Hallucinations",
      "Nightmare Disorder",
      "Nocturnal Seizures",
      "Secondary RBD",
      "Obstructive Sleep Apnea"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • usually late adulthood (over age 50)\n\n🤝 COMORBIDITIES:\n• Parkinson's Disease\n• Lewy Body Dementia\n\n🧬 ETIOLOGY:\n• failure of the brainstem mechanisms (specifically the subcoeruleus nucleus) that normally induce muscle paralysis (atonia) during REM sleep\n\n• prodromal marker for alpha-synuclein neurodegenerative diseases\n\n🗣️ PSYCHOTHERAPY:\n• Environmental Safety - padding the bed, sleeping on the floor, removing nightstands to prevent injury to the patient or bed partner.\n\n💊 PHARMACOTHERAPY:\n• Clonazepam (Benzodiazepine) - highly effective at suppressing the motor behavior.\n\n• Melatonin (high dose) is an alternative first-line option with fewer side effects in the elderly.",
    "specifiers": [
      "None."
    ]
  },
  {
    "code": "DSM5-EATI-19",
    "name": "Restless Legs Syndrome (RLS)",
    "category": "Eating-Sleep",
    "durationRequired": "≥3 times/week for ≥3 months",
    "criteriaSummary": [
      "Key Feature: An urge to move the legs, usually accompanied by or occurring in response to uncomfortable and unpleasant sensations in the legs.",
      "Must meet:",
      "1) Urge to move the legs",
      "2) Urge begins or worsens during periods of rest or inactivity",
      "3) Urge is partially or totally relieved by movement",
      "4) Urge is worse in the evening/night than during the day, or occurs only in the evening/night",
      "5) Occurs ≥3x/week for 3 months"
    ],
    "differentials": [
      "Akathisia",
      "Nocturnal Leg Cramps"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\nURGE\n\nUrge to move limbs\nRest worsens the sensation\nGetting up to move offers temporary relief\nEvening is worse for symptoms\n\n⏳ ONSET: • can begin at any age, but most severe in middle/late adulthood\n\n🤝 COMORBIDITIES:\n• Depressive Disorders\n• Anxiety Disorders\n• Sleep Disorders\n\n🧬 ETIOLOGY:\n• brain iron deficiency (especially in the substantia nigra) leading to dopaminergic dysfunction\n\n• high genetic heritability\n\n• exacerbated by pregnancy or end-stage renal disease\n\n🗣️ PSYCHOTHERAPY:\n• Behavioral - avoidance of caffeine/alcohol, moderate exercise, pneumatic compression devices, and hot baths.\n\n💊 PHARMACOTHERAPY:\n• Dopamine Agonists (Pramipexole, Ropinirole) or Alpha-2-Delta Ligands (Gabapentin, Pregabalin)\n\n• Iron replacement therapy if serum ferritin is low (<75 mcg/L).",
    "specifiers": [
      "None."
    ]
  },
  {
    "code": "DSM5-SEXU-1",
    "name": "Delayed Ejaculation",
    "category": "Neurocognitive-Others",
    "durationRequired": "≥6 months",
    "criteriaSummary": [
      "Key Feature: Marked delay in, or marked infrequency or absence of, ejaculation.",
      "Must meet:",
      "1) Marked delay in ejaculation OR marked infrequency/absence of ejaculation",
      "2) Experienced on almost all or all (75-100%) occasions of partnered sexual activity",
      "3) Persists for ≥6 months",
      "4) Causes significant distress",
      "5) Not due to severe relationship distress, stressors, or substances/medications"
    ],
    "differentials": [
      "Major Depressive Disorder",
      "Anxiety Disorders"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n• usually acquired in adulthood\n• rarely lifelong\n\n⏳ ONSET: • Medication-Induced - SSRIs are the most common cause of delayed ejaculation. If strictly due to SSRIs, diagnose Substance/Medication-Induced Sexual Dysfunction.\n\n• Medical Condition - Pelvic surgery, severe neuropathy.\n\n🤝 COMORBIDITIES:\n• psychological: strict religious background, fear of impregnation, hostitility toward partner\n\n• biological/substance: SSRIs, alcohol neuropathy, advanced age\n\n🧬 ETIOLOGY:\n• Sex Therapy (Sensate Focus):- graduated exercises to reduce performance anxiety, increase tactile stimulation, and improve communication between partners.\n\n• Masturbatory retraining - fading from preferred fantasy to partner.\n\n🗣️ PSYCHOTHERAPY:\n• No FDA-approved medications.\n\n• If SSRI-induced, switch to Bupropion or Mirtazapine.\n\n• Off-label use of Amantadine or Cyproheptadine (serotonin antagonists) is sometimes attempted.",
    "specifiers": [
      "Lifelong/Acquired",
      "Generalized/Situational",
      "Mild/Moderate/Severe"
    ]
  },
  {
    "code": "DSM5-SEXU-2",
    "name": "Erectile Disorder",
    "category": "Neurocognitive-Others",
    "durationRequired": "≥6 months",
    "criteriaSummary": [
      "Key Feature: Repeated failure to obtain or maintain erections during partnered sexual activities.",
      "Must meet:",
      "1) ≥1 of:",
      "marked difficulty obtaining an erection",
      "marked difficulty maintaining an erection",
      "marked decrease in erectile rigidity",
      "2) Occurs 75-100% of occasions of sexual activity",
      "3) Lasts ≥6 months",
      "4) Causes significant distress",
      "5) Not better explained by nonsexual mental disorder, severe stress, or medical condition"
    ],
    "differentials": [
      "Cardiovascular disease",
      "Diabetes",
      "Major Depressive Disorder",
      "Anxiety"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n• increases significantly with age (usually acquired in older age)\n\n⏳ ONSET: • Normal aging - Occasional erectile failure is normal; disorder requires 75-100% frequency and marked distress.\n\n• Medical conditions - Diabetes, cardiovascular disease (highly comorbid, must determine if purely medical or mixed etiology).\n\n• Substance/Medication - Antidepressants, antihypertensives.\n\n🤝 COMORBIDITIES:\n• vascular insufficiency (atherosclerosis), neurological damage (prostate surgery), performance anxiety, relationship conflict\n\n🧬 ETIOLOGY:\n• CBT / Sensate Focus Therapy - temporarily banning intercourse to remove performance anxiety, focusing on non-demand touching and sensual pleasure, then gradually reintroducing penetration.\n\n🗣️ PSYCHOTHERAPY:\n• PDE-5 Inhibitors (Sildenafil/Viagra, Tadalafil/Cialis) - increase blood flow to the corpus cavernosum by inhibiting the breakdown of cGMP.\n→ Highly effective for both physiological and psychogenic ED.",
    "specifiers": [
      "Lifelong/Acquired",
      "Generalized/Situational",
      "Mild/Moderate/Severe"
    ]
  },
  {
    "code": "DSM5-SEXU-3",
    "name": "Female Orgasmic Disorder",
    "category": "Neurocognitive-Others",
    "durationRequired": "≥6 months",
    "criteriaSummary": [
      "Key Feature: Presence of either markedly delayed, markedly infrequent, or absent orgasms, or markedly reduced intensity of orgasmic sensations.",
      "Must meet:",
      "1) Marked delay, infrequency, or absence of orgasm OR markedly reduced intensity of orgasmic sensations",
      "2) Occurs 75-100% of occasions of sexual activity",
      "3) Lasts ≥6 months",
      "4) Causes significant distress",
      "5) Not due to relationship distress, medication, or medical condition"
    ],
    "differentials": [
      "Female Sexual Interest/Arousal Disorder",
      "Depressive Disorders"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n• varies\n• often lifelong if primary\n\n⏳ ONSET: • Normal variation - Many women require clitoral stimulation to reach orgasm; if she can orgasm with clitoral stimulation but not exclusively via penetration, it is NOT a disorder.\n\n• SSRI-induced - Highly common cause.\n\n🤝 COMORBIDITIES:\n• psychological: body image issues, guilt, trauma, performance anxiety, poor communication of sexual needs\n\n• biological: SSRIs, aging\n\n🧬 ETIOLOGY:\n• Directed Masturbation Therapy / Sensate Focus - the most efficacious treatment which educates the woman on her own anatomy and sexual responses, then transfers this knowledge to partnered sex.\n\n🗣️ PSYCHOTHERAPY:\n• No FDA-approved medications.\n\n• If SSRI-induced, manage medication (switch to Bupropion).\n\n• Sildenafil has shown minimal/inconsistent efficacy in women.",
    "specifiers": [
      "Lifelong/Acquired",
      "Generalized/Situational",
      "Never experienced an orgasm under any situation"
    ]
  },
  {
    "code": "DSM5-SEXU-4",
    "name": "Female Sexual Interest/Arousal Disorder",
    "category": "Neurocognitive-Others",
    "durationRequired": "≥6 months",
    "criteriaSummary": [
      "Key Feature: Absent/reduced interest in sexual activity or absent/reduced sexual arousal during sexual encounters.",
      "Must meet:",
      "1) Lack of, or significantly reduced, sexual interest/arousal manifested by ≥3 of:",
      "absent/reduced interest in sex",
      "absent/reduced sexual/erotic thoughts",
      "no/reduced initiation of sex and unreceptive to partner",
      "absent/reduced sexual excitement/pleasure",
      "absent/reduced arousal to internal/external cues",
      "absent/reduced genital/nongenital sensations",
      "2) Lasts ≥6 months",
      "3) Causes distress"
    ],
    "differentials": [
      "Depressive Disorders",
      "Genito"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n• varies (often acquired after menopause or relationship changes)\n\n⏳ ONSET: • Major Depressive Disorder - Loss of libido is a core symptom of MDD.\n\n• Relationship Distress - If the lack of interest is purely due to relationship conflict/domestic violence, do not diagnose.\n\n• Medication-induced - SSRIs, birth control.\n\n🤝 COMORBIDITIES:\n• hormonal changes (menopause/drop in testosterone/estrogen), fatigue, stress, depression, relationship conflict, prior trauma\n\n🧬 ETIOLOGY:\n• CBT / Couples Sex Therapy - addresses negative cognitive schemas regarding sex, improves relationship communication, and uses sensate focus to build non-demand intimacy.\n\n🗣️ PSYCHOTHERAPY:\n• Flibanserin - FDA-approved for premenopausal women; a 5-HT1A agonist/5-HT2A antagonist that acts centrally to increase sexual desire (must be taken daily). \n\n• Bremelanotide (melanocortin receptor agonist) used PRN.",
    "specifiers": [
      "Lifelong/Acquired",
      "Generalized/Situational",
      "Mild/Moderate/Severe"
    ]
  },
  {
    "code": "DSM5-SEXU-5",
    "name": "Genito-Pelvic Pain/Penetration Disorder",
    "category": "Neurocognitive-Others",
    "durationRequired": "≥6 months",
    "criteriaSummary": [
      "Key Feature: Persistent or recurrent difficulties with vaginal penetration, pelvic pain during intercourse, fear/anxiety about pain, or tensing of pelvic floor muscles.",
      "Must meet:",
      "1) Persistent difficulties with ≥1 of:",
      "vaginal penetration during intercourse",
      "marked vulvovaginal/pelvic pain during penetration",
      "marked fear/anxiety about pain in anticipation of, during, or resulting from penetration",
      "marked tensing/tightening of pelvic floor muscles during attempted penetration",
      "2) Lasts ≥6 months",
      "3) Causes significant distress"
    ],
    "differentials": [
      "Female Sexual Interest/Arousal Disorder",
      "Anxiety Disorders"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n• often lifelong (onset at first attempt at tampon use or intercourse) or acquired post-childbirth/menopause\n\n⏳ ONSET: • Medical Conditions - Endometriosis, pelvic inflammatory disease, vaginal atrophy (requires gynecological exam). If fully explained by a non-psychiatric medical issue, do not diagnose GPPPD.\n\n🤝 COMORBIDITIES:\n• previous sexual trauma, strict/repressive upbringing regarding sex, recurrent vaginal infections leading to a conditioned pain/spasm response, postpartum tissue damage\n\n🧬 ETIOLOGY:\n• Pelvic Floor Physical Therapy / CBT - physical therapy uses vaginal dilators (graduated sizes) and biofeedback to desensitize the area and teach voluntary relaxation of the pubococcygeus muscle while CBT addresses the fear-avoidance cycle.\n\n🗣️ PSYCHOTHERAPY:\n• Topical anesthetics (Lidocaine) or topical estrogen (if atrophic).\n\n• Botox injections into the pelvic floor muscles in refractory cases to prevent severe spasms (vaginismus).",
    "specifiers": [
      "Lifelong/Acquired",
      "Generalized/Situational",
      "Mild/Moderate/Severe"
    ]
  },
  {
    "code": "DSM5-SEXU-6",
    "name": "Male Hypoactive Sexual Desire Disorder",
    "category": "Neurocognitive-Others",
    "durationRequired": "≥6 months",
    "criteriaSummary": [
      "Key Feature: Persistently or recurrently deficient (or absent) sexual/erotic thoughts or fantasies and desire for sexual activity.",
      "Must meet:",
      "1) Deficient/absent sexual thoughts/fantasies and desire for sex (Clinician judges deficiency based on age/context)",
      "2) Lasts ≥6 months",
      "3) Causes significant distress",
      "4) Not better explained by nonsexual mental disorder, severe relationship distress, or medication/substance"
    ],
    "differentials": [
      "Erectile Disorder",
      "Major Depressive Disorder"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n• usually acquired in middle/late adulthood\n\n⏳ ONSET: • MDD - Loss of libido is common in depression.\n\n• Endocrine Disorders - Hypogonadism (low testosterone), hyperprolactinemia.\n\n• Substance-Induced - Opiate abuse, SSRIs.\n\n🤝 COMORBIDITIES:\n• low testosterone, chronic illness, chronic stress, severe relationship conflict, history of sexual trauma\n\n🧬 ETIOLOGY:\n• CBT / Couples Sex Therapy - explores psychological barriers to intimacy, reshapes expectations around sex and aging, and improves communication.\n\n🗣️ PSYCHOTHERAPY:\n• Testosterone Replacement Therapy (TRT) - only if laboratory tests confirm clinically low free testosterone levels. If levels are normal, TRT is not indicated.",
    "specifiers": [
      "Lifelong/Acquired",
      "Generalized/Situational",
      "Mild/Moderate/Severe"
    ]
  },
  {
    "code": "DSM5-SEXU-7",
    "name": "Premature (Early) Ejaculation",
    "category": "Neurocognitive-Others",
    "durationRequired": "≥6 months",
    "criteriaSummary": [
      "Key Feature: A persistent or recurrent pattern of ejaculation occurring during partnered sexual activity within approximately 1 minute following vaginal penetration and before the individual wishes it.",
      "Must meet:",
      "1) Ejaculation occurs within ~1 minute of vaginal penetration and before desired",
      "2) Occurs on 75-100% of occasions",
      "3) Lasts ≥6 months",
      "4) Causes significant distress",
      "5) Not due to nonsexual mental disorder, medical condition, or medication withdrawal"
    ],
    "differentials": [
      "Anxiety Disorders",
      "Erectile Disorder (patients may rush ejaculation to beat the loss of erection)"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n• often lifelong (manifests at first sexual encounters)\n\n⏳ ONSET: • Normal variation - Men who wish to last 30 minutes but last 5 minutes do NOT meet criteria. Must be approximately 1 minute or less.\n\n• Substance withdrawal - e.g., opiate withdrawal can cause rapid ejaculation.\n\n🤝 COMORBIDITIES:\n• high sympathetic nervous system arousal, performance anxiety, hypersensitivity of the glans, genetic predisposition (serotonin receptor variations)\n\n🧬 ETIOLOGY:\n• Behavioral Techniques (Stop-Start & Squeeze Technique) - the patient/partner stimulates the penis until the feeling of ejaculatory inevitability, then stops or forcefully squeezes the glans to subside the urge, training the brain to delay the reflex.\n\n🗣️ PSYCHOTHERAPY:\n• SSRIs (e.g., Paroxetine, Sertraline, Dapoxetine) - used off-label (or approved outside the US) daily or on-demand 3 hours before sex. They specifically utilize the 'side effect' of delayed ejaculation to treat the disorder.\n\n• Topical lidocaine creams also used.",
    "specifiers": [
      "Lifelong/Acquired",
      "Generalized/Situational",
      "Mild (30s-1min) / Moderate (15-30s) / Severe (<15s)"
    ]
  },
  {
    "code": "DSM5-SEXU-8",
    "name": "Voyeuristic Disorder",
    "category": "Neurocognitive-Others",
    "durationRequired": "≥6 months",
    "criteriaSummary": [
      "Key Feature: Arousal from observing an unsuspecting person who is naked, disrobing, or engaging in sexual activity.",
      "Must meet:",
      "1) Over ≥6 months, recurrent, intense sexual arousal from observing an unsuspecting person who is naked/disrobing/engaged in sex",
      "2) The individual has acted on these urges with a nonconsenting person, OR the urges/fantasies cause clinically significant distress/impairment",
      "3) Individual is ≥18 years old"
    ],
    "differentials": [
      "Other Paraphilic Disorders",
      "Substance Use Disorders",
      "Depressive Disorders"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n• usually begins in adolescence\n\n⏳ ONSET: • Normal sexual curiosity - Viewing consenting pornography or attending a strip club does not meet criteria, as the subjects are consenting/expecting to be seen. Voyeurism requires the target to be UNSUSPECTING.\n\n🤝 COMORBIDITIES:\n• behavioral conditioning (accidental early arousal paired with the act of peeping)\n\n• associated with hypersexuality, poor social skills, and intimacy deficits\n\n🧬 ETIOLOGY:\n• CBT (Relapse Prevention) - identifies triggers and high-risk situations for peeping; utilizes cognitive restructuring to challenge cognitive distortions (e.g., 'they actually want me to watch').\n\n• Aversion therapy or orgasmic reconditioning\n\n🗣️ PSYCHOTHERAPY:\n• SSRIs to reduce general sexual compulsivity and obsessive thoughts. \n\n• Antiandrogens (Medroxyprogesterone acetate or GnRH agonists) to chemically lower testosterone and reduce severe, dangerous sexual drive.",
    "specifiers": [
      "In a controlled environment",
      "In full remission"
    ]
  },
  {
    "code": "DSM5-SEXU-9",
    "name": "Exhibitionistic Disorder",
    "category": "Neurocognitive-Others",
    "durationRequired": "≥6 months",
    "criteriaSummary": [
      "Key Feature: Arousal from the exposure of one's genitals to an unsuspecting person.",
      "Must meet:",
      "1) Over ≥6 months, recurrent, intense sexual arousal from the exposure of one's genitals to an unsuspecting person",
      "2) The individual has acted on these urges with a nonconsenting person, OR the urges cause significant distress/impairment"
    ],
    "differentials": [
      "Voyeuristic Disorder",
      "Frotteuristic Disorder",
      "Substance Use Disorders"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n• typically adolescence or young adulthood\n\n⏳ ONSET: • Normal sexual behavior - Exposing oneself to a consenting partner or sending requested nudes does not qualify. The victim must be UNSUSPECTING.\n\n• Antisocial Personality Disorder - Exposure must be driven by sexual arousal, not just a desire to shock/violate rules without sexual intent.\n\n🤝 COMORBIDITIES:\n• similar to Voyeurism\n\n• the arousal is often linked to the shock, surprise, or fear elicited from the victim\n\n• high rates of childhood emotional/sexual abuse\n\n🧬 ETIOLOGY:\n• CBT / Relapse Prevention Model - empathy training (forcing the offender to understand the traumatic impact on the victim), identifying the antecedent chain of behaviors leading to exposure, and developing competing behaviors.\n\n🗣️ PSYCHOTHERAPY:\n• SSRIs (Fluoxetine, Sertraline) to reduce compulsive urges.\n\n• Antiandrogens (chemical castration agents) for severe, high-risk cases to obliterate the physiological sex drive.",
    "specifiers": [
      "Targeted toward prepubescent children",
      "Targeted toward adults",
      "Targeted toward both"
    ]
  },
  {
    "code": "DSM5-SEXU-10",
    "name": "Frotteuristic Disorder",
    "category": "Neurocognitive-Others",
    "durationRequired": "≥6 months",
    "criteriaSummary": [
      "Key Feature: Arousal from touching or rubbing against a nonconsenting person.",
      "Must meet:",
      "1) Over ≥6 months, recurrent, intense sexual arousal from touching or rubbing against a nonconsenting person",
      "2) The individual has acted on these urges with a nonconsenting person, OR the urges cause significant distress/impairment"
    ],
    "differentials": [
      "Other Paraphilic Disorders"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n• adolescence or early adulthood (often declines with advancing age)\n\n⏳ ONSET: • Accidental touching - Crowded subways can cause accidental contact; Frotteurism requires INTENTIONAL rubbing for sexual arousal.\n\n🤝 COMORBIDITIES:\n• behavioral conditioning, social skills deficits, preference for anonymous, non-intimate sexual contact due to fear of rejection\n\n🧬 ETIOLOGY:\n• CBT (Relapse Prevention) / Empathy Training - focuses on establishing appropriate boundaries, recognizing the harm caused to victims, and finding appropriate sexual outlets.\n\n🗣️ PSYCHOTHERAPY:\n• SSRIs to manage compulsivity. \n\n• Antiandrogens in extreme, high-risk, unmanageable cases.",
    "specifiers": [
      "In a controlled environment",
      "In full remission"
    ]
  },
  {
    "code": "DSM5-SEXU-11",
    "name": "Sexual Masochism Disorder",
    "category": "Neurocognitive-Others",
    "durationRequired": "≥6 months",
    "criteriaSummary": [
      "Key Feature: Arousal from the act of being humiliated, beaten, bound, or otherwise made to suffer.",
      "Must meet:",
      "1) Over ≥6 months, recurrent, intense sexual arousal from the act of being humiliated, beaten, bound, or otherwise made to suffer",
      "2) The fantasies, urges, or behaviors cause clinically significant distress or impairment in functioning (Note: Consensual BDSM that does NOT cause distress/impairment is NOT a disorder)"
    ],
    "differentials": [
      "Depressive Disorders",
      "Substance Use Disorders"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n• early adulthood\n\n⏳ ONSET: • BDSM (Non-pathological) - If the individual engages in consensual masochism, functions well, and experiences NO distress or impairment, they have a paraphilic INTEREST, not a DISORDER.\n\n• Self-Harm/Borderline PD - Mutilation in BPD is to relieve emotional pain; in Masochism, the pain strictly drives sexual arousal.\n\n🤝 COMORBIDITIES:\n• etiology unclear\n\n• psychoanalytic theories suggest turning aggressive drives inward; behavioral theories suggest classical conditioning linking pain and sexual release early in life\n\n🧬 ETIOLOGY:\n• CBT - only necessary if it causes distress or involves dangerous practices (like autoerotic asphyxiation). \n→ Focuses on risk reduction, cognitive restructuring, and orgasmic reconditioning.\n\n🗣️ PSYCHOTHERAPY:\n• Medication generally not indicated unless comorbid depression, severe anxiety, or dangerous compulsive behaviors (asphyxiophilia) are present, in which case SSRIs are used.",
    "specifiers": [
      "With asphyxiophilia (autoerotic asphyxiation)",
      "In a controlled environment",
      "In full remission"
    ]
  },
  {
    "code": "DSM5-SEXU-12",
    "name": "Sexual Sadism Disorder",
    "category": "Neurocognitive-Others",
    "durationRequired": "≥6 months",
    "criteriaSummary": [
      "Key Feature: Arousal from the physical or psychological suffering of another person.",
      "Must meet:",
      "1) Over ≥6 months, recurrent, intense sexual arousal from the physical or psychological suffering of another person",
      "2) The individual has acted on these urges with a nonconsenting person, OR the urges/fantasies cause clinically significant distress or impairment (Note: If strictly with a consenting partner and no distress, it is not a disorder)"
    ],
    "differentials": [
      "Antisocial PD",
      "Other Paraphilic Disorders"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n• early adulthood\n\n⏳ ONSET: • BDSM (Non-pathological) - Consensual sadism without distress/impairment is not a disorder.\n\n• Antisocial Personality Disorder - Aggression in APD is for instrumental gain, control, or anger; in Sexual Sadism, the aggression specifically triggers intense sexual arousal.\n\n🤝 COMORBIDITIES:\n• conditioning, lack of empathy, hostile view of relationships\n\n• strong overlap with psychopathic traits if acting on nonconsenting victims\n\n🧬 ETIOLOGY:\n• CBT / Relapse Prevention / Empathy Training - intensive therapy aimed at identifying the offense cycle, managing anger and deviant fantasies, and recognizing victim suffering.\n\n🗣️ PSYCHOTHERAPY:\n• Antiandrogens (Medroxyprogesterone acetate) to chemically reduce testosterone and sexual drive in severe/criminal cases.\n\n• SSRIs for obsessive thoughts.",
    "specifiers": [
      "In a controlled environment",
      "In full remission"
    ]
  },
  {
    "code": "DSM5-SEXU-13",
    "name": "Pedophilic Disorder",
    "category": "Neurocognitive-Others",
    "durationRequired": "≥6 months",
    "criteriaSummary": [
      "Key Feature: Arousal from sexual fantasies, urges, or behaviors involving prepubescent children (generally age 13 or younger).",
      "Must meet:",
      "1) Over ≥6 months, recurrent, intense sexual arousal from prepubescent children",
      "2) The individual has acted on these urges, OR the urges cause significant distress/impairment",
      "3) Individual is ≥16 years old and at least 5 years older than the child in question"
    ],
    "differentials": [
      "Substance Use Disorders",
      "Depressive Disorders",
      "Antisocial/Borderline PD"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n• adolescence or early adulthood\n\n⏳ ONSET: • Ephebophilia - Attraction to post-pubescent adolescents (not a distinct DSM disorder, though may fall under Other Specified). Pedophilia requires PREpubescent children.\n\n• OCD - Intrusive, ego-dystonic fears of being a pedophile (POCD) cause severe anxiety, not sexual arousal.\n\n🤝 COMORBIDITIES:\n• neurodevelopmental factors (lower IQ, higher rates of left-handedness, head trauma), early behavioral conditioning, structural brain anomalies in the amygdala/striatum\n\n🧬 ETIOLOGY:\n• CBT (Relapse Prevention Model) - identifying cognitive distortions ('the child enjoyed it'), restructuring them, avoiding high-risk situations (playgrounds, internet chat rooms), and teaching coping skills for deviant urges.\n\n🗣️ PSYCHOTHERAPY:\n• GnRH agonists (Leuprolide) or Antiandrogens (Medroxyprogesterone) to chemically castrate and suppress the physical sex drive.\n\n• SSRIs to reduce obsessive/compulsive sexual thoughts.",
    "specifiers": [
      "Exclusive type (only attracted to children)",
      "Non-exclusive type (attracted to adults and children)",
      "Attracted to males/females/both"
    ]
  },
  {
    "code": "DSM5-SEXU-14",
    "name": "Fetishistic Disorder",
    "category": "Neurocognitive-Others",
    "durationRequired": "≥6 months",
    "criteriaSummary": [
      "Key Feature: Arousal from the use of nonliving objects or a highly specific focus on nongenital body parts.",
      "Must meet:",
      "1) Over ≥6 months, recurrent, intense sexual arousal from nonliving objects (e.g., women's underwear, shoes) or nongenital body parts (e.g., feet)",
      "2) Causes significant distress or impairment",
      "3) The fetish objects are not limited to articles of clothing used in cross-dressing (Transvestic) or devices for tactile genital stimulation (vibrators)"
    ],
    "differentials": [
      "Other Paraphilic Disorders"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n• adolescence\n\n⏳ ONSET: • Transvestic Disorder - If the object is women's clothing and the arousal comes from WEARING it, it's Transvestic. If the arousal comes from HOLDING/LOOKING at the clothing without cross-dressing, it's Fetishistic.\n\n• Normal sexual behavior - Arousal by lingerie on a partner is normal; a fetish requires the object itself to be the primary/sole source of arousal causing distress.\n\n🤝 COMORBIDITIES:\n• classical conditioning: an inanimate object was paired with sexual arousal and orgasm during early sexual development\n\n🧬 ETIOLOGY:\n• Orgasmic Reconditioning / CBT - the patient masturbates to the fetish object, but is instructed to switch their fantasy to a normative sexual stimulus immediately prior to orgasm, rewiring the arousal template.\n\n🗣️ PSYCHOTHERAPY:\n• Rarely treated with medication unless the fetish is highly compulsive, disruptive, or illegal (e.g., stealing underwear), in which case SSRIs are used.",
    "specifiers": [
      "Body part(s)",
      "Nonliving object(s)",
      "Other"
    ]
  },
  {
    "code": "DSM5-SEXU-15",
    "name": "Transvestic Disorder",
    "category": "Neurocognitive-Others",
    "durationRequired": "≥6 months",
    "criteriaSummary": [
      "Key Feature: Arousal from cross-dressing.",
      "Must meet:",
      "1) Over ≥6 months, recurrent, intense sexual arousal from cross-dressing",
      "2) The fantasies, urges, or behaviors cause clinically significant distress or impairment in functioning"
    ],
    "differentials": [
      "Fetishistic Disorder",
      "Major Depressive Disorder"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n• adolescence\n\n⏳ ONSET: • Gender Dysphoria - In Gender Dysphoria, cross-dressing is to align with one's experienced gender identity, NOT for sexual arousal.\n\n• Fetishistic Disorder - Arousal by the object itself, not the act of wearing it.\n\n🤝 COMORBIDITIES:\n• behavioral conditioning\n\n• frequently begins in childhood with putting on female relatives' clothing accompanied by early sexual arousal\n\n🧬 ETIOLOGY:\n• CBT - generally focused on self-acceptance and managing any distress or relationship conflict caused by the behavior, rather than trying to 'cure' the cross-dressing, unless it is compulsive/impairing.\n\n🗣️ PSYCHOTHERAPY:\n• No specific pharmacotherapy.\n\n• SSRIs may be used if the cross-dressing takes on an obsessive-compulsive, distress-inducing quality.",
    "specifiers": [
      "With fetishism (arousal by fabrics/materials)",
      "With autogynephilia (arousal by thoughts of oneself as female)"
    ]
  },
  {
    "code": "DSM5-SEXU-16",
    "name": "Gender Dysphoria",
    "category": "Neurocognitive-Others",
    "durationRequired": "≥6 months",
    "criteriaSummary": [
      "Key Feature: Marked incongruence between one's experienced/expressed gender and assigned gender.",
      "Must meet:",
      "1) Marked incongruence between experienced/expressed gender and assigned gender",
      "2) Lasts ≥6 months",
      "3) Manifested by ≥2 (≥6 in children) of:",
      "strong desire to be rid of primary/secondary sex characteristics",
      "strong desire for characteristics of the other gender",
      "strong desire to be the other gender",
      "strong desire to be treated as the other gender",
      "strong conviction of having the typical feelings/reactions of the other gender",
      "4) Causes clinically significant distress/impairment"
    ],
    "differentials": [
      "Depressive Disorders",
      "Anxiety Disorders",
      "Suicidality",
      "Autism Spectrum Disorder (higher prevalence in ASD population)"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n• can manifest in early childhood, adolescence, or adulthood\n\n⏳ ONSET: • Transvestic Disorder - Cross-dressing in Transvestic Disorder generates sexual arousal. In Gender Dysphoria, it generates gender comfort/congruence.\n\n• Body Dysmorphic Disorder - BDD involves the belief that a body part is deformed/ugly; Gender Dysphoria involves the belief that the body part represents the wrong gender.\n\n• Nonconformity to gender roles - Mere tomboyishness or effeminacy without the distress/desire to BE the other gender.\n\n🤝 COMORBIDITIES:\n• biological factors (prenatal androgen exposure variations)\n\n• not caused by parenting styles or early childhood trauma\n\n🧬 ETIOLOGY:\n• Supportive Psychotherapy / Affirmative Therapy - therapy DOES NOT aim to change the gender identity (conversion therapy is harmful/unethical), rather, it focuses on exploring identity, coping with minority stress, family integration, and preparing for social/medical transition.\n\n🗣️ PSYCHOTHERAPY:\n• Hormone Replacement Therapy (HRT - Testosterone or Estrogen/Antiandrogens) and Puberty Blockers (GnRH analogues) for adolescents.\n\n• Gender-affirming surgeries (top/bottom surgery) to align physical characteristics with gender identity, dramatically reducing distress.",
    "specifiers": [
      "With a disorder of sex development",
      "Posttransition"
    ]
  },
  {
    "code": "DSM5-SUBS-1",
    "name": "Substance Use Disorders (General Criteria applied to specific substances)",
    "category": "Neurocognitive-Others",
    "durationRequired": "12-month period",
    "criteriaSummary": [
      "Key Feature: A cluster of cognitive, behavioral, and physiological symptoms indicating that the individual continues using the substance despite significant substance-related problems.",
      "Must meet ≥2 of 11 criteria within a 12-month period:",
      "1) Used in larger amounts/longer than intended",
      "2) Unsuccessful efforts to cut down",
      "3) Much time spent obtaining/using/recovering",
      "4) Craving",
      "5) Failure to fulfill major obligations",
      "6) Continued use despite social/interpersonal problems",
      "7) Important activities given up",
      "8) Use in physically hazardous situations (driving)",
      "9) Continued use despite physical/psychological problems caused by it",
      "10) Tolerance",
      "11) Withdrawal"
    ],
    "differentials": [
      "Other Substance Use",
      "MDD",
      "Antisocial PD",
      "Anxiety",
      "PTSD",
      "Schizophrenia"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n• any age (usually starts adolescence/early adulthood)\n\n⏳ ONSET: • Non-pathological use - Using a substance socially or as prescribed medically without meeting ≥2 criteria (no loss of control or impairment).\n\n• Substance-Induced Mental Disorders - Differentiating the addiction itself from the psychiatric symptoms it causes.\n\n🤝 COMORBIDITIES:\n• biological: dopaminergic reward system hijacking (Ventral Tegmental Area to Nucleus Accumbens)\n\n• genetic: accounts for 40-60% of vulnerability\n\n• environmental: trauma, peer associations, poverty\n\n🧬 ETIOLOGY:\n• Motivational Interviewing (MI) / CBT for Relapse Prevention - MI resolves ambivalence about quitting. CBT identifies triggers (people, places, things), teaches coping strategies for cravings, and manages high-risk situations.\n\n• Contingency Management (rewarding clean drug screens).\n\n🗣️ PSYCHOTHERAPY:\n• Medication-Assisted Treatment (MAT) - specific to the substance.\n→ Alcohol: Naltrexone (blocks opioid receptors to reduce reward), Acamprosate.\n→ Opioids: Buprenorphine (partial agonist), Methadone (full agonist).\n→ Tobacco: Varenicline (partial nicotinic agonist), Bupropion.",
    "specifiers": [
      "Mild (2-3 symptoms)",
      "Moderate (4-5 symptoms)",
      "Severe (>= 6 symptoms)",
      "In early remission",
      "In sustained remission",
      "On maintenance therapy"
    ]
  },
  {
    "code": "DSM5-SUBS-2",
    "name": "Substance Intoxication & Substance Withdrawal",
    "category": "Neurocognitive-Others",
    "durationRequired": "Acute (Intoxication); Days-Weeks (Withdrawal)",
    "criteriaSummary": [
      "Key Feature: The reversible substance-specific syndromes due to recent ingestion of, or cessation of, a substance.",
      "• Intoxication: Reversible, substance-specific syndrome due to recent ingestion causing maladaptive behavioral/psychological changes.",
      "• Withdrawal: Substance-specific problematic behavioral change, with physiological and cognitive concomitants, due to the cessation of, or reduction in, heavy and prolonged substance use."
    ],
    "differentials": [
      "Substance Use Disorder"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n• upon ingestion or cessation\n\n⏳ ONSET: • Medical Conditions - Hypoglycemia or head trauma can mimic intoxication.\n\n🤝 COMORBIDITIES:\n• direct pharmacodynamic action on brain receptors and subsequent neuroadaptation (downregulation/upregulation of receptors) leading to physical dependence\n\n🧬 ETIOLOGY:\n• Supportive environment, monitoring, and counseling to enter long-term treatment post-detoxification.\n\n🗣️ PSYCHOTHERAPY:\n• Detoxification protocols. \n→ Alcohol/Sedative withdrawal: Benzodiazepines taper (life-saving to prevent seizures/DTs).\n→ Opioid withdrawal: Clonidine, Buprenorphine taper, symptomatic relief (anti-nausea).\n→ Intoxication: Naloxone strictly for Opioid overdose.",
    "specifiers": [
      "None."
    ]
  },
  {
    "code": "DSM5-SUBS-3",
    "name": "Specific Substance Classes (Key Features per User List)",
    "category": "Neurocognitive-Others",
    "durationRequired": "Varies",
    "criteriaSummary": [
      "Key Feature: Applying the above frameworks to specific drug classes.",
      "• Alcohol: CNS depressant (GABA agonist). Intoxication: slurred speech, ataxia, stupor. Withdrawal: autonomic hyperactivity, tremors, seizures, delirium tremens.",
      "• Cannabis: THC. Intoxication: increased appetite, dry mouth, paranoia, slowed time. Withdrawal: irritability, insomnia, decreased appetite.",
      "• Opioids: Heroin, Fentanyl. Intoxication: pupillary constriction, respiratory depression, euphoria. Withdrawal: dysphoria, muscle aches, pupillary dilation, sweating, diarrhea, fever.",
      "• Stimulants: Cocaine, Meth. Intoxication: tachycardia, pupillary dilation, hypervigilance, grandiosity, paranoia. Withdrawal: fatigue, vivid nightmares, hypersomnia, massive increased appetite (crashing).",
      "• Sedative/Hypnotic: Benzos. Intoxication/Withdrawal identical to Alcohol.",
      "• Hallucinogens/Inhalants/Caffeine/Tobacco: Apply respective physiological markers."
    ],
    "differentials": [
      "Polysubstance use is the norm"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n• varies\n\n⏳ ONSET: • Rule out overlapping intoxication states via urine toxicology. Distinguish Alcohol/Sedative withdrawal (life-threatening seizures) from Opioid withdrawal (miserable but rarely life-threatening).\n\n🤝 COMORBIDITIES:\n• specific receptor affinities (e.g., mu-opioid receptors, CB1 cannabinoid receptors)\n\n🧬 ETIOLOGY:\n• Substance-specific relapse prevention and support groups (AA/NA).\n\n🗣️ PSYCHOTHERAPY:\n• MAT applied where available (e.g., \n\n• Methadone/Buprenorphine for Opioids, Naltrexone for Alcohol).\n\n• No FDA-approved MAT for Stimulant or Cannabis Use Disorders.",
    "specifiers": [
      "Severity",
      "Remission"
    ]
  },
  {
    "code": "DSM5-SUBS-4",
    "name": "Gambling Disorder",
    "category": "Neurocognitive-Others",
    "durationRequired": "12-month period",
    "criteriaSummary": [
      "Key Feature: Persistent and recurrent problematic gambling behavior leading to clinically significant impairment or distress.",
      "Must meet ≥4 in a 12-month period:",
      "1) Needs to gamble with increasing amounts of money to achieve desired excitement (Tolerance)",
      "2) Restless/irritable when attempting to cut down (Withdrawal)",
      "3) Repeated unsuccessful efforts to stop",
      "4) Preoccupied with gambling",
      "5) Gambles when feeling distressed",
      "6) After losing money, returns another day to get even ('chasing' losses)",
      "7) Lies to conceal extent of gambling",
      "8) Jeopardized/lost relationship or job due to gambling",
      "9) Relies on others to provide money to relieve desperate financial situations"
    ],
    "differentials": [
      "Substance Use Disorders",
      "Depressive Disorders",
      "Antisocial PD"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n• adolescence or young adulthood\n\n⏳ ONSET: • Non-Disordered Gambling - Three types to distinguish:\n→ Professional gambling - risks are limited and disciplined, not out of control\n→ Social gambling - time-limited, with friends, acceptable losses\n→ Problematic but subthreshold - some loss of control or chasing behavior, but full criteria not met — not diagnosed as gambling disorder\n\n• Manic Episode - Excessive gambling during a manic episode is not separately diagnosed as gambling disorder unless the gambling behavior also occurs outside of manic episodes. Conversely, a gambling disorder individual may appear manic while gambling, but these manic-like features dissipate away from gambling — distinguishing it from true mania.\n\n• Personality Disorders - Gambling problems are common in antisocial PD and other personality disorders, but unlike most other differentials, if criteria are met for both, both diagnoses are given.\n\n• Medication-Induced / Medical Conditions - Dopaminergic medications (e.g., levodopa for Parkinson's) and partial dopamine agonists (e.g., aripiprazole) can induce gambling urges. If gambling behavior stops when the medication is reduced or discontinued, gambling disorder is not diagnosed — it's medication-induced.\n\n🤝 COMORBIDITIES:\n• shares the exact same neurobiology as substance addictions (dopamine release in the reward pathway, specifically the nucleus accumbens, in response to unpredictable rewards/near-misses)\n\n• impaired prefrontal impulse control\n\n🧬 ETIOLOGY:\n• CBT / Gamblers Anonymous (GA) - identifying cognitive distortions (e.g., the 'gambler's fallacy' - believing a win is due because of a streak of losses), stimulus control (banning self from casinos, handing over finances to a spouse).\n\n🗣️ PSYCHOTHERAPY:\n• No FDA-approved medications.\n\n• Opioid Antagonists (Naltrexone) have shown efficacy off-label by blunting the dopaminergic 'rush' and craving associated with gambling.",
    "specifiers": [
      "Episodic/Persistent",
      "Early/Sustained remission",
      "Mild/Moderate/Severe"
    ]
  },
  {
    "code": "DSM5-DISR-1",
    "name": "Oppositional Defiant Disorder (ODD)",
    "category": "Neurocognitive-Others",
    "durationRequired": "≥6 months",
    "criteriaSummary": [
      "Key Feature: A pattern of angry/irritable mood, argumentative/defiant behavior, or vindictiveness.",
      "Must meet:",
      "1) Pattern of angry/irritable mood, argumentative/defiant behavior, or vindictiveness lasting ≥6 months",
      "2) ≥4 symptoms from the categories:",
      "often loses temper",
      "easily annoyed",
      "angry/resentful",
      "argues with authority figures",
      "actively defies rules",
      "deliberately annoys others",
      "blames others for mistakes",
      "has been spiteful/vindictive ≥twice in 6 months",
      "3) Behaviors occur with at least one individual who is NOT a sibling"
    ],
    "differentials": [
      "Conduct Disorder",
      "ADHD",
      "Depressive / Bipolar Disorders",
      "Social Anxiety Disorder",
      "DMDD",
      "Intermittent Explosive Disorder",
      "Intellectual Disability",
      "Language Disorder"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\nREAL BADS\n\nResentful\nEasily annoyed\nArgues with adults\nLoses temper\nBlames others\nAnnoys people deliberately\nDefies rules or requests\nSpiteful\n\n⏳ ONSET: • usually appears during preschool years\n• rarely later than early adolescence\n\n🤝 COMORBIDITIES:\n• ADHD (highly comorbid)\n• Conduct Disorder\n• Anxiety Disorders\n• Depressive Disorders\n\n🧬 ETIOLOGY:\n• genetic/neurobiological vulnerabilities to emotional dysregulation\n\n• environmental: harsh, inconsistent, or neglectful parenting practices (coercive cycle of parent-child interaction)\n\n🗣️ PSYCHOTHERAPY:\n• Parent Management Training (PMT) - gold standard that teaches parents to use consistent, calm discipline (time-outs, loss of privileges) and to actively reinforce positive behavior, breaking the coercive cycle of arguing.\n\n💊 PHARMACOTHERAPY:\n• No FDA-approved medications for ODD.\n\n• Treat comorbid ADHD aggressively with Stimulants, which often dramatically improves oppositional behavior.\n\n• Atypical antipsychotics (Risperidone) used only for severe, refractory aggression.",
    "specifiers": [
      "Mild (1 setting)",
      "Moderate (2 settings)",
      "Severe (≥3 settings)"
    ]
  },
  {
    "code": "DSM5-DISR-2",
    "name": "Intermittent Explosive Disorder (IED)",
    "category": "Neurocognitive-Others",
    "durationRequired": "varies (3 months for non-destructive, 12 months for destructive)",
    "criteriaSummary": [
      "Key Feature: Recurrent behavioral outbursts representing a failure to control aggressive impulses.",
      "Must meet:",
      "1) Recurrent behavioral outbursts manifested by EITHER:",
      "A) Verbal/physical aggression occurring 2x/week for 3 months (does not result in damage/injury), OR",
      "B) 3 outbursts involving damage/destruction of property or physical injury within a 12-month period",
      "2) Aggression is grossly out of proportion to the provocation",
      "3) Outbursts are not premeditated and have no tangible objective (e.g., money)",
      "4) Chronological age is ≥6 years"
    ],
    "differentials": [
      "DMDD",
      "Antisocial PD / Borderline PD",
      "Delirium / Major Neurocognitive Disorder / Personality Change Due to Medical Condition",
      "Substance Intoxication / Withdrawal",
      "ADHD",
      "Conduct Disorder",
      "ODD",
      "ASD"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • late childhood or adolescence\n\n🤝 COMORBIDITIES:\n• Depressive Disorders\n• Anxiety Disorders\n• Substance Use Disorders\n\n🧬 ETIOLOGY:\n• serotonergic abnormalities (low CSF 5-HIAA) leading to impaired top-down prefrontal inhibition of amygdala-driven aggressive impulses\n\n• history of physical/emotional trauma\n\n🗣️ PSYCHOTHERAPY:\n• Cognitive Behavioral Therapy - focuses on anger management, identifying physiological triggers of anger (heart rate, tension), cognitive restructuring of hostile attribution biases, and relaxation training.\n\n💊 PHARMACOTHERAPY:\n• SSRIs (Fluoxetine) are first-line to enhance serotonergic inhibition of the limbic system.\n\n• Mood stabilizers (Valproate, Carbamazepine) are also effective in reducing impulsive aggression.",
    "specifiers": [
      "None."
    ]
  },
  {
    "code": "DSM5-DISR-3",
    "name": "Conduct Disorder (CD)",
    "category": "Neurocognitive-Others",
    "durationRequired": "≥12 months",
    "criteriaSummary": [
      "Key Feature: A repetitive and persistent pattern of behavior in which the basic rights of others or major age-appropriate societal norms or rules are violated.",
      "Must meet:",
      "1) ≥3 of 15 criteria in the past 12 months, with ≥1 in the past 6 months. Categories include:",
      "A) Aggression to people and animals (bullying, fights, weapon use, cruelty, forced sex)",
      "B) Destruction of property (fire setting, vandalism)",
      "C) Deceitfulness or theft (breaking and entering, conning, shoplifting)",
      "D) Serious violations of rules (curfew violations before age 13, running away, truancy)"
    ],
    "differentials": [
      "ODD",
      "ADHD",
      "Depressive / Bipolar Disorders / DMDD",
      "IED",
      "Adjustment Disorder"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\nTRAP can be used to remember the four categories of conduct disorder:\nTrespassing and theft\nRule-breaking\nAggression\nProperty destruction\n\nBAD FOR A BUSINESS can be used to remember the 15 criteria of conduct disorder:\nBullying\nAnimal cruelty\nDestroying other's property\nFighting\nOut late at night\nRunning away from home\nActively forcing sex\nBeing cruel to people\nUsing a weapon\nSetting fires\nInto someone's house, building, or car\nNot going to school\nEveryday lying or conning others\nStealing while confronting a victim\nStealing without confronting a victim\n\n⏳ ONSET: • childhood or adolescence\n\n🤝 COMORBIDITIES:\n• ADHD\n• ODD\n• Substance Use Disorders\n• Learning Disorders\n\n🧬 ETIOLOGY:\n• genetic: monoamine oxidase A (MAOA) gene variants + child abuse\n\n• neurobiological: reduced resting heart rate, reduced amygdala reactivity (in callous-unemotional type)\n\n• environmental: poverty, abusive parenting, deviant peer groups\n\n🗣️ PSYCHOTHERAPY:\n• Multisystemic Therapy (MST) - intensive, community-based intervention targeting the multiple systems in the youth's life (family, school, peer group).\n\n• Parent Management Training (PMT) for younger children.\n\n💊 PHARMACOTHERAPY:\n• No specific FDA-approved medication for CD.\n\n• Atypical antipsychotics (Risperidone, Aripiprazole) are moderately effective for severe, unmanageable aggression.\n\n• Stimulants to treat highly comorbid ADHD.",
    "specifiers": [
      "Childhood-onset (<10 yrs)",
      "Adolescent-onset (≥10 yrs)",
      "Unspecified onset",
      "With limited prosocial emotions (Callous-unemotional traits)"
    ]
  },
  {
    "code": "DSM5-DISR-4",
    "name": "Pyromania",
    "category": "Neurocognitive-Others",
    "durationRequired": "multiple occasions",
    "criteriaSummary": [
      "Key Feature: Deliberate and purposeful fire setting on more than one occasion.",
      "Must meet:",
      "1) Deliberate/purposeful fire setting ≥2 times",
      "2) Tension or affective arousal before the act",
      "3) Fascination with, interest in, curiosity about, or attraction to fire and its situational contexts",
      "4) Pleasure, gratification, or relief when setting fires or witnessing/participating in their aftermath",
      "5) Fire setting is NOT done for monetary gain, to conceal criminal activity, express anger, or due to psychosis"
    ],
    "differentials": [
      "Conduct Disorder/Antisocial PD",
      "Malingering/Arson for profit.",
      "Schizophrenia (responding to a delusion)."
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • typically adolescence or early adulthood\n\n🤝 COMORBIDITIES:\n• Substance Use Disorders\n• Gambling Disorder\n• Other Impulse-Control Disorders\n\n🧬 ETIOLOGY:\n• poorly understood\n\n• associated with poor impulse control, social isolation, and learning deficits\n\n🗣️ PSYCHOTHERAPY:\n• CBT - focuses on identifying the triggers (e.g., stress, boredom) that lead to the tension, developing alternative coping mechanisms to relieve tension, and understanding the devastating consequences of fire setting.\n\n💊 PHARMACOTHERAPY:\n• Data is extremely limited. \n\n• SSRIs (to reduce compulsive urges) or Mood Stabilizers (to reduce impulsivity) are sometimes used with anecdotal success.",
    "specifiers": [
      "None."
    ]
  },
  {
    "code": "DSM5-DISR-5",
    "name": "Kleptomania",
    "category": "Neurocognitive-Others",
    "durationRequired": "recurrent",
    "criteriaSummary": [
      "Key Feature: Recurrent failure to resist impulses to steal objects that are not needed for personal use or for their monetary value.",
      "Must meet:",
      "1) Recurrent failure to resist impulses to steal unneeded/valueless items",
      "2) Increasing sense of tension immediately before committing the theft",
      "3) Pleasure, gratification, or relief at the time of committing the theft",
      "4) Stealing is NOT committed to express anger/vengeance and is not in response to a delusion/hallucination",
      "5) Not better explained by Conduct Disorder, Manic Episode, or ASPD"
    ],
    "differentials": [
      "Ordinary Theft",
      "Malingering",
      "Antisocial PD / Conduct Disorder",
      "Manic Episodes / Psychotic Episodes / Major Neurocognitive Disorder"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • usually adolescence or early adulthood\n\n🤝 COMORBIDITIES:\n• Major Depressive Disorder\n• Anxiety Disorders\n• Eating Disorders (specifically Bulimia)\n• Substance Use\n\n🧬 ETIOLOGY:\n• dysfunction in the serotonin system (impaired impulse control) and dopamine reward pathways\n\n• strong phenomenological link to OCD and Substance Addiction\n\n🗣️ PSYCHOTHERAPY:\n• CBT / Covert Sensitization - the patient is taught to imagine the negative consequences of stealing (e.g., being arrested, humiliated) whenever the urge arises, pairing the urge with an aversive cognitive state.\n\n💊 PHARMACOTHERAPY:\n• Naltrexone (Opioid Antagonist) - often effective; blocks the dopamine-mediated 'rush' or pleasure derived from the act of stealing.\n\n• SSRIs may be used if comorbid depression/OCD traits are prominent.",
    "specifiers": [
      "None."
    ]
  },
  {
    "code": "DSM5-PERS-1",
    "name": "General Personality Disorder",
    "category": "Personality-Clusters",
    "durationRequired": "enduring (stable over time)",
    "criteriaSummary": [
      "Key Feature: An enduring pattern of inner experience and behavior that deviates markedly from the expectations of the individual's culture.",
      "Must meet:",
      "1) Pattern manifests in ≥2 of:",
      "cognition",
      "affectivity",
      "interpersonal functioning",
      "impulse control",
      "2) Pattern is inflexible and pervasive across situations",
      "3) Causes significant distress/impairment",
      "4) Stable and long duration"
    ],
    "differentials": [
      "Other mental disorders (e.g., MDD, Schizophrenia).",
      "Personality change due to another medical condition (e.g., severe head trauma).",
      "Substance Use Disorders."
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • adolescence or early adulthood\n\n🤝 COMORBIDITIES:\n• Depressive Disorders\n• Anxiety Disorders\n• Substance Use\n\n🧬 ETIOLOGY:\n• complex interaction of genetic temperamental traits and adverse childhood experiences (invalidating or abusive environments)\n\n🗣️ PSYCHOTHERAPY:\n• Psychotherapy is the primary treatment for all personality disorders as it focuses on insight, behavioral adaptation, and improving interpersonal relationships.\n\n💊 PHARMACOTHERAPY:\n• No FDA-approved medications for personality disorders per se; medications are strictly used symptomatically (e.g., SSRIs for affective lability, antipsychotics for cognitive-perceptual distortions).",
    "specifiers": [
      "None."
    ]
  },
  {
    "code": "DSM5-PERS-2",
    "name": "Paranoid Personality Disorder",
    "category": "Personality-Clusters",
    "durationRequired": "enduring",
    "criteriaSummary": [
      "Key Feature: A pervasive distrust and suspiciousness of others such that their motives are interpreted as malevolent.",
      "Must meet ≥4:",
      "1) Suspects others are exploiting/deceiving them",
      "2) Preoccupied with unjustified doubts about loyalty of friends",
      "3) Reluctant to confide in others",
      "4) Reads hidden demeaning meanings into benign remarks",
      "5) Persistently bears grudges",
      "6) Perceives attacks on character and is quick to counterattack",
      "7) Recurrent suspicions regarding fidelity of spouse"
    ],
    "differentials": [
      "Personality Change Due to Another Medical Condition",
      "Other Mental Disorders with Psychotic Symptoms",
      "Substance Use Disorders",
      "Schizotypal PD",
      "Schizoid PD",
      "Borderline / Histrionic PD",
      "Antisocial PD",
      "Narcissistic PD"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • adolescence or early adulthood\n\n🤝 COMORBIDITIES:\n• Schizotypal PD\n• Schizoid PD\n• Avoidant PD\n• Borderline PD\n\n🧬 ETIOLOGY:\n• genetic link to schizophrenia spectrum disorders\n\n• psychosocial histories often involve early parental antagonism or harassment\n\n🗣️ PSYCHOTHERAPY:\n• Supportive Therapy / CBT - extremely challenging as the therapist is often suspected of malevolence, it focuses on building trust and slowly challenging cognitive distortions regarding others' motives.\n\n💊 PHARMACOTHERAPY:\n• Antipsychotics (low-dose, e.g., Quetiapine) may occasionally be used off-label for severe agitation or transient psychotic-like ideas.",
    "specifiers": [
      "None."
    ]
  },
  {
    "code": "DSM5-PERS-3",
    "name": "Schizoid Personality Disorder",
    "category": "Personality-Clusters",
    "durationRequired": "enduring",
    "criteriaSummary": [
      "Key Feature: A pervasive pattern of detachment from social relationships and a restricted range of expression of emotions in interpersonal settings.",
      "Must meet ≥4:",
      "1) Neither desires nor enjoys close relationships",
      "2) Almost always chooses solitary activities",
      "3) Little/no interest in sexual experiences with another person",
      "4) Takes pleasure in few, if any, activities",
      "5) Lacks close friends other than first-degree relatives",
      "6) Appears indifferent to praise or criticism",
      "7) Shows emotional coldness, detachment, or flattened affect"
    ],
    "differentials": [
      "Psychotic disorders (schizophrenia, delusional disorder, bipolar/depression with psychosis)",
      "Substance use disorders",
      "Autism spectrum disorder",
      "Obsessive",
      "Avoidant personality disorder",
      "Paranoid personality disorder",
      "Schizotypal personality disorder",
      "Personality change due to a medical condition"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\nschizoiD personality is Distant\n\n⏳ ONSET: • adolescence or early adulthood\n\n🤝 COMORBIDITIES:\n• Schizotypal, Paranoid, Avoidant PDs\n\n🧬 ETIOLOGY:\n• genetic link to schizophrenia spectrum\n\n• hypothesized to relate to a profoundly restricted capacity to experience pleasure or emotional connection\n\n🗣️ PSYCHOTHERAPY:\n• Supportive Psychotherapy - often not sought by the patient unless forced or dealing with a crisis; therapy focuses on simple goal-oriented coping and expanding basic social awareness without forcing unwanted intimacy.\n\n💊 PHARMACOTHERAPY:\n• Medication generally ineffective for core schizoid traits.\n\n• Bupropion (a dopamine/norepinephrine reuptake inhibitor) is sometimes tried for anhedonia.",
    "specifiers": [
      "None."
    ]
  },
  {
    "code": "DSM5-PERS-4",
    "name": "Schizotypal Personality Disorder",
    "category": "Personality-Clusters",
    "durationRequired": "enduring",
    "criteriaSummary": [
      "Key Feature: A pervasive pattern of social and interpersonal deficits marked by acute discomfort with close relationships, as well as by cognitive or perceptual distortions and eccentricities of behavior.",
      "Must meet ≥5:",
      "1) Ideas of reference",
      "2) Odd beliefs/magical thinking influencing behavior",
      "3) Unusual perceptual experiences (bodily illusions)",
      "4) Odd thinking and speech",
      "5) Suspiciousness/paranoid ideation",
      "6) Inappropriate/constricted affect",
      "7) Odd/eccentric behavior or appearance",
      "8) Lack of close friends",
      "9) Excessive social anxiety that does not diminish with familiarity (paranoid fears)"
    ],
    "differentials": [
      "Adolescent stress",
      "Psychotic disorders (schizophrenia, bipolar/depression with psychosis)",
      "Delusional disorder",
      "Neurodevelopmental disorders",
      "Autism spectrum disorder",
      "Communication disorders",
      "Medical condition / Substance use",
      "Paranoid & Schizoid PDs"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\nIn schizoTypal, there is magical Thinking\n\n⏳ ONSET: • adolescence or early adulthood\n\n🤝 COMORBIDITIES:\n• MDD (over 50%)\n• Other Cluster A PDs\n\n🧬 ETIOLOGY:\n• strong genetic and phenotypic overlap with Schizophrenia\n\n• considered part of the schizophrenia spectrum (often sharing similar brain morphology changes)\n\n🗣️ PSYCHOTHERAPY:\n• CBT / Supportive Therapy - focuses on reality testing, social skills training, and managing the severe social anxiety and helps patient recognize when their thoughts are 'distorted'.\n\n💊 PHARMACOTHERAPY:\n• Atypical Antipsychotics (e.g., Risperidone, Olanzapine) in low doses are highly effective for reducing the cognitive-perceptual symptoms (magical thinking, ideas of reference).",
    "specifiers": [
      "None."
    ]
  },
  {
    "code": "DSM5-PERS-5",
    "name": "Antisocial Personality Disorder (ASPD)",
    "category": "Personality-Clusters",
    "durationRequired": "since age 15; diagnosis requires age ≥18",
    "criteriaSummary": [
      "Key Feature: A pervasive pattern of disregard for and violation of the rights of others, occurring since age 15 years. (Note: Placed here per user list, also belongs in Personality Disorders).",
      "Must meet:",
      "1) Pervasive pattern of disregarding rights of others since age 15, indicated by ≥3 of:",
      "failure to conform to lawful behaviors (arrests)",
      "deceitfulness (conning, aliases)",
      "impulsivity, irritability/aggressiveness (fights)",
      "reckless disregard for safety",
      "consistent irresponsibility (work/financial)",
      "lack of remorse (indifferent to hurting others)",
      "2) Individual is ≥18 years old",
      "3) Evidence of Conduct Disorder with onset before age 15"
    ],
    "differentials": [
      "Substance Use Disorders",
      "Schizophrenia / Bipolar Disorders",
      "Histrionic Personality Disorder",
      "Paranoid Personality Disorder",
      "Borderline Personality Disorder",
      "Narcissistic Personality Disorder",
      "Criminal Behavior Not Associated with a Personality Disorder"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\nCORRUPT\n\nCannot conform to the law\nObligations ignored\nReckless disregard for safety\nRemorseless\nUnderhanded (deceitful)\nPlanning insufficient (impulsive)\nTemper (irritable, aggressive)\n\n⏳ ONSET: • evident by age 15 (as Conduct Disorder)\n\n🤝 COMORBIDITIES:\n• Substance Use Disorders (extremely high)\n• Borderline PD\n• Major Depressive Disorder\n\n🧬 ETIOLOGY:\n• strong genetic component\n\n• severe childhood abuse/neglect\n\n• underarousal hypothesis (abnormally low cortical arousal leads to thrill-seeking behavior to reach baseline)\n\n🗣️ PSYCHOTHERAPY:\n• Psychotherapy is notoriously difficult and often ineffective, as patients lack motivation to change and lack empathy. \n\n• CBT focused on risk-reduction, impulse control, and utilizing the patient's self-interest (e.g., avoiding jail) can have modest effects.\n\n💊 PHARMACOTHERAPY:\n• No FDA-approved medications. \n\n• Pharmacotherapy targets aggressive outbursts or comorbid conditions (e.g., Mood Stabilizers for impulsivity, SSRIs for anger). \n\n• Benzodiazepines are CONTRAINDICATED due to disinhibition and abuse potential.",
    "specifiers": [
      "None."
    ]
  },
  {
    "code": "DSM5-PERS-6",
    "name": "Borderline Personality Disorder (BPD)",
    "category": "Personality-Clusters",
    "durationRequired": "enduring",
    "criteriaSummary": [
      "Key Feature: A pervasive pattern of instability of interpersonal relationships, self-image, and affects, and marked impulsivity.",
      "Must meet ≥5:",
      "1) Frantic efforts to avoid real or imagined abandonment",
      "2) Unstable/intense interpersonal relationships (splitting)",
      "3) Identity disturbance",
      "4) Impulsivity in ≥2 self-damaging areas (spending, sex, substance abuse, binge eating)",
      "5) Recurrent suicidal behavior or non-suicidal self-injury",
      "6) Affective instability (rapid mood shifts)",
      "7) Chronic feelings of emptiness",
      "8) Inappropriate, intense anger",
      "9) Transient, stress-related paranoia or severe dissociation"
    ],
    "differentials": [
      "Identity problems",
      "Depressive & bipolar disorders",
      "Histrionic PD",
      "Schizotypal PD",
      "Antisocial PD",
      "Paranoid & Narcissistic PDs",
      "Dependent PD",
      "Medical condition / Substance use"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\nIMPULSIVE\n\nImpulsive\nMoodiness\nParanoia or dissociation under stress\nUnstable self-image\nLabile intense relationships\nSuicidal gestures\nInappropriate anger\nVulnerability to abandonment\nEmptiness\n\n⏳ ONSET: • early adulthood\n\n🤝 COMORBIDITIES:\n• MDD\n• Substance Use Disorders\n• Eating Disorders (Bulimia)\n• PTSD\n\n🧬 ETIOLOGY:\n• biosocial theory: a biologically vulnerable (highly emotionally reactive) child raised in an invalidating environment\n\n• high rates of childhood sexual/physical abuse\n\n🗣️ PSYCHOTHERAPY:\n• Dialectical Behavior Therapy (DBT) - the gold standard as it combines CBT with mindfulness and teaches emotion regulation, distress tolerance, interpersonal effectiveness, and walking the middle path (reducing black-and-white thinking).\n\n• Transference Focused Therapy (TFP)\n• Mentalization Based Therapy (MBT)\n• Schema Focused Therapy (SFT)\n• Good Psychiatric Management\n\n💊 PHARMACOTHERAPY:\n• No FDA-approved meds for BPD. \n\n• Pharmacotherapy targets specific symptoms: SSRIs for anger/mood lability, low-dose Atypical Antipsychotics (Quetiapine, Aripiprazole) for severe dissociation/paranoia, Mood Stabilizers (Lamotrigine) for impulsivity.\n\n• Antipsychotics Should Not Be Used Long-Term!",
    "specifiers": [
      "None."
    ]
  },
  {
    "code": "DSM5-PERS-7",
    "name": "Histrionic Personality Disorder",
    "category": "Personality-Clusters",
    "durationRequired": "enduring",
    "criteriaSummary": [
      "Key Feature: A pervasive pattern of excessive emotionality and attention seeking.",
      "Must meet ≥5:",
      "1) Uncomfortable when not the center of attention",
      "2) Interactions characterized by inappropriate sexually seductive/provocative behavior",
      "3) Rapidly shifting and shallow expression of emotions",
      "4) Consistently uses physical appearance to draw attention",
      "5) Speech is excessively impressionistic and lacking in detail",
      "6) Shows self-dramatization/theatricality",
      "7) Is suggestible",
      "8) Considers relationships to be more intimate than they actually are"
    ],
    "differentials": [
      "Borderline PD",
      "Antisocial PD",
      "Narcissistic PD",
      "Dependent PD",
      "Medical condition / Substance use"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • early adulthood\n\n🤝 COMORBIDITIES:\n• Somatic Symptom Disorder\n• Conversion Disorder\n• MDD\n\n🧬 ETIOLOGY:\n• etiology is unclear\n\n• often linked to early childhood reinforcement of appearance and dramatics over genuine emotional validation\n\n🗣️ PSYCHOTHERAPY:\n• Psychoanalytic/Psychodynamic Therapy or CBT - focuses on uncovering the underlying fear of being ignored/unworthy, and teaching the patient to communicate needs directly rather than through dramatic manipulation.\n\n💊 PHARMACOTHERAPY:\n• Medications are generally not indicated unless a specific comorbid disorder (like depression) is present.",
    "specifiers": [
      "None."
    ]
  },
  {
    "code": "DSM5-PERS-8",
    "name": "Narcissistic Personality Disorder",
    "category": "Personality-Clusters",
    "durationRequired": "enduring",
    "criteriaSummary": [
      "Key Feature: A pervasive pattern of grandiosity (in fantasy or behavior), need for admiration, and lack of empathy.",
      "Must meet ≥5:",
      "1) Grandiose sense of self-importance",
      "2) Preoccupied with fantasies of unlimited success, power, brilliance, beauty",
      "3) Believes they are 'special' and can only be understood by high-status people",
      "4) Requires excessive admiration",
      "5) Has a sense of entitlement",
      "6) Interpersonally exploitative",
      "7) Lacks empathy",
      "8) Often envious of others or believes others are envious of them",
      "9) Shows arrogant, haughty behaviors/attitudes"
    ],
    "differentials": [
      "High",
      "Borderline PD",
      "Histrionic PD",
      "Antisocial PD",
      "OCPD",
      "Paranoid & Schizotypal PDs",
      "Mania/Hypomania",
      "Substance use"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • early adulthood\n\n🤝 COMORBIDITIES:\n• Substance Use Disorders (often cocaine/stimulants)\n• MDD (when they experience 'narcissistic injury' or failure)\n\n🧬 ETIOLOGY:\n• psychodynamic models suggest grandiosity is a defense against a deeply fragile self-esteem resulting from cold, rejecting, or over-valuing parents\n\n🗣️ PSYCHOTHERAPY:\n• Transference-Focused Psychotherapy / CBT - very difficult to treat as patients rarely admit fault; therapy focuses on building true empathy, managing reactions to criticism ('narcissistic rage'), and developing a realistic self-image.\n\n💊 PHARMACOTHERAPY:\n• Medications generally not effective for core traits.\n\n• SSRIs or Lithium may be used to manage explosive rage or secondary severe depression following a failure.",
    "specifiers": [
      "None."
    ]
  },
  {
    "code": "DSM5-PERS-9",
    "name": "Avoidant Personality Disorder",
    "category": "Personality-Clusters",
    "durationRequired": "enduring",
    "criteriaSummary": [
      "Key Feature: A pervasive pattern of social inhibition, feelings of inadequacy, and hypersensitivity to negative evaluation.",
      "Must meet ≥4:",
      "1) Avoids occupational activities involving significant interpersonal contact due to fear of criticism/rejection",
      "2) Unwilling to get involved with people unless certain of being liked",
      "3) Shows restraint in intimate relationships due to fear of being shamed",
      "4) Preoccupied with being criticized in social situations",
      "5) Inhibited in new interpersonal situations due to feelings of inadequacy",
      "6) Views self as socially inept/inferior",
      "7) Unusually reluctant to take personal risks"
    ],
    "differentials": [
      "Social anxiety disorder",
      "Agoraphobia",
      "Dependent PD",
      "Schizoid & Schizotypal PDs",
      "Paranoid PD",
      "Medical condition / Substance use"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • early adulthood\n\n🤝 COMORBIDITIES:\n• Social Anxiety Disorder\n• MDD\n• Dependent PD\n\n🧬 ETIOLOGY:\n• temperamental: behavioral inhibition\n\n• environmental: parental/peer rejection, criticism, or emotional abuse in childhood leading to deeply ingrained schemas of defectiveness\n\n🗣️ PSYCHOTHERAPY:\n• CBT / Schema Therapy - similar to Social Anxiety treatment; it involves intense cognitive restructuring of core schemas ('I am fundamentally unlovable/defective') and graduated exposure to social interactions.\n\n💊 PHARMACOTHERAPY:\n• SSRIs/SNRIs (e.g., Venlafaxine, Sertraline) - highly effective at reducing the underlying autonomic hyper-reactivity to social threat, allowing the patient to engage in exposure therapy.",
    "specifiers": [
      "None."
    ]
  },
  {
    "code": "DSM5-PERS-10",
    "name": "Dependent Personality Disorder",
    "category": "Personality-Clusters",
    "durationRequired": "enduring",
    "criteriaSummary": [
      "Key Feature: A pervasive and excessive need to be taken care of that leads to submissive and clinging behavior and fears of separation.",
      "Must meet ≥5:",
      "1) Difficulty making everyday decisions without excessive advice/reassurance",
      "2) Needs others to assume responsibility for major life areas",
      "3) Difficulty expressing disagreement due to fear of loss of support",
      "4) Difficulty initiating projects due to lack of self-confidence",
      "5) Goes to excessive lengths to obtain nurturance (volunteering for unpleasant things)",
      "6) Feels uncomfortable/helpless when alone",
      "7) Urgently seeks another relationship when one ends",
      "8) Unrealistically preoccupied with fears of being left to care for self"
    ],
    "differentials": [
      "Other mental disorders & medical conditions",
      "Borderline PD",
      "Histrionic PD",
      "Avoidant PD",
      "Medical condition / Substance use",
      "Appropriate dependency"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • early adulthood\n\n🤝 COMORBIDITIES:\n• MDD\n• Anxiety Disorders\n• Avoidant PD\n\n🧬 ETIOLOGY:\n• authoritarian or overprotective parenting that prevented the development of autonomy and self-efficacy\n\n🗣️ PSYCHOTHERAPY:\n• CBT / Assertiveness Training - therapy strictly focuses on building the patient's independence, decision-making skills, and assertiveness wherein the therapist must be careful not to allow the patient to become overly dependent on them.\n\n💊 PHARMACOTHERAPY:\n• Medications target comorbid anxiety or depression (SSRIs).\n\n• No direct medication for dependency.",
    "specifiers": [
      "None."
    ]
  },
  {
    "code": "DSM5-PERS-11",
    "name": "Obsessive-Compulsive Personality Disorder (OCPD)",
    "category": "Personality-Clusters",
    "durationRequired": "enduring",
    "criteriaSummary": [
      "Key Feature: A pervasive pattern of preoccupation with orderliness, perfectionism, and mental and interpersonal control, at the expense of flexibility, openness, and efficiency.",
      "Must meet ≥4:",
      "1) Preoccupied with details, rules, lists, order to the extent the major point of the activity is lost",
      "2) Perfectionism that interferes with task completion",
      "3) Excessively devoted to work/productivity to the exclusion of leisure/friends",
      "4) Overconscientious/inflexible about morality/ethics",
      "5) Unable to discard worn-out/worthless objects",
      "6) Reluctant to delegate tasks unless done EXACTLY their way",
      "7) Miserly spending style toward self and others",
      "8) Shows rigidity and stubbornness"
    ],
    "differentials": [
      "OCD",
      "Hoarding disorder",
      "Narcissistic PD",
      "Schizoid PD",
      "Adaptive traits",
      "Medical condition / Substance use"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • early adulthood\n\n🤝 COMORBIDITIES:\n• Anxiety Disorders\n• MDD\n• Eating Disorders\n\n🧬 ETIOLOGY:\n• high levels of temperamental conscientiousness and low novelty seeking\n\n• psychodynamic theories point to struggles with control and authority in early childhood\n\n🗣️ PSYCHOTHERAPY:\n• CBT - targets the intense anxiety that arises when rules are broken or control is lost.\n\n• Cognitive restructuring challenges black-and-white perfectionistic thinking and helps them value interpersonal relationships over productivity.\n\n💊 PHARMACOTHERAPY:\n• SSRIs (e.g., Fluoxetine) may help reduce the rigidity and underlying anxiety driving the need for absolute control.",
    "specifiers": [
      "None."
    ]
  },
  {
    "code": "DSM5-SCHI-1",
    "name": "Schizophrenia",
    "category": "Schizophrenia-Psychotic",
    "durationRequired": "≥6 months total (with ≥1 month of active phase symptoms)",
    "criteriaSummary": [
      "Key Feature: A severe, chronic mental disorder characterized by profound disruptions in thinking, affecting language, perception, and the sense of self.",
      "Must meet:",
      "A) ≥2 of 5 symptoms for ≥1 month (must include #1, 2, or 3):",
      "1) Delusions",
      "2) Hallucinations",
      "3) Disorganized speech",
      "4) Grossly disorganized or catatonic behavior",
      "5) Negative symptoms (diminished emotional expression, avolition, alogia, anhedonia)",
      "B) Level of functioning is markedly below pre-onset levels",
      "C) Continuous signs of disturbance for ≥6 months (including prodromal/residual phases)"
    ],
    "differentials": [
      "Delirium",
      "Dementia",
      "Substance/medication",
      "Medical conditions causing psychosis",
      "Major depressive/bipolar disorder with psychotic features",
      "Schizoaffective disorder",
      "Schizophreniform & brief psychotic disorder",
      "Catatonia"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\nHigh-Deaf BS Network\n\nHallucinations (auditory)\nDelusions (paranoid)\nBehavior (disorganized)\nSpeech (disorganized)\nNegative symptoms\n\n⏳ ONSET: • late teens to mid-30s\n\n🤝 COMORBIDITIES:\n• Substance Use Disorders (Nicotine >50%)\n• Anxiety Disorders\n• OCD\n\n🧬 ETIOLOGY:\n• dopamine hypothesis: hyperactivity of DA in mesolimbic pathway (positive symptoms); hypoactivity in mesocortical pathway (negative/cognitive symptoms)\n\n• glutamate hypofunction (NMDA receptor)\n\n• strong genetic component (up to 50% in monozygotic twins)\n\n🗣️ PSYCHOTHERAPY:\n• CBT for Psychosis (CBTp) / Social Skills Training - CBTp helps patients challenge the evidence for their delusions and manage distress related to hallucinations.\n\n• Assertive Community Treatment (ACT) prevents hospitalization.\n\n• First Episode Psychosis (FEP) Programs\n\n💊 PHARMACOTHERAPY:\n• Atypical Antipsychotics (Second Generation - Risperidone, Olanzapine, Aripiprazole, Clozapine) - D2 receptor antagonism reduces positive symptoms; 5-HT2A antagonism reduces EPS risk.\n→ Clozapine is gold standard for treatment-resistant cases but requires severe neutropenia monitoring.",
    "specifiers": [
      "First episode/Multiple episodes",
      "Acute/Partial remission/Full remission",
      "With catatonia"
    ]
  },
  {
    "code": "DSM5-SCHI-2",
    "name": "Schizophreniform Disorder",
    "category": "Schizophrenia-Psychotic",
    "durationRequired": "between 1 month and 6 months",
    "criteriaSummary": [
      "Key Feature: Identical symptomatic presentation to Schizophrenia, but with a shorter duration.",
      "Must meet Criteria A for Schizophrenia (≥2 symptoms: delusions, hallucinations, disorganized speech, disorganized behavior, negative symptoms). The difference is purely duration and functioning (impairment is not required)."
    ],
    "differentials": [
      "Schizophrenia",
      "Brief Psychotic Disorder",
      "Substance"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • usually late teens / young adults\n\n🤝 COMORBIDITIES:\nSimilar to Schizophrenia. About one-third recover fully; two-thirds progress to Schizophrenia or Schizoaffective Disorder.\n\n🧬 ETIOLOGY:\n• same biological and genetic underpinnings as Schizophrenia\n\n🗣️ PSYCHOTHERAPY:\n• Supportive Therapy / Psychoeducation - aimed at immediate stabilization and preventing functional decline while monitoring for progression to Schizophrenia.\n\n💊 PHARMACOTHERAPY:\n• Atypical Antipsychotics (same as Schizophrenia) used to rapidly target the acute psychotic symptoms.\n\n• Treatment may be tapered if full remission is achieved and maintained for several months.",
    "specifiers": [
      "With good prognostic features",
      "Without good prognostic features",
      "With catatonia"
    ]
  },
  {
    "code": "DSM5-SCHI-3",
    "name": "Brief Psychotic Disorder",
    "category": "Schizophrenia-Psychotic",
    "durationRequired": "1 day to 1 month",
    "criteriaSummary": [
      "Key Feature: The sudden onset of at least one positive psychotic symptom, lasting less than a month, followed by full return to premorbid functioning.",
      "Must meet:",
      "1) Presence of ≥1 symptom (must include #1, 2, or 3): (Do not include negative symptoms)",
      "delusions",
      "hallucinations",
      "disorganized speech",
      "grossly disorganized/catatonic behavior",
      "2) Duration of an episode is ≥1 day but <1 month, with eventual FULL return to premorbid level of functioning"
    ],
    "differentials": [
      "Schizophreniform/Schizophrenia",
      "Bipolar/Depressive Disorder with psychotic features.",
      "Substance"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • any age\n\n🤝 COMORBIDITIES:\nPersonality Disorders (especially Borderline/Schizotypal).\n\n🧬 ETIOLOGY:\n• often triggered by extreme psychological stress or trauma\n\n• vulnerabilities in coping mechanisms and emotional regulation\n\n🗣️ PSYCHOTHERAPY:\n• Supportive Psychotherapy - assisting the patient through the acute crisis, ensuring safety, and processing the stressor that triggered the episode.\n\n💊 PHARMACOTHERAPY:\n• Short course of Atypical Antipsychotics or Benzodiazepines (for severe agitation/catatonia). \n\n• Medications are usually discontinued after the episode fully resolves.",
    "specifiers": [
      "With marked stressor (brief reactive psychosis)",
      "Without marked stressor",
      "With postpartum onset",
      "With catatonia"
    ]
  },
  {
    "code": "DSM5-SCHI-4",
    "name": "Schizoaffective Disorder",
    "category": "Schizophrenia-Psychotic",
    "durationRequired": "long-term/chronic",
    "criteriaSummary": [
      "Key Feature: An uninterrupted period of illness during which there is a major mood episode concurrent with Criterion A of schizophrenia.",
      "Must meet:",
      "1) Uninterrupted period of illness with a major mood episode (Major Depressive or Manic) concurrent with Schizophrenia Criteria A",
      "2) Delusions or hallucinations for ≥2 weeks in the ABSENCE of a major mood episode during the lifetime duration of the illness",
      "3) Mood symptoms are present for the MAJORITY of the total duration of the active/residual portions of the illness"
    ],
    "differentials": [
      "Schizophrenia",
      "Major Depressive Disorder with psychotic features",
      "Bipolar Disorder with psychotic features"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • early adulthood\n\n🤝 COMORBIDITIES:\nSubstance Use Disorders, Anxiety.\n\n🧬 ETIOLOGY:\n• a complex genetic/neurobiological bridge between Schizophrenia and Bipolar Disorder\n\n🗣️ PSYCHOTHERAPY:\n• CBTp / Psychoeducation - similar to Schizophrenia, but heavily incorporates mood charting, identifying triggers for depression/mania, and suicide prevention.\n\n💊 PHARMACOTHERAPY:\n• Combination Therapy - atypical antipsychotics (Paliperidone is specifically FDA-approved) combined with Mood Stabilizers (Lithium/Valproate) or Antidepressants, depending on the subtype.",
    "specifiers": [
      "Bipolar type",
      "Depressive type",
      "With catatonia"
    ]
  },
  {
    "code": "DSM5-SCHI-5",
    "name": "Delusional Disorder",
    "category": "Schizophrenia-Psychotic",
    "durationRequired": "≥1 month",
    "criteriaSummary": [
      "Key Feature: The presence of one or more delusions with a duration of 1 month or longer, without meeting criteria for Schizophrenia.",
      "Must meet:",
      "1) The presence of ≥1 delusion(s) for ≥1 month",
      "2) Criterion A for Schizophrenia has NEVER been met (tactile/olfactory hallucinations are allowed if strictly related to the delusional theme)",
      "3) Apart from the impact of the delusion, functioning is not markedly impaired, and behavior is not obviously odd/bizarre"
    ],
    "differentials": [
      "Schizophrenia",
      "Obsessive"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • middle to late adulthood\n\n🤝 COMORBIDITIES:\nMDD, Anxiety Disorders.\n\n🧬 ETIOLOGY:\n• hyper-dopaminergic activity in specific brain circuits, often interacting with social isolation, hearing loss, or recent immigration (paranoia)\n\n🗣️ PSYCHOTHERAPY:\n• CBT / Supportive Therapy - extremely challenging wherein therapists must avoid directly challenging the delusion early on, instead building an alliance around the distress the delusion causes (e.g., the stress of 'being followed').\n\n💊 PHARMACOTHERAPY:\n• Atypical Antipsychotics (e.g., Aripiprazole, Risperidone).\n\n• Often treatment-resistant compared to schizophrenia positive symptoms.",
    "specifiers": [
      "Erotomanic",
      "Grandiose",
      "Jealous",
      "Persecutory",
      "Somatic",
      "Mixed",
      "Unspecified",
      "With bizarre content"
    ]
  },
  {
    "code": "DSM5-SCHI-6",
    "name": "Substance/Medication-Induced Psychotic Disorder",
    "category": "Schizophrenia-Psychotic",
    "durationRequired": "typically resolves within 1 month of cessation",
    "criteriaSummary": [
      "Key Feature: Prominent delusions and/or hallucinations due to the physiological effects of a substance.",
      "Must meet:",
      "1) Presence of delusions and/or hallucinations",
      "2) Symptoms developed during or soon after substance intoxication/withdrawal, or exposure to a medication",
      "3) The substance is capable of producing the symptoms",
      "4) Not better explained by an independent psychotic disorder (e.g., symptoms preceded drug use or persist >1 month after clearance)"
    ],
    "differentials": [
      "Primary Psychotic Disorder (Schizophrenia)",
      "Delirium"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • varies\n\n🤝 COMORBIDITIES:\nSubstance Use Disorders.\n\n🧬 ETIOLOGY:\n• direct neurochemical disruption: dopamine agonism (methamphetamines, cocaine), NMDA receptor antagonism (PCP, Ketamine), or Serotonin agonism (LSD, Psilocybin)\n\n🗣️ PSYCHOTHERAPY:\n• Addiction Counseling / Relapse Prevention - the primary psychological intervention is maintaining abstinence from the offending substance.\n\n💊 PHARMACOTHERAPY:\n• Discontinue offending substance.\n\n• Provide acute symptomatic control with Atypical Antipsychotics (e.g., Haloperidol or Olanzapine) or Benzodiazepines for acute agitation, until the drug is cleared.",
    "specifiers": [
      "With onset during intoxication",
      "With onset during withdrawal"
    ]
  },
  {
    "code": "DSM5-SCHI-7",
    "name": "Psychotic Disorder Due to Another Medical Condition",
    "category": "Schizophrenia-Psychotic",
    "durationRequired": "tied to the underlying medical condition",
    "criteriaSummary": [
      "Key Feature: Prominent hallucinations or delusions that are the direct pathophysiological consequence of another medical condition.",
      "Must meet:",
      "1) Prominent hallucinations or delusions",
      "2) Evidence from history, physical exam, or labs that the disturbance is the DIRECT pathophysiological consequence of another medical condition (e.g., brain tumor, temporal lobe epilepsy, Huntington's, systemic lupus)",
      "3) Does not occur exclusively during delirium"
    ],
    "differentials": [
      "Delirium",
      "Primary Psychotic Disorders."
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • varies\n\n🤝 COMORBIDITIES:\nVaries by medical condition.\n\n🧬 ETIOLOGY:\n• structural brain lesions (temporal/parietal strokes), endocrine disorders (severe thyroid dysfunction), neurodegenerative diseases, or autoimmune encephalitis (e.g., Anti-NMDA receptor encephalitis)\n\n🗣️ PSYCHOTHERAPY:\n• Supportive therapy to cope with the primary medical illness and reality testing.\n\n💊 PHARMACOTHERAPY:\n• Treat the underlying medical condition.\n\n• Use low-dose Atypical Antipsychotics for symptomatic management of the psychosis if it is highly distressing or dangerous.",
    "specifiers": [
      "With delusions",
      "With hallucinations"
    ]
  },
  {
    "code": "DSM5-NEUR-1",
    "name": "Global Developmental Delay / Unspecified Intellectual Disability",
    "category": "Neurodevelopmental",
    "durationRequired": "N/A",
    "criteriaSummary": [
      "Key Feature: Diagnoses used when an individual fails to meet expected developmental milestones, but cannot be reliably assessed.",
      "GDD is diagnosed in children UNDER 5 years who fail to meet expected developmental milestones in several areas of functioning, and clinical severity cannot be reliably assessed during early childhood.",
      "Unspecified ID is used for individuals OVER 5 years when assessment is difficult due to sensory/physical impairments (e.g., severe blindness, severe behavioral issues)."
    ],
    "differentials": [
      "Major/Mild Neurocognitive Disorders",
      "Communication Disorders & Specific Learning Disorder",
      "Autism Spectrum Disorder",
      "Genetic disorders"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • under 5 years (GDD)\n• over 5 years (Unspecified ID)\n\n🤝 COMORBIDITIES:\n• ASD\n• ADHD\n\n🧬 ETIOLOGY:\n• genetic abnormalities (Down Syndrome, Fragile X), prenatal exposure to toxins, extreme prematurity, severe psychosocial deprivation\n\n🗣️ PSYCHOTHERAPY:\n• Early Intervention Programs - speech therapy, occupational therapy, and physical therapy aimed at maximizing developmental trajectories.\n\n💊 PHARMACOTHERAPY:\n• Treat comorbid conditions (e.g., seizures, severe irritability).",
    "specifiers": [
      "None."
    ]
  },
  {
    "code": "DSM5-NEUR-2",
    "name": "Language Disorder & Speech Sound Disorder",
    "category": "Neurodevelopmental",
    "durationRequired": "persistent",
    "criteriaSummary": [
      "Key Feature: Deficits in language comprehension/production, or difficulty with speech sound production.",
      "Language Disorder: Persistent difficulties in the acquisition and use of language (spoken, written, sign) due to deficits in comprehension or production (reduced vocabulary, limited sentence structure).",
      "Speech Sound Disorder: Persistent difficulty with speech sound production that interferes with speech intelligibility or prevents verbal communication."
    ],
    "differentials": [
      "Normal speech variations",
      "Hearing/sensory impairment",
      "Structural deficits",
      "Dysarthria",
      "Selective mutism"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • early developmental period\n\n🤝 COMORBIDITIES:\n• Specific Learning Disorders\n• ADHD\n• ASD\n\n🧬 ETIOLOGY:\n• highly heritable\n\n• neurodevelopmental lag in language centers of the brain (Broca's/Wernicke's areas)\n\n🗣️ PSYCHOTHERAPY:\n• Speech-Language Pathology (Speech Therapy) - direct behavioral interventions targeting phonological awareness, vocabulary building, and articulation practice.\n\n💊 PHARMACOTHERAPY:\n• No medications.\n\n• Strictly therapeutic and educational interventions.",
    "specifiers": [
      "None."
    ]
  },
  {
    "code": "DSM5-NEUR-3",
    "name": "Childhood-Onset Fluency Disorder (Stuttering)",
    "category": "Neurodevelopmental",
    "durationRequired": "persistent",
    "criteriaSummary": [
      "Key Feature: Disturbances in the normal fluency and time patterning of speech.",
      "Must meet:",
      "1) Disturbances in fluency marked by ≥1 of:",
      "sound/syllable repetitions",
      "sound prolongations",
      "broken words",
      "audible/silent blocking",
      "circumlocutions",
      "words produced with excess physical tension",
      "monosyllabic whole-word repetitions",
      "2) Causes anxiety about speaking"
    ],
    "differentials": [
      "Sensory/motor deficits",
      "Normal speech dysfluencies",
      "Medication side effects",
      "Adult",
      "Tourette's disorder"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • early developmental period (usually ages 2-7)\n\n🤝 COMORBIDITIES:\n• Speech Sound Disorder\n• Language Disorder\n• Social Anxiety Disorder\n\n🧬 ETIOLOGY:\n• genetic factors (60-70% variance)\n\n• differences in brain lateralization and language processing pathways\n\n🗣️ PSYCHOTHERAPY:\n• Speech Therapy (Fluency Shaping / Stuttering Modification) - teaches the child to slow speech, regulate breathing, and reduce physical tension during speech blocks.\n\n• CBT to reduce secondary speaking anxiety.\n\n💊 PHARMACOTHERAPY:\n• No standard pharmacotherapy.\n\n• Haloperidol or other dopamine antagonists have historical use but are generally avoided due to side effects.\n\n• Focus is on behavioral speech therapy.",
    "specifiers": [
      "None."
    ]
  },
  {
    "code": "DSM5-NEUR-4",
    "name": "Social (Pragmatic) Communication Disorder",
    "category": "Neurodevelopmental",
    "durationRequired": "persistent",
    "criteriaSummary": [
      "Key Feature: Primary difficulties in the social use of verbal and nonverbal communication.",
      "Must meet:",
      "1) Persistent difficulties in social use of communication manifested by ALL:",
      "deficits in using communication for social purposes",
      "impairment in changing communication to match context",
      "difficulties following rules of conversation",
      "difficulties understanding what is not explicitly stated",
      "2) NO restricted/repetitive behaviors"
    ],
    "differentials": [
      "Autism Spectrum Disorder",
      "ADHD",
      "Social Anxiety Disorder",
      "Intellectual Disability & Global Developmental Delay"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • early developmental period\n\n🤝 COMORBIDITIES:\n• ADHD\n• Specific Learning Disorders\n\n🧬 ETIOLOGY:\n• neurodevelopmental origins affecting pragmatic language processing\n\n🗣️ PSYCHOTHERAPY:\n• Social Skills Training / Speech-Language Therapy - role-playing, script-fading, and teaching the explicit 'rules' of conversation and non-verbal cues.\n\n💊 PHARMACOTHERAPY:\n• None.",
    "specifiers": [
      "None."
    ]
  },
  {
    "code": "DSM5-NEUR-5",
    "name": "Autism Spectrum Disorder (ASD)",
    "category": "Neurodevelopmental",
    "durationRequired": "persistent",
    "criteriaSummary": [
      "Key Feature: Persistent deficits in social communication and social interaction, combined with restricted, repetitive patterns of behavior.",
      "Must meet:",
      "A) Persistent deficits in social communication/interaction across multiple contexts:",
      "1) Deficits in social-emotional reciprocity",
      "2) Deficits in nonverbal communicative behaviors",
      "3) Deficits in developing/maintaining relationships",
      "B) Restricted, repetitive patterns of behavior, interests, or activities (≥2):",
      "1) Stereotyped/repetitive motor movements, use of objects, or speech",
      "2) Insistence on sameness, inflexible adherence to routines",
      "3) Highly restricted, fixated interests",
      "4) Hyper- or hyporeactivity to sensory input"
    ],
    "differentials": [
      "Rett Syndrome",
      "Selective Mutism",
      "Language Disorders",
      "Social Communication Disorder",
      "ADHD",
      "Intellectual Disability without ASD",
      "Stereotypic Movement Disorder",
      "Schizophrenia"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • early developmental period (usually recognized age 1-2)\n\n🤝 COMORBIDITIES:\n• Intellectual Disability\n• ADHD\n• Anxiety Disorders\n• Seizure Disorders\n\n🧬 ETIOLOGY:\n• highly genetic (concordance in MZ twins up to 90%)\n\n• advanced paternal age, maternal valproate use during pregnancy\n\n• abnormalities in brain overgrowth and synaptic pruning\n\n🗣️ PSYCHOTHERAPY:\n• Applied Behavior Analysis (ABA) - intensive, structured behavioral therapy using operant conditioning to teach social/language skills and reduce maladaptive behaviors.\n\n• Early Start Denver Model (ESDM).\n\n💊 PHARMACOTHERAPY:\n• No medication treats the core social deficits.\n\n• Atypical Antipsychotics (Risperidone, Aripiprazole) are FDA-approved to treat severe associated irritability, aggression, and self-injurious behavior.\n\n• Stimulants for comorbid ADHD.",
    "specifiers": [
      "With/without accompanying intellectual impairment",
      "With/without accompanying language impairment",
      "Severity Levels (1, 2, 3 for support needed)"
    ]
  },
  {
    "code": "DSM5-NEUR-6",
    "name": "Attention-Deficit/Hyperactivity Disorder (ADHD)",
    "category": "Neurodevelopmental",
    "durationRequired": "persistent (≥6 months)",
    "criteriaSummary": [
      "Key Feature: A persistent pattern of inattention and/or hyperactivity-impulsivity that interferes with functioning or development.",
      "Must meet:",
      "1) ≥6 symptoms of Inattention AND/OR ≥6 symptoms of Hyperactivity-Impulsivity (only 5 required for adults ≥17)",
      "2) Symptoms present for ≥6 months",
      "3) Several symptoms present BEFORE age 12 years",
      "4) Present in ≥2 settings (e.g., home and school)",
      "5) Clear evidence of interference with functioning"
    ],
    "differentials": [
      "Oppositional Defiant Disorder (ODD)",
      "Conduct Disorder",
      "DMDD, Specific Learning Disorder, GAD, OCD",
      "Major Depressive Disorder",
      "ASD",
      "Bipolar Disorder",
      "Borderline PD",
      "Medication side effects"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\nWhen the child is inattentive, you CALL FOR FRED \nInattention Criteria\n\nCareless mistakes\nAttention difficulty\nListening problems\nLoses things\nFails to finish what he/she starts\nOrganizational skills lacking\nReluctance to do tasks that need sustained mental effort\nForgetful in Routine activities\nEasily Distracted\n\nWhen the child is impulsive and hyperactive, he or she RUNS FASTT\nHyperactivity-Impulsivity Criteria\n\nRuns or is restless\nUnable to wait for his or her turn\nNot able to play quietly\nSlow?\nFidgets with hands or feet\nAnswers blurted out\nStaying seated is difficult\nTalks excessively\nTends to interrupt\n\n⏳ ONSET: • before age 12\n\n🤝 COMORBIDITIES:\n• ODD\n• Conduct Disorder\n• Specific Learning Disorder\n• Substance Use Disorders\n\n🧬 ETIOLOGY:\n• highly heritable (74%)\n\n• dysfunction in the prefrontal cortex and striatum, specifically involving delayed maturation of dopaminergic and noradrenergic pathways\n\n🗣️ PSYCHOTHERAPY:\n• Behavioral Therapy / Parent Management Training (PMT) - modifying the environment to reduce distractions, implementing strict daily routines, token economies, and teaching organizational/executive functioning skills.\n\n• CBT for adults.\n\n• Psychoeducation.\n\n• Parent Management Training Models - for preschool-aged children, parent management training models, such as parent–child interaction therapy (PCIT), the Incredible Years programs, the New Forest Program, Triple P (Positive Parenting Program), and Helping the Noncompliant Child, are effective in decreasing symptoms of ADHD and disruptive behaviour disorders.\n\n• Social Skills Training (SST) - teaches children how to perceive and interpret subtle social cues and problem-solve in social interactions\n\n• Mindfulness Training\n\n💊 PHARMACOTHERAPY:\n• CNS Stimulants (Methylphenidate, Amphetamines) - first-line; block dopamine/norepinephrine reuptake, increasing synaptic DA/NE in the prefrontal cortex to improve top-down executive control.\n\n• Non-stimulants (Atomoxetine - SNRI, Guanfacine - Alpha-2 agonist) are second-line.",
    "specifiers": [
      "Combined presentation",
      "Predominantly inattentive",
      "Predominantly hyperactive/impulsive",
      "Mild/Moderate/Severe"
    ]
  },
  {
    "code": "DSM5-NEUR-7",
    "name": "Specific Learning Disorder",
    "category": "Neurodevelopmental",
    "durationRequired": "persistent (≥6 months)",
    "criteriaSummary": [
      "Key Feature: Difficulties learning and using academic skills, substantially below what is expected for the individual's age.",
      "Must meet:",
      "1) Difficulties learning/using academic skills (inaccurate reading, spelling, written expression, or math) persisting for ≥6 months despite provision of interventions that target those difficulties",
      "2) Academic skills are substantially/quantifiably below those expected for age (determined by standardized tests)",
      "3) Not better explained by intellectual disability or uncorrected vision/hearing"
    ],
    "differentials": [
      "Intellectual Disability",
      "ADHD"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • school-age years\n\n🤝 COMORBIDITIES:\n• ADHD\n• Communication Disorders\n• Developmental Coordination Disorder\n\n🧬 ETIOLOGY:\n• genetic predisposition affecting brain regions responsible for phonological processing (reading) or visuospatial/working memory (math)\n\n🗣️ PSYCHOTHERAPY:\n• Educational Interventions - individualized Education Programs (IEPs), specialized instruction (e.g., phonics-based reading programs for dyslexia), and accommodations (extra time on tests).\n\n💊 PHARMACOTHERAPY:\n• No pharmacological treatments for SLD itself.\n\n• Treat comorbid ADHD if present to optimize the student's ability to engage with educational interventions.",
    "specifiers": [
      "With impairment in reading (Dyslexia)",
      "With impairment in written expression",
      "With impairment in mathematics (Dyscalculia)"
    ]
  },
  {
    "code": "DSM5-NEUR-8",
    "name": "Developmental Coordination Disorder / Stereotypic Movement Disorder",
    "category": "Neurodevelopmental",
    "durationRequired": "persistent",
    "criteriaSummary": [
      "Key Feature: Deficits in motor coordination / Repetitive, seemingly driven, and apparently purposeless motor behavior.",
      "DCD: Acquisition and execution of coordinated motor skills is substantially below expected (clumsiness, dropping things), significantly interfering with ADLs.",
      "Stereotypic Movement: Repetitive, purposeless motor behavior (hand flapping, body rocking, head banging) that interferes with activities or results in self-injury."
    ],
    "differentials": [
      "Cerebral Palsy / Muscular Dystrophy",
      "Autism Spectrum Disorder",
      "Tic Disorders"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • early developmental period\n\n🤝 COMORBIDITIES:\n• ADHD\n• Specific Learning Disorders\n• ASD\n\n🧬 ETIOLOGY:\n• neurodevelopmental immaturity of the motor cortex / basal ganglia\n\n• low birth weight and prematurity are risk factors\n\n🗣️ PSYCHOTHERAPY:\n• Occupational Therapy / Physical Therapy - for DCD, task-oriented approaches to improve motor skills.\n\n• Habit Reversal Training or protective equipment (helmets) for severe stereotypic movements.\n\n💊 PHARMACOTHERAPY:\n• No standard medications.\n\n• Severe self-injurious stereotypies may be managed with Atypical Antipsychotics or Naltrexone in rare cases.",
    "specifiers": [
      "With/Without self-injurious behavior (for Stereotypic Movement)"
    ]
  },
  {
    "code": "DSM5-NEUR-9",
    "name": "Tourette's Disorder / Motor or Vocal Tic Disorders",
    "category": "Neurodevelopmental",
    "durationRequired": "Tourette/Persistent: >1 year\n\nProvisional: <1 year",
    "criteriaSummary": [
      "Key Feature: Presence of rapid, recurrent, nonrhythmic motor movements and vocalizations (Tics).",
      "Tourette's: BOTH multiple motor and ≥1 vocal tics have been present, though not necessarily concurrently. Persisted for >1 year. Onset before age 18.",
      "Persistent Motor/Vocal Tic Disorder: Single or multiple motor OR vocal tics, but NOT BOTH. >1 year.",
      "Provisional Tic Disorder: Motor and/or vocal tics present for LESS than 1 year."
    ],
    "differentials": [
      "Substance",
      "Stereotypic movements",
      "Chorea",
      "Dystonia",
      "Myoclonus",
      "Restlessness/fidgetiness",
      "OCD compulsions",
      "Conversion disorder"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • before age 18 (usually between 4-6 years, peaks at 10-12)\n\n🤝 COMORBIDITIES:\n• ADHD (very high)\n• OCD (very high)\n• Anxiety Disorders\n\n🧬 ETIOLOGY:\n• strong genetic component\n\n• abnormalities in the cortico-striato-thalamo-cortical (CSTC) loops, specifically dopamine hypersensitivity in the basal ganglia\n\n🗣️ PSYCHOTHERAPY:\n• Comprehensive Behavioral Intervention for Tics (CBIT) / Habit Reversal Training (HRT) - teaches the patient to recognize the premonitory urge before the tic, and immediately engage in a competing physical response (e.g., tensing neck muscles) to prevent the tic.\n\n💊 PHARMACOTHERAPY:\n• Alpha-2 Adrenergic Agonists (Clonidine, Guanfacine) are first-line due to lower side effect profile.\n\n• Antipsychotics (Haloperidol, Pimozide, Aripiprazole) block D2 receptors and are highly effective for severe, refractory tics but carry EPS risks.",
    "specifiers": [
      "None."
    ]
  },
  {
    "code": "DSM5-NEUR-1",
    "name": "Delirium",
    "category": "Neurocognitive-Others",
    "durationRequired": "brief (hours to days), until cause is treated",
    "criteriaSummary": [
      "Key Feature: A disturbance in attention and awareness that develops over a short period of time, fluctuates, and is a direct physiological consequence of a medical condition.",
      "Must meet:",
      "1) Disturbance in attention (reduced ability to direct/focus) and awareness (reduced orientation)",
      "2) Develops over a short period (hours to days) and fluctuates in severity during the day",
      "3) An additional disturbance in cognition (memory, language, perception)",
      "4) Evidence that it is a direct physiological consequence of a medical condition, substance, or toxin"
    ],
    "differentials": [
      "Major Neurocognitive Disorder (Dementia)",
      "Psychotic Disorders"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\nAIDA\n\nAcute and fluctuating (a change from baseline)\nInattention\nDisorganized thinking\nAltered level of consciousness\n\n⏳ ONSET: • rapid/acute onset\n\n🤝 COMORBIDITIES:\n• Major Neurocognitive Disorder\n• Severe systemic illnesses\n\n🧬 ETIOLOGY:\n• underlying medical insult: infection (UTI, pneumonia), polypharmacy, electrolyte imbalance, surgery, substance withdrawal (Delirium Tremens)\n\n• pathophysiology often involves widespread cholinergic deficiency and dopaminergic excess\n\n🗣️ PSYCHOTHERAPY:\n• Environmental Management - frequent reorientation (clocks, calendars, windows), regulating the sleep-wake cycle, ensuring glasses/hearing aids are used, family presence, and avoiding physical restraints if possible.\n\n💊 PHARMACOTHERAPY:\n• Treat the underlying medical cause immediately (e.g., antibiotics for UTI).\n\n• Low-dose Antipsychotics (Haloperidol) are used strictly for severe, dangerous agitation.\n\n• Benzodiazepines are AVOIDED (except in alcohol withdrawal delirium) as they worsen delirium.",
    "specifiers": [
      "Substance Intoxication/Withdrawal",
      "Medication-induced",
      "Due to another medical condition",
      "Due to multiple etiologies",
      "Acute/Persistent",
      "Hyperactive/Hypoactive/Mixed"
    ]
  },
  {
    "code": "DSM5-NEUR-2",
    "name": "Major and Mild Neurocognitive Disorder (NCD)",
    "category": "Neurocognitive-Others",
    "durationRequired": "progressive/chronic",
    "criteriaSummary": [
      "Key Feature: Evidence of significant (Major) or modest (Mild) cognitive decline from a previous level of performance.",
      "Must meet:",
      "1) Evidence of cognitive decline in ≥1 domains",
      "complex attention",
      "executive function",
      "learning/memory",
      "language",
      "perceptual-motor",
      "social cognition",
      "2) Major NCD: Deficits INTERFERE with independence in everyday activities (IADLs). Mild NCD: Deficits DO NOT interfere with independence (though greater effort is required)",
      "3) Does not occur exclusively in delirium"
    ],
    "differentials": [
      "Delirium",
      "Major Depressive Disorder (Pseudodementia)",
      "Normal Aging"
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • usually older adulthood (except TBI/HIV)\n\n🤝 COMORBIDITIES:\n• Depression\n• Delirium\n\n🧬 ETIOLOGY:\n• overall risk factors include age, cardiovascular disease, ApoE4 allele (for Alzheimer's)\n\n🗣️ PSYCHOTHERAPY:\n• Cognitive Rehabilitation, environmental modification (safety locks, removing fall hazards), caregiver support/education, and advance care planning.\n\n💊 PHARMACOTHERAPY:\n• Acetylcholinesterase Inhibitors (Donepezil, Rivastigmine) for Alzheimer's/Lewy Body to boost cholinergic functioning.\n\n• NMDA receptor antagonists (Memantine) for moderate-severe Alzheimer's to prevent excitotoxicity.",
    "specifiers": [
      "Etiological subtypes: Alzheimer's, Frontotemporal, Lewy Bodies, Vascular, TBI, Substance, HIV, Prion, Parkinson's, Huntington's, Another medical condition, Multiple etiologies."
    ]
  },
  {
    "code": "DSM5-NEUR-3",
    "name": "NCD Subtypes & Etiologies (Detailing the specific markers for the major NCDs requested)",
    "category": "Neurocognitive-Others",
    "durationRequired": "progressive.",
    "criteriaSummary": [
      "Key Feature: Specific biological or historical markers that identify the underlying cause of the cognitive decline.",
      "Alzheimer's: Insidious onset, early and prominent decline in memory/learning.",
      "Vascular: Step-wise decline related to cerebrovascular events (strokes), prominent complex attention/executive dysfunction.",
      "Frontotemporal: Early behavioral/personality changes (apathy, disinhibition) or profound language decline, memory preserved early on.",
      "Lewy Bodies: Fluctuating cognition, visual hallucinations, spontaneous Parkinsonism, REM sleep behavior disorder.",
      "TBI: Follows head trauma with loss of consciousness.",
      "Parkinson's: Cognitive decline follows established Parkinson's motor disease.",
      "Huntington's: Genetic, chorea.",
      "Prion: Creutzfeldt-Jakob, extremely rapid progression, myoclonus.",
      "HIV: Cortico-striatal deficits."
    ],
    "differentials": [
      "Differential requires neuroimaging (MRI/CT to rule out Vascular/Tumors), blood work (rule out B12/Thyroid), and detailed clinical history to distinguish between the neurodegenerative phenotypes."
    ],
    "clinicalGem": "💡 MEMORY TRICK:\n-\n\n⏳ ONSET: • varies by etiology\n\n🤝 COMORBIDITIES:\n-\n\n🧬 ETIOLOGY:\n• Alzheimer's: Amyloid plaques and Tau tangles\n\n• Vascular: Atherosclerosis/infarcts\n\n• Lewy Body: Alpha-synuclein aggregates\n\n• Frontotemporal: Tau/TDP-43 inclusions\n\n• Prion: Misfolded infectious proteins\n\n🗣️ PSYCHOTHERAPY:\n• Behavioral management of agitation (music therapy, routine)\n\n💊 PHARMACOTHERAPY:\n• Cholinesterase Inhibitors (Donepezil) for Alzheimer's/LBD.\nNote: Antipsychotics carry a BLACK BOX warning for increased mortality in elderly dementia patients and must be used with extreme caution. \n\n• Patients with Lewy Body Dementia are highly sensitive to severe EPS from antipsychotics.",
    "specifiers": [
      "Probable / Possible (based on genetic testing or clinical certainty)"
    ]
  }
];
