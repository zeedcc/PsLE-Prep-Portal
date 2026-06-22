// Automatically generated from Google Sheets data. DO NOT EDIT DIRECTLY.
export interface PsychTest {
  id: string;
  name: string;
  acronym: string;
  type: 'Objective Personality' | 'Projective Personality' | 'Cognitive/Intelligence' | 'Neuropsychological' | 'Vocational/Specialty';
  description: string;
  clinicalUtility: string;
  keyScales: string[];
  phContextTip?: string;
}

export const PSYCH_TEST_LIBRARY: PsychTest[] = [
  {
    "id": "test-1-sb5",
    "name": "Stanford-Binet Intelligence Scales, Fifth Edition (SB5)",
    "acronym": "SB5",
    "type": "Cognitive/Intelligence",
    "description": "• To assess intelligence, cognitive abilities, and developmental delays or giftedness across a wide lifespan\n\n• It helps diagnose intellectual disabilities, understand learning difficulties, and support clinical or educational planning",
    "clinicalUtility": "Author/Key Figure: Gale H. Roid\n\nAdministration Mode: INDIVIDUAL\n\nProfessional Training Level: LEVEL C\n\nTarget Population Age Range: 2 - 85/89 years\n\nItem Volume Count: Varies, based on the individual's performance due to the adaptive testing structure\n\nCompletion Timeline: FSIQ:\n45 - 75 minutes\n\nV & NV Scales:\n30 minutes each\n\nIndividual Scales:\n15-75 minutes\n\nScoring Metrics & Standard Scores:\n• Global/Composite Scores:\n         Mean = 100\n         SD = 15\n\n• Subtest Scores:\n         Mean = 10\n         SD = 3",
    "keyScales": [
      "Full Scale IQ (FSIQ)\nGlobal intellectual functioning derived from all 10 subtests. \n[High: superior overall cognitive capability • fast learning rate • excellent problem-solving | Low: significant global cognitive delays or intellectual disability • requires academic and functional modifications]",
      "Verbal IQ (VIQ)\nTotal verbal language ability, crystalized intellect, and word-based reasoning. \n[High: exceptional language development, verbal expression, and auditory learning skills | Low: receptive/expressive language difficulties • struggles with word-heavy learning and verbal concepts]",
      "Nonverbal IQ (NVIQ)\nVisual, spatial, and motor-based reasoning independent of spoken language. \n[High: strong abstract, visual-spatial problem solving • excels with charts, diagrams, and hands-on tasks | Low: weaknesses in visual-motor integration, nonverbal abstract reasoning, or practical spatial tasks]",
      "FACTOR INDEXES",
      "Fluid Reasoning (FR)\nThe ability to solve novel, unfamiliar problems that cannot be solved by rote memorization. \n[High: strong inductive/deductive logic • easily identifies patterns, underlying rules, and conceptual relationships | Low: struggles with novel situations or adapting to new rule changes • overly reliant on concrete instructions]",
      "Knowledge (KN)\nAccumulated information gathered over time from home, school, or work (Crystallized intelligence, Gc). \n[High: rich vocabulary • deep pool of general knowledge • strong long-term memory for learned facts | Low: limited exposure to learning opportunities • cultural or language differences • systemic gaps in formal education]",
      "Quantitative Reasoning (QR)\nThe capacity to reason logically using numbers, math concepts, and numerical symbols. \n[High: strong numerical problem-solving • handles complex math operations and numeric patterns effectively | Low: dyscalculia tendencies • difficulty grasping numerical concepts, math formulas, or data relationships]",
      "Visual-Spatial Processing (VS)\nThe ability to perceive patterns, orient objects in space, and see relationships between visual pieces. \n[High: excellent mental rotation of shapes • strong map-reading, architectural, or geometric thinking | Low: gets lost easily • struggles to visualize 3D objects from 2D drawings • poor spatial awareness]",
      "Working Memory (WM)\nThe ability to hold, process, and manipulate visual or auditory information in short-term awareness. \n[High: high mental focus • can retain complex strings of data while performing secondary tasks simultaneously | Low: easily distracted • forgets verbal strings halfway through instructions • struggles to multitask cognitively]"
    ],
    "phContextTip": "• 2 primary domains:\n         Verbal\n         Nonverbal\n\n• 5 Cognitive Factors:\n         Fluid Reasoning\n                  Verbal: \n                           Early Reasoning\n                           Verbal Analogies\n                           Verbal Absurdities\n                  Nonverbal:\n                           Object Series/Matrices\n         Knowledge\n                  Verbal: \n                           Vocabulary\n                  Nonverbal:\n                           Picture Absurdities\n                           Procedural Knowledge\n         Quantitative Reasoning\n                  Verbal: \n                           Quantitative Reasoning\n                  Nonverbal:\n                           Quantitative Reasoning\n         Visual-Spatial Processing\n                  Verbal: \n                           Position and Direction\n                  Nonverbal:\n                           Form Board\n                           Form Patterns\n         Working Memory\n                  Verbal: \n                           Memory for Sentences\n                           Last Word\n                  Nonverbal:\n                           Delayed Response\n                           Block Span\n\n• Built on Cattell-Horn-Carroll (CHC) model of intelligence\n\n• Uses a tailored testing procedure (routing tests)\n\n• Routing subtest:\n         Nonverbal Fluid Reasoning\n         Verbal Knowledge\n\n• Co-normed with Bender-Gestalt II"
  },
  {
    "id": "test-2-wais-5",
    "name": "Wechsler Adult Intelligence Scale, Fifth Edition (WAIS-5)",
    "acronym": "WAIS-5",
    "type": "Cognitive/Intelligence",
    "description": "• To assess intellectual ability, cognitive strengths and weaknesses, and general cognitive functioning in adults\n\n• Widely used for clinical diagnosis, educational placement, neuropsychological evaluations, and vocational planning",
    "clinicalUtility": "Author/Key Figure: David Wechsler\n\nAdministration Mode: INDIVIDUAL\n\nProfessional Training Level: LEVEL C\n\nTarget Population Age Range: 16 - 90 years, 11 months\n\nItem Volume Count: Varies, a test-taker only answers a subset tailored to their ability level\n\nCompletion Timeline: 45 minutes for 7 subtests (FSIQ)\n\n60 minutes for 10 primary index subtests\n\nScoring Metrics & Standard Scores:\n• Age-normed Scaled Scores: \n          Mean = 10\n          SD = 3\n\n• Index Scores and FSIQ score: \n          Mean = 100\n          SD = 15",
    "keyScales": [
      "Verbal Comprehension Index (VCI)\nMeasures the ability to access and apply acquired word knowledge, verbal reasoning, and concept formation. \n[High: highly developed vocabulary, strong verbal reasoning, abstract conceptualization, and factual knowledge retrieval | Low: difficulties expressing thoughts verbally, limited language background, or challenges understanding word-based concepts]",
      "Visual Spatial Index (VSI)\nMeasures the ability to evaluate visual details and understand spatial relationships to construct geometric designs. \n[High: advanced non-verbal fluid reasoning, excellent mental rotation skills, and strong visual-motor structural integration | Low: struggles with spatial orientation, poor geometric organization, visual processing deficits, or motor planning issues]",
      "Fluid Reasoning Index (FRI)\nMeasures the ability to detect underlying conceptual relationships among visual objects and use reasoning to solve novel, abstract problems. \n[High: superior inductive and deductive reasoning • excellent capability to solve novel, abstract problems without prior training | Low: difficulty identifying underlying rules or logical relationships in unfamiliar concepts; concrete thinking styles]",
      "Working Memory Index (WMI)\nMeasures the ability to register, maintain, and actively manipulate visual or auditory information in immediate awareness. \n[High: exceptional mental focus, high capacity to hold and actively manipulate auditively or visually presented information | Low: easily distracted, struggles to follow multi-step spoken instructions, or limited short-term mental workspace]",
      "Processing Speed Index (PSI)\nMeasures the speed and accuracy of visual identification, scanning, and rapid decision-making. \n[High: rapid and accurate processing of simple or routine visual details • excellent visual scanning and clerical motor speed | Low: slow mental or motor processing, visual attention fatigue, reflective/perfectionistic decision-making, or fine motor delays]"
    ],
    "phContextTip": "• Structures human intelligence using Cattell-Horn-Carroll (CHC) model\n\n• 7 core subtests for FSIQ under 5 cognitive domains:\n         Verbal Comprehension\n                  Similarities\n                  Vocabulary\n         Visual Spatial Ability\n                  Block Design\n         Fluid Reasoning\n                  Matrix Reasoning\n                  Figure Weights\n         Working Memory\n                  Digit Span\n         Processing Speed\n                  Coding\n\n• Primary Index Scales:\n         Verbal Comprehension\n                  Similarities\n                  Vocabulary\n         Visual Spatial Ability\n                  Block Design\n                  Visual Puzzles\n         Fluid Reasoning\n                  Matrix Reasoning\n                  Figure Weights\n         Working Memory\n                  Digit Sequencing\n                  Running Digits\n         Processing Speed\n                  Coding\n                  Symbol Search\n\n• Most widely used IQ test in the world for adults"
  },
  {
    "id": "test-3-wisc-v",
    "name": "Wechsler Intelligence Scale for Children, Fifth Edition (WISC-V)",
    "acronym": "WISC-V",
    "type": "Cognitive/Intelligence",
    "description": "• Designed to measure the overall intellectual ability of children, as well as specific cognitive domains that impact academic performance and everyday functioning\n\n• Helps identify intellectual disabilities, giftedness, and specific learning strengths or difficulties",
    "clinicalUtility": "Author/Key Figure: David Wechsler\n\nAdministration Mode: INDIVIDUAL\n\nProfessional Training Level: LEVEL C\n\nTarget Population Age Range: 6 - 16 years, 11 months\n\nItem Volume Count: Varies, exact number of items administered changes depending on the child's age, starting points, and performance\n\nCompletion Timeline: 45 - 65 minutes for core subtests\n\n90 minutes or more for additional subtests (for deeper clinical index scores)\n\nScoring Metrics & Standard Scores:\n• Standard Scaled Scores:\n          Mean = 10\n          SD = 3\n\n• Full Scale IQ (FSIQ):\n          Mean = 100\n          SD = 15",
    "keyScales": [
      "Verbal Comprehension Index (VCI)\nMeasures the ability to access and apply acquired word knowledge, verbal reasoning, and concept formation. \n[High: highly developed semantic knowledge, excellent verbal reasoning, strong word retrieval, and superior capacity to understand and express abstract verbal concepts | Low: difficulties comprehending spoken language, limited vocabulary, reduced crystalized knowledge, or problems articulating thoughts logically]",
      "Visual Spatial Index (VSI)\nMeasures the ability to evaluate visual details and understand spatial relationships to construct geometric designs. \n[High: advanced architectural/spatial reasoning • exceptional ability to mentally manipulate 2D and 3D objects, understand visual maps, and analyze visual configurations | Low: challenges processing visual arrays, poor spatial orientation, and difficulties with tasks involving geometry, jigsaw puzzles, or hand-eye coordination]",
      "Fluid Reasoning Index (FRI)\nMeasures the ability to detect underlying conceptual relationships among visual objects and use reasoning to solve novel, abstract problems. \n[High: superior non-verbal problem-solving and inductive logic • easily detects underlying rules, patterns, and relationships in novel, abstract data without prior instruction | Low: difficulties generalizing concepts, recognizing non-verbal patterns, or forming logical conclusions when faced with unfamiliar tasks]",
      "Working Memory Index (WMI)\nMeasures the ability to register, maintain, and actively manipulate visual or auditory information in immediate awareness. \n[High: exceptional dynamic mental workspace • child can hold large amounts of auditory or visual information online while simultaneously transforming or manipulating it | Low: prone to losing track of multi-step instructions, poor mental math skills, high distractibility, and difficulty maintaining focus on multi-layered tasks]",
      "Processing Speed Index (PSI)\nMeasures the speed and accuracy of visual identification, scanning, and rapid decision-making. \n[High: rapid and fluid automatic processing of simple visual information • excellent scanning, sorting, clerical accuracy, and graphomotor speed under time constraints | Low: slower rate of taking in and reacting to visual tasks. Takes significantly longer to copy work, complete simple tests, or process visual cues, which can mimic attention deficits]"
    ],
    "phContextTip": "• Built on Cattell-Horn-Carroll (CHC) model of intelligence\n\n• Consisting of 21 subtests in total (10 primary subtests and 11 complementary / secondary subtests)\n\n• 5 Primary Index Scales:\n         Verbal Comprehension Index\n                  Similarities\n                  Vocabulary\n         Visual Spatial Index\n                  Block Design\n                  Visual Puzzles\n         Fluid Reasoning Index\n                  Matrix Reasoning\n                  Figure Weights\n         Working Memory Index\n                  Digit Span\n                  Picture Span\n         Processing Speed Index\n                  Coding\n                  Symbol Search\n\n• Extra Clinical Measurements:\n→ General Ability Index (GAI) - estimates cognitive aptitude without the heavy penalizing weight of processing speed or working memory\n→ Cognitive Proficiency Index (CPI) - highlights how efficiently a child manages and processes data"
  },
  {
    "id": "test-4-wppsi-iv",
    "name": "Wechsler Preschool and Primary Scale of Intelligence, Fourth Edition (WPPSI-IV)",
    "acronym": "WPPSI-IV",
    "type": "Cognitive/Intelligence",
    "description": "• Designed to measure the cognitive development and overall intellectual functioning of very young children\n\n• Helps identify potential intellectual disabilities, developmental delays, or giftedness, and assists in planning educational and clinical interventions",
    "clinicalUtility": "Author/Key Figure: David Wechsler\n\nAdministration Mode: INDIVIDUAL\n\nProfessional Training Level: LEVEL C\n\nTarget Population Age Range: 2 years, 6 months - 7 years, 7 months\n\nYounger Band:\n2:6 to 3:11\n\nOlder Band:\n4:0 to 7:7\n\nItem Volume Count: Varies, based on the child's age band, the desired composite index scores, and standard basal/ceiling rules\n\nCompletion Timeline: for core subtests\n\nYounger Band:\n30 - 45 minutes\n\nOlder Band:\n45 - 60 minutes\n\nScoring Metrics & Standard Scores:\n• Standard Scaled Scores:\n          Mean = 10\n          SD = 3\n\n• Full Scale IQ (FSIQ):\n          Mean = 100\n          SD = 15",
    "keyScales": [
      "Verbal Comprehension Index (VCI)\nMeasures the ability to access and apply acquired word knowledge, verbal reasoning, and concept formation. \n[High: well-developed semantic knowledge, strong verbal reasoning skills, and a high capacity for early receptive and expressive language | Low: significant difficulty processing spoken language, restricted vocabulary development, or challenges with early verbal concept formation]",
      "Visual Spatial Index (VSI)\nMeasures the ability to evaluate visual details and understand spatial relationships to construct geometric designs. \n[High: advanced capability to visually analyze and synthesize patterns, manipulate geometric shapes, and model 2D layouts into visual spaces | Low: challenges with visual-motor coordination, integrating nonverbal visual stimuli, or executing simple visual puzzles]",
      "Fluid Reasoning Index (FRI)\nMeasures the ability to detect underlying conceptual relationships among visual objects and use reasoning to solve novel, abstract problems. \n[High: exceptional early inductive logic and problem-solving skills • easily recognizes underlying conceptual rules or patterns in visual arrays | Low: difficulties generalizing abstract relationships, categorizing novel visual data, or resolving complex non-verbal matrix problems]",
      "Working Memory Index (WMI)\nMeasures the ability to register, maintain, and actively manipulate visual or auditory information in immediate awareness. \n[High: superior short-term storage and mental manipulation capabilities • child retains auditory or visual information exceptionally well under load | Low: limited mental workspace; easily distracted, highly prone to forgetting multi-step instructions, or struggles to hold simple information online]",
      "Processing Speed Index (PSI)\nMeasures the speed and accuracy of visual identification, scanning, and rapid decision-making. \n[High: rapid, fluid automatic scanning and identification of simple visual images with highly precise early graphomotor output | Low: sluggish visual scanning, low clerical attention, or vulnerabilities in fine-motor precision, which slows down execution speed on basic tasks]"
    ],
    "phContextTip": "• 15 subtests in total\n\n• Primary index scales are determined by the child's age:\n         2:6 to 3:11: \n                  Verbal Comprehension Index\n                  Visual Spatial Index\n                  Working Memory Index\n         4:0 to 7:7:\n                  Verbal Comprehension Index\n                  Visual Spatial Index\n                  Fluid Reasoning Index\n                  Working Memory Index\n                  Processing Speed Index\n\n• Extra Clinical Measurements:\n→ General Ability Index (GAI)\n→ Vocabulary Acquisition Index (VAI)\n→ Nonverbal Index (NVI) - ideal for evaluating children with expressive language disorders\n\n• Gold standard for early childhood cognitive assessment"
  },
  {
    "id": "test-5-rpm",
    "name": "Raven's Progressive Matrices (RPM)",
    "acronym": "RPM",
    "type": "Cognitive/Intelligence",
    "description": "• Used as a nonverbal estimate of fluid intelligence (Gf) and general intelligence (g)\n\n• Widely used measure of abstract reasoning and analytical ability in novel situations devoid of sociocultural influences",
    "clinicalUtility": "Author/Key Figure: John C. Raven\n\nAdministration Mode: CAN BE BOTH\n\nProfessional Training Level: LEVEL B\n\nTarget Population Age Range: 6 - 80 years\n\nItem Volume Count: Varies, depending on the version administered\n\nCompletion Timeline: Untimed\n\nCPM: 15 - 30 minutes\nSPM: 20 - 45 minutes\nAPM: 40 - 60 minutes\n\nScoring Metrics & Standard Scores:\n• Percentile Rank using age-appropriate norms",
    "keyScales": [
      "Fluid Intelligence (Gf)\nNon-verbal abstract reasoning and the capacity to solve novel problems."
    ],
    "phContextTip": "• Strong predictive validity for academic and occupational success\n\n• Minimal cultural and linguistic bias\n\n• Interpretation must consider the test-taker's age, educational background, and testing conditions\n\n• One of the instruments most highly sensitive to the Flynn Effect\n\n• Test items are presented in graded levels of difficulty\n\n• IQ Equivalent\n         Superior/Gifted: ≥130\n         Below-average: ≤79"
  },
  {
    "id": "test-6-spm",
    "name": "Standard Progressive Matrices (SPM)",
    "acronym": "SPM",
    "type": "Cognitive/Intelligence",
    "description": "• Designed to measure non-verbal, abstract reasoning capabilities and general fluid intelligence (Gf) for general populations",
    "clinicalUtility": "Author/Key Figure: John C. Raven\n\nAdministration Mode: CAN BE BOTH\n\nProfessional Training Level: LEVEL B\n\nTarget Population Age Range: 6 - 16, 17 years\n\nItem Volume Count: 60 problems (5 sets of 12)\n\nCompletion Timeline: Untimed\n\n20 - 45 minutes\n\nScoring Metrics & Standard Scores:\n• Percentile Rank using age-appropriate norms",
    "keyScales": [
      "Fluid Intelligence (Gf)\nNon-verbal abstract reasoning and the capacity to solve novel problems."
    ],
    "phContextTip": "• Usually used as part of a battery of diagnostic tests, often with the Mill Hill Vocabulary Scales\n\n• Part of a series of 3 tests (Raven's Progressive Matrices) for persons of varying ages and/or abilities, all consisting of the same kind of nonverbal reasoning problems\n\n• Considered an \"average\"-level test for the general population\n\n• Most widely used and researched version of Raven's matrices\n\n• Total Percentile Rank\n         High: 95th+ percentile\n         Low: Below 25th percentile"
  },
  {
    "id": "test-7-apm",
    "name": "Advanced Progressive Matrices (APM)",
    "acronym": "APM",
    "type": "Cognitive/Intelligence",
    "description": "• Explicitly designed to measure non-verbal abstract reasoning and general fluid intelligence (Gf) in individuals with above-average intellectual capacity\n\n• Serves to effectively differentiate high-potential individuals and prevent the ceiling effect found on standard intelligence scales",
    "clinicalUtility": "Author/Key Figure: John C. Raven\n\nAdministration Mode: CAN BE BOTH\n\nProfessional Training Level: LEVEL B\n\nTarget Population Age Range: 12 - 16, 17+ years\n\nItem Volume Count: 48 items\n\nSet I: 12\nSet II: 36\n\nCompletion Timeline: Untimed\n\n40 - 60 minutes\n\nScoring Metrics & Standard Scores:\n• Percentile Rank using age-appropriate norms",
    "keyScales": [
      "Fluid Intelligence (Gf)\nNon-verbal abstract reasoning and the capacity to solve novel problems."
    ],
    "phContextTip": "• Widely considered the gold standard for testing technical roles, engineers, IT architects, senior executives, and postgraduate academic applicants\n\n• Provides “Difficult” level test that spreads scores of the top 20% of the population\n\n• APM Set II Raw Score / Percentile\n         High: ≥28/36 raw score"
  },
  {
    "id": "test-8-cfit",
    "name": "Culture Fair Intelligence Test (CFIT)",
    "acronym": "CFIT",
    "type": "Cognitive/Intelligence",
    "description": "• Developed to be a measure of fluid intelligence (Gf) without cultural biases",
    "clinicalUtility": "Author/Key Figure: Raymond B. Cattell\n\nAdministration Mode: CAN BE BOTH\n\nProfessional Training Level: LEVEL B\n\nTarget Population Age Range: 4+ years\n\nScale 1:\n4 - 8 years + mentally handicapped individuals\n\nScale 2:\n8 - 13 years + average adults\n\nScale 3:\nPeople of above-average intelligence\n\nItem Volume Count: -\n\nCompletion Timeline: 2.5 - 4 minutes per subtest\n\nSeries:\n3 minutes\n\nClassifications:\n4 minutes\n\nMatrices:\n3 minutes\n\nTopology:\n2.5 minutes\n\nScoring Metrics & Standard Scores:\n• Standardized IQ scores using age-appropriate norms",
    "keyScales": [
      "Series\nAbility to track linear, sequential logic and predict progressive graphical changes. \n[High: excellent sequential tracking • superior capacity to understand how elements change over continuous time or space | Low: struggles with trend analysis • difficulty identifying the logical progression of shapes or systems]",
      "Classifications\nAbility to differentiate structural properties and identify non-verbal visual anomalies. \n[High: advanced sorting and categorization • exceptional capacity to analyze complex visual data points, isolate subtle rules, and immediately pick out anomalies or mismatched visual structures | Low: poor critical differentiation • difficulty discerning overlapping categories or sorting objects by their core abstract attributes]",
      "Matrices\nAbility to analyze overlapping, multi-variable geometric relationships. \n[High: strong multi-variable analysis • outstanding capability to construct analogies and evaluate multi-directional layout changes | Low: failure in multi-dimensional logic • inability to hold multiple intersecting rules in short-term storage]",
      "Conditions (Topology)\nAbility to comprehend and apply abstract spatial rules across intersecting geometric boundaries. \n[High: exceptional abstract rule application • superior capacity to recognize hidden relationships | Low: deficits in relational geometry • extreme difficulty capturing abstract situational rules or applying spatial constraints when visual elements are rotated, rearranged, or modified]"
    ],
    "phContextTip": "• Grounded in Cattell's theory of fluid and crystallized intelligence\n\n• Aims to measure cognitive potential rather than learned abilities\n\n• Scales 2 and 3 each have two parallel forms (A and B), which can be alternately used for retesting\n\n• Scale 1 - 8 subtests\n\n• Scales 2 & 3 - 4 subtests\n\n• Gifted: IQ ≥ 120+"
  },
  {
    "id": "test-9-pnlt",
    "name": "Purdue Non-language Test (PNLT)",
    "acronym": "PNLT",
    "type": "Cognitive/Intelligence",
    "description": "• To measure general mental ability in a \"culture fair\" manner",
    "clinicalUtility": "Author/Key Figure: Joseph Tiffin\n• Alin Grubner\n• Kay Inaba\n\nAdministration Mode: CAN BE BOTH\n\nProfessional Training Level: LEVEL B\n\nTarget Population Age Range: 13+ years\n\nItem Volume Count: 48\n\nCompletion Timeline: 25 minutes\n\nScoring Metrics & Standard Scores:\nRaw Scores to percentiles / standard scores using norm tables",
    "keyScales": [
      "General assessment guidelines only"
    ],
    "phContextTip": "• Consists of 2 parallel forms: A & B\n\n• Particularly useful for populations that cannot be fairly assessed by language-based tests (e.g., deaf-mute populations, non-native speakers, those with limited formal education)"
  },
  {
    "id": "test-10-pkp",
    "name": "Panukat ng Katalinuhang Pilipino (PKP)",
    "acronym": "PKP",
    "type": "Cognitive/Intelligence",
    "description": "• To measure the mental ability of a Filipino adult\r\n\r\n• Basis for identifying needs that will enhance the learning process\r\n\n• Utilized as predictors for occupational achievement\r\n\n• For undertaking proper planning and implementation of treatment\r\nprograms\r\n\n• For vocational rehabilitation and counseling purposes",
    "clinicalUtility": "Author/Key Figure: Aurora R. Palacio\n\nAdministration Mode: CAN BE BOTH\n\nProfessional Training Level: LEVEL B\n\nTarget Population Age Range: 16+ years\n\nItem Volume Count: 135\n\nVS: 30\n\nAS: 30\n\nNAS: 25\n\nNVS: 50\n\nCompletion Timeline: 52 minutes\n\nVS: 6\n\nAS: 6\n\nNAS: 20\n\nNVS: 20\n\nScoring Metrics & Standard Scores:\n• Raw scores -> Standard Scores -> Composite Intelligence Scores\n\n• Standard Scaled Scores:\n          Mean = 50\n          SD = 10",
    "keyScales": [
      "Crystallized Intelligence Score (CIS)\nDerived from the sum of Verbal Subtests: Talasalitaan, Ugnayan, and Kakayahan sa mga Bilang. \n[High: advanced verbal & learned capabilities | Low: limited verbal framework]",
      "Fluid Intelligence Score (FIS)\nDerived exclusively from the Non-Verbal subtest: Isinalarawang Problema. \n[High: excellent abstract & logical thinking | Low: impaired spatial logic]",
      "General Intelligence Score (GIS)\nThe final global IQ proxy derived from combining CIS + FIS. \n[High: high general intelligence in the Filipino context | Low: below average overall cognitive functioning]",
      "SPECIFIC SUBTESTS",
      "Talasalitaan (Vocabulary / VS)\nVerbal knowledge and comprehension. \n[High: strong verbal intelligence • rich vocabulary in Filipino language context | Low: limited vocabulary • possible limited verbal development]",
      "Ugnayan (Analogy / AS)\nVerbal reasoning using analogical relationships between concepts. \n[High: high abstract verbal reasoning • ability to see conceptual relationships | Low: difficulty forming conceptual connections • weaker reasoning]",
      "Kakayahan sa mga Bilang\n(Numerical Ability / NAS)\nNumerical reasoning and arithmetic problem-solving. \n[High: strong quantitative aptitude • excellent for STEM and business fields | Low: difficulty with quantitative tasks • may need additional math support]",
      "Isinalarawang Problema\n(Non-Verbal Ability / NVS)\nNonverbal reasoning using visual patterns. \n[High: strong visual-spatial and nonverbal reasoning | Low: below-average nonverbal reasoning]"
    ],
    "phContextTip": "• 4 Specific Subtests:\n         Talasalitaan (VS)\n         Ugnayan (AS)\n         Kakayahan sa mga Bilang (NAS)\n         Isinalarawang Problema (NVS)\n\n• 3 Primary Global Composite Scores:\n         Crystallized Intelligence Score\n         Fluid Intelligence Score\n         General Intelligence Score\n\n• Validated concurrently against Cattell’s CFIT Scale 3 and academic grades"
  },
  {
    "id": "test-11-dat",
    "name": "Differential Aptitude Tests (DAT)",
    "acronym": "DAT",
    "type": "Cognitive/Intelligence",
    "description": "• Designed to measure multiple, separate, specific mental aptitudes to identify an individual's unique cognitive strengths and weaknesses\n\n• Predominantly used for educational tracking, vocational guidance, career counseling, and corporate personnel selection/placement",
    "clinicalUtility": "Author/Key Figure: George K. Bennett\n• Harold G. Seashore\n• Alexander G. Wesman\n\nAdministration Mode: CAN BE BOTH\n\nProfessional Training Level: LEVEL B\n\nTarget Population Age Range: Grade 7 -12 and adults\n\nLevel 1:\nGrades 7–9 and comparable adults\n\nLevel 2:\nGrades 10–12 and comparable adults\n\nItem Volume Count: Varies by subtest\n\nApproximately 254 items total for the full battery\n\nCompletion Timeline: 2 hours, 23 minutes for complete battery\n\n6 - 20 minutes per test\n\nScoring Metrics & Standard Scores:\n• Percentile Ranks or Standard Scores (Stanines/T-scores)",
    "keyScales": [
      "Scholastic Aptitude Index\nCombines verbal and numerical capacities. \n[High: high academic / intellectual potential • strong predictor of scholastic success | Low: limited educational readiness]",
      "SPECIFIC DOMAINS",
      "Verbal Reasoning (VR)\nMeasures the ability of a student to see relationships among words. \n[High: strong verbal intelligence • suited for law, journalism, education | Low: limited verbal reasoning • language-based tasks may be challenging]",
      "Numerical Ability (NA)\nMeasures the ability to perform mathematical reasoning tasks. \n[High: strong quantitative ability • suited for finance, engineering | Low: difficulty with numbers • may need remediation in math]",
      "Abstract Reasoning (AR)\nAssesses how well individuals can reason geometric shapes or design. \n[High: strong abstract thinking • good potential for tech and science | Low: below-average nonverbal reasoning]",
      "Perceptual Speed and Accuracy (PSA)\nMeasures the ability to compare and mark written lists quickly and accurately. \n[High: excellent clerical speed • suited for data entry, office tasks | Low: slow / inaccurate visual scanning]",
      "Mechanical Reasoning (MR)\nMeasures the ability to understand basic mechanical principles of machinery, tools, and motion. \n[High: strong technical aptitude • suited for engineering, trades | Low: limited mechanical understanding]",
      "Space Relations (SR)\nMeasures the ability to visualize a 3D object from a 2D pattern and to visualize how this object would look if rotated in space. \n[High: strong spatial visualization • suited for architecture, design | Low: difficulty with spatial manipulation tasks]",
      "Spelling (SP)\nMeasures how well the student can spell common English words. \n[High: high language accuracy • important for writing, editing roles | Low: poor spelling • may affect written communication]",
      "Language Usage (LU)\nMeasures the ability to detect errors in grammar, punctuation, and capitalization. \n[High: strong written language skills | Low: difficulty with language mechanics]"
    ],
    "phContextTip": "• Separate scoring norms are available for individual tests in the battery\n\n• Separate tests included:\n         Career Interest Inventory\n         Verbal Reasoning\n         Numerical Reasoning\n         Abstract Reasoning\n         Perceptual Speed and Accuracy\n         Mechanical Reasoning\n         Space Relations\n         Spelling\n         Language Usage\n\n• An overall performance indicator is derived through the Scholastic Aptitude Index (VR + NA)\n\n• High: ≥ 75th Percentile\n• Low: ≤ 24th Percentile\n\n• One of the most widely used multiple-aptitude batteries"
  },
  {
    "id": "test-12-tma",
    "name": "Thurstone Test of Mental Alertness (TMA)",
    "acronym": "TMA",
    "type": "Cognitive/Intelligence",
    "description": "• Designed to measure an individual's capacity to acquire new knowledge, learn rapidly, adjust to change, and think flexibly\n\n• Evaluates general mental alertness and cognitive ability required in commercial, industrial, and educational positions\n\n• Can be used by employers to help make selection, placement, and evaluation decisions",
    "clinicalUtility": "Author/Key Figure: L. L. Thurstone\n• Thelma Gwinn Thurstone\n\nAdministration Mode: CAN BE BOTH\n\nProfessional Training Level: LEVEL B\n\nTarget Population Age Range: adolescents and adults\n\nItem Volume Count: 126\n\nCompletion Timeline: 20 minutes\n\nScoring Metrics & Standard Scores:\n• Percentile bell curve (norm-referenced scoring)",
    "keyScales": [
      "Quantitative (Q)\nMeasured by Arithmetic and Number Series problems, short math word problems requiring numerical reasoning and identifying the pattern in a sequence of numbers. \n[High: strong vocabulary, word comprehension, and language-based reasoning • likely to excel in roles requiring communication, reading comprehension, and verbal analysis | Low: limited verbal fluency • may struggle with language-heavy tasks, instructions, or written communication in the workplace]",
      "Linguistic (L)\nMeasured by Same-Opposite word meanings and Definitions items, choosing a word that is a synonym or antonym of a given word and identifying a word from its description (first-letter clues given). \n[High: strong numerical reasoning • ability to analyze data, identify patterns, and solve math-based problems quickly and accurately | Low: difficulty with numbers, patterns, and numerical problem-solving • may be less suited for data-driven or finance-related roles]",
      "OVERALL",
      "Total (T)\nDerived from 4 question types under the 2 subscales. \n[High: reflects the ability to respond correctly and quickly to both verbal and quantitative items | Low: suggests limited general cognitive agility]"
    ],
    "phContextTip": "• Offers 2 comparable versions (Form A and Form B)\n\n• 2 Subscales:\n         Quantitative\n                  Arithmetic\n                  Number Series\n         Linguistic\n                  Same-Opposite\n                  Definitions\n\n• One of the oldest and most classic tests of cognitive ability\n\n• A power and speed combined\n\n• SRA Verbal Form - shorter version"
  },
  {
    "id": "test-13-wpt-r",
    "name": "Wonderlic Cognitive Ability Tests / Wonderlic Personnel Test (WPT-R)",
    "acronym": "WPT-R",
    "type": "Cognitive/Intelligence",
    "description": "• Brief pre-employment cognitive ability screening test measuring general intelligence, problem-solving skills, and learning potential for hiring decisions across a wide range of jobs",
    "clinicalUtility": "Author/Key Figure: Eldon F. Wonderlic\n\nAdministration Mode: CAN BE BOTH\n\nProfessional Training Level: LEVEL B\n\nTarget Population Age Range: adults (primarily working-age)\n\nItem Volume Count: 50\n\nCompletion Timeline: 12 minutes\n\nScoring Metrics & Standard Scores:\n• Raw score ompared against occupational benchmark scores\n         Mean=20–21\n         SD=7",
    "keyScales": [
      "General assessment guidelines only"
    ],
    "phContextTip": "• WPT-Q (Quick) - shorter version\n\n• High raw score: 28+\n• Low raw score: ≤10\n• Top 1% cognitive ability: 40+\n\n• One of the most widely administered pre-employment tests worldwide\n\n• Available in 12 languages\n\n• Different norms exist for various occupational groups"
  },
  {
    "id": "test-14-wcta",
    "name": "Watson-Glaser Critical Thinking Appraisal",
    "acronym": "WCTA",
    "type": "Cognitive/Intelligence",
    "description": "• Assess critical thinking ability across five cognitive dimensions\n\n• Used for selection of managers, legal professionals, senior leaders, and in educational placement where high-level reasoning is required",
    "clinicalUtility": "Author/Key Figure: TalentLens (Pearson)\n• Original: Goodwin Watson and Edward M. Glaser\n\nAdministration Mode: CAN BE BOTH\n\nProfessional Training Level: LEVEL B\n\nTarget Population Age Range: adults (primarily professionals and college students and above)\n\nItem Volume Count: 40\n\nCompletion Timeline: 30 - 40 minutes\n\nScoring Metrics & Standard Scores:\n• Raw score per subscale and total score compared against 40+ norm groups (by industry/occupation)",
    "keyScales": [
      "Total Score\nOverall critical thinking ability composite. \n[High: superior critical thinking • strong candidate for senior, legal, analytical roles | Low: limited critical reasoning • better suited for roles requiring concrete/routine thinking]",
      "SUBSCALES",
      "Drawing Inferences\nRating the probability of the truth of inferences based on the information given. \n[High: carefully distinguishes between sound and unsound inferences • avoids jumping to conclusions | Low: over-accepts or over-rejects inferences • difficulty evaluating evidence quality]",
      "Recognising Assumptions\nIdentifying unstated assumptions or presuppositions underlying given statements. \n[High: accurately identifies unstated assumptions • critical of presuppositions | Low: unaware of implicit assumptions • accepts all premises at face value]",
      "Deducing\nDetermining whether conclusions follow logically from given information/data. \n[High: strong formal logical reasoning • understands necessity vs. possibility | Low: draws conclusions beyond what is logically justified]",
      "Interpreting\nWeighing the evidence and deciding if generalizations or conclusions based on data are warranted. \n[High: accurately interprets data • draws only warranted conclusions from evidence | Low: overgeneralizes or undergeneralizes from available data]",
      "Evaluating Arguments\nEvaluating the strength and relevance of arguments with respect to a particular question or issue. \n[High: objectively assesses argument strength • not influenced by personal bias | Low: cannot separate relevant from irrelevant arguments • emotionally biased reasoning]"
    ],
    "phContextTip": "• One of the oldest and most widely used critical thinking measures since 1951"
  },
  {
    "id": "test-15-fit",
    "name": "Flanagan Industrial Tests (FIT)",
    "acronym": "FIT",
    "type": "Cognitive/Intelligence",
    "description": "• Personnel selection, placement, reassignment, and vocational counseling for industrial, technical, supervisory, and clerical positions\n\n• Each of 18 tests measures a distinct job-relevant ability",
    "clinicalUtility": "Author/Key Figure: John C. Flanagan\n\nAdministration Mode: CAN BE BOTH\n\nProfessional Training Level: LEVEL B\n\nTarget Population Age Range: adults (working-age applicants and employees)\n\nItem Volume Count: 18 separate tests (booklets), each varying in item count\n\nCompletion Timeline: 5 - 15 minutes per test\n\nScoring Metrics & Standard Scores:\n• Raw score converted to percentile norms based on 40+ job classifications",
    "keyScales": [
      "Arithmetic\nAdd, subtract, multiply, divide accurately. \n[High: strong computational accuracy • suited for accounting/clerical | Low: poor numerical computation skills]",
      "Assembly\nVisualize how parts fit together as a whole. \n[High: strong spatial assembly ability • suited for manufacturing/mechanical work | Low: difficulty with spatial visualization of parts]",
      "Coordination\nHand-arm control through mazes. \n[High: strong fine motor coordination • suited for precision work | Low: poor motor control • may not suit precision tasks]",
      "Electronics\nUnderstand electrical/electronic principles. \n[High: strong technical electronics knowledge | Low: weak knowledge of electrical principles]",
      "Mechanics\nUnderstand mechanical principles and analyze movements. \n[High: excellent mechanical reasoning • suited for trades, engineering | Low: limited mechanical understanding]",
      "Ingenuity\nCreative problem-solving ability. \n[High: high creative and innovative thinking | Low: low creative/innovative problem-solving]",
      "Inspection\nDetect imperfections in object illustrations. \n[High: excellent visual quality control ability | Low: poor visual detail detection]",
      "Vocabulary\nWord knowledge relevant to job performance. \n[High: strong verbal comprehension | Low: limited vocabulary • may affect job communication]",
      "Memory\nRecall of paired terms after brief study period. \n[High: excellent associative memory good for training/learning tasks | Low: poor short-term associative memory]",
      "Planning\nForesight in arranging steps to complete a task. \n[High: excellent planning and organizational ability | Low: poor planning and organizational thinking]"
    ],
    "phContextTip": "• 18 Distinct Job-Relevant Aptitudes:\n         Arithmetic\n         Assembly\n         Components\n         Coordination\n         Electronics\n         Expression\n         Ingenuity\n         Inspection\n         Judgment & Comprehension\n         Mathematics & Reasoning\n         Vocabulary\n         Mechanics\n         Memory\n         Patterns\n         Planning\n         Precision\n         Scales\n         Tables\n\n• Each test is either Form A or Form AA"
  },
  {
    "id": "test-16-pact",
    "name": "Philippine Aptitude Classification Test (PACT)",
    "acronym": "PACT",
    "type": "Cognitive/Intelligence",
    "description": "• Identify and classify Filipino students' specific abilities for educational and vocational guidance\n\nHelp guide post-secondary course selection by measuring aptitudes relevant to various college and vocational programs",
    "clinicalUtility": "Author/Key Figure: Center for Educational Measurement, Inc. (CEM), Philippines\n\nAdministration Mode: CAN BE BOTH\n\nProfessional Training Level: LEVEL B\n\nTarget Population Age Range: Grade 9 to 1st year college students (approximately 14–18 years)\n\nItem Volume Count: 240 items, 18 subtests\n\nPart 1\n(speed tests):\n30\n\nPart 2\n(power tests):\n210\n\nCompletion Timeline: 1 hour, 49 minutes for whole test\n\nPart 1:\n4 minutes\n\nPart 2:\n1 hours, 45 minutes\n\nScoring Metrics & Standard Scores:\n• Raw scores per subtest\n\n• 8 aptitude factor scores derived through factor analysis\n\n• Percentile scores and quality indices reported at individual and group levels",
    "keyScales": [
      "Verbal Aptitude\nVerbal reasoning, comprehension, and expression in English. \n[High: suited for law, education, communication, social sciences | Low: difficulty with verbal comprehension • English-language challenges]",
      "Numerical Aptitude\nMathematical and numerical reasoning ability. \n[High: suited for engineering, accounting, economics, sciences | Low: difficulty with quantitative coursework]",
      "Abstract Reasoning\nNonverbal/logical reasoning with abstract patterns. \n[High: strong general reasoning • important for STEM fields | Low: below-average abstract reasoning ability]",
      "Spatial Aptitude\n3D visualization and mental rotation of objects. \n[High: suited for architecture, fine arts, engineering, design | Low: poor spatial visualization ability]",
      "Mechanical Aptitude\nUnderstanding of mechanical principles. \n[High: suited for engineering, industrial technology | Low: limited mechanical conceptual understanding]",
      "Clerical Aptitude\nSpeed and accuracy in clerical-type tasks. \n[High: suited for administration, data management, business | Low: slow/inaccurate in clerical-type work]",
      "Language Usage\nCorrect use of English grammar, spelling, and language structure. \n[High: strong language mechanics • suited for writing, editing | Low: poor language usage skills]",
      "Scientific Aptitude\nAptitude for understanding scientific concepts and methods. \n[High: suited for sciences, healthcare, research | Low: limited scientific reasoning]"
    ],
    "phContextTip": "• 8 Aptitude Factors from 18 subtests: \n         Verbal Aptitude\n         Numerical Aptitude\n         Abstract Reasoning\n         Spatial Aptitude\n         Mechanical Aptitude\n         Clerical Aptitude\n         Language Usage\n         Scientific Aptitude\n\n• Most widely used aptitude battery for high school guidance in the Philippines"
  },
  {
    "id": "test-17-bpi-ii",
    "name": "Basic Personality Inventory - II (BPI-II)",
    "acronym": "BPI-II",
    "type": "Objective Personality",
    "description": "• Multiphasic self-report inventory assessing personality dimensions related to psychopathology and psychosocial adjustment\n\n• Identifies sources of maladjustment and personal strengths in both clinical and non-clinical populations",
    "clinicalUtility": "Author/Key Figure: Douglas N. Jackson\n\nAdministration Mode: CAN BE BOTH\n\nProfessional Training Level: LEVEL C\n\nTarget Population Age Range: 12+ years\n\nItem Volume Count: 240 items, 20 per scale\n\nCompletion Timeline: 30 - 40 minutes\n\nScoring Metrics & Standard Scores:\n• Raw scores per scale converted to T-scores\n         Mean = 50\n         SD = 10",
    "keyScales": [
      "Hypochondriasis (HYP)\nExcessive concern about health, frequent somatic complaints. \n[High: preoccupied with physical symptoms • possibly hypochondriacal | Low: not overly concerned with health matters]",
      "Depression (DEP)\nSadness, hopelessness, and loss of interest in activities. \n[High: significant depressive symptoms • hopelessness | Low: minimal depressive symptoms • generally content]",
      "Denial (DEN)\nTendency to deny psychological problems or present overly positive self-image. \n[High: excessive denial of personal problems • socially desirable responding | Low: acknowledges personal difficulties • possibly self-critical]",
      "Interpersonal Problems (IPS)\nDifficulty relating to others, interpersonal conflict. \n[High: significant relational difficulties • conflict-prone | Low: generally gets along well with others]",
      "Alienation (ALN)\nFeelings of estrangement and social isolation. \n[High: feels misunderstood and alienated from others | Low: feels connected and understood by others]",
      "Persecutory Ideas (PID)\nParanoid thinking; beliefs of being persecuted. \n[High: paranoid ideation • distrust of others | Low: trusting • no paranoid tendencies]",
      "Anxiety (AXY)\nTension, worry, and anxious affect. \n[High: high anxiety • nervousness and worry | Low: relaxed and calm • low anxiety]",
      "Thinking Disorder (THD)\nConfused or disorganized thinking patterns. \n[High: disorganized thinking • possible psychotic features | Low: clear, organized thinking]",
      "Impulse Expression (IME)\nPoor self-control, acting out and impulsive behavior. \n[High: impulsive • poor behavioral control | Low: good self-control and behavioral regulation]",
      "Social Introversion (SOI)\nWithdrawal from social interaction, shyness. \n[High: very introverted • socially withdrawn and isolated | Low: highly extroverted • socially engaged]",
      "Self-Depreciation (SDP)\nNegative self-evaluation, low self-esteem. \n[High: very low self-worth • self-criticism | Low: positive self-regard and self-confidence]",
      "Deviation (DEV)\nUnusual behaviors and critical maladjustment indicators. \n[High: significant psychosocial deviance • clinical concern | Low: no unusual or deviant behaviors endorsed]"
    ],
    "phContextTip": "• 12 scales:\n         Hypochondriasis\n         Depression\n         Denial\n         Interpersonal Problems\n         Alienation\n         Persecutory Ideas\n         Anxiety\n         Thinking Disorder\n         Impulse Expression\n         Social Introversion\n         Self-Depreciation\n         Deviation\n\n• Scale Clusters:\n         A. Cognitive Style and Infrequency\n                  1. Denial\n                  2. Deviation\n         B. Personal Cognitive Adjustment\n                  1. Persecutory Ideation\n                  2. Thinking Disorder\n         C. Personal Emotional Adjustment\n                  1. Depression\n                  2. Anxiety\n                  3. Hypochondriasis\n         D. Social and Self Perception\n                  1. Self-Depreciation\n                  2. Social Introversion\n         E. Antisocial Orientation\n                  1. Interpersonal Problems\n                  2. Alienation\n                  3. Impulse Expression\n\n• Designed to avoid stigmatizing diagnostic labels while preserving clinical accuracy\n\n• Correlates significantly with MMPI scales\n\n• Sensitive to the tendency of “fake-good” and “fake-bad” terms\n\n• High: T ≥ 65\n• Low: T ≤ 40"
  },
  {
    "id": "test-18-mbti",
    "name": "Myers-Briggs Type Indicator (MBTI)",
    "acronym": "MBTI",
    "type": "Objective Personality",
    "description": "• Personality type assessment based on Jungian theory\n\n• Widely used for understanding personality differences in the general population",
    "clinicalUtility": "Author/Key Figure: Isabel Briggs Myers\n\nAdministration Mode: CAN BE BOTH\n\nProfessional Training Level: LEVEL B\n\nTarget Population Age Range: 13+ years\n\nItem Volume Count: 93\n\nCompletion Timeline: No time limit\n\nScoring Metrics & Standard Scores:\n• Dichotomous scoring on 4 preference dimensions\n\n• No 'high' or 'low' scores — identifies preference direction",
    "keyScales": [
      "E vs. I (Energy Direction)\nHow one directs and receives energy. \n[High: Extraversion (E) • energized by external world • sociable, action-oriented | Low: Introversion (I) • energized by inner world • reflective, private]",
      "S vs. N (Information Gathering)\nHow one perceives and processes information. \n[High: Sensing (S) • focuses on concrete, present facts and details • practical | Low: Intuition (N) • focuses on patterns, meanings, future possibilities • innovative]",
      "T vs. F (Decision Making)\nHow one makes decisions. \n[High: Thinking (T) • decisions based on logic, objectivity, and principles | Low: Feeling (F) • decisions based on values, harmony, and impact on people]",
      "J vs. P (Lifestyle Orientation)\nHow one approaches the external world. \n[High: Judging (J) • prefers structure, planning, decisiveness, closure | Low: Perceiving (P) • prefers flexibility, spontaneity, openness to new info]"
    ],
    "phContextTip": "• 4 Preference Pairs / Dimensions:\n         Energy Focus:\n                  Extraversion vs. Introversion\n         Information Processing:\n                  Sensing vs. Intuition\n         Decision Making:\n                  Thinking vs. Feeling\n         Lifestyle Approach:\n                  Judging vs. Perceiving\n\n• Describes personality type preferences, not traits on a continuum\n\n• Each type is then listed by its 4-letter code"
  },
  {
    "id": "test-19-epps",
    "name": "Edwards Personal Preference Schedule (EPPS)",
    "acronym": "EPPS",
    "type": "Objective Personality",
    "description": "• Measure the relative strength of 15 personality needs/motives derived from Henry Murray's need theory\n\n• Minimize social desirability bias using forced-choice format\n\n• Used in counseling, educational, and research settings",
    "clinicalUtility": "Author/Key Figure: Allen L. Edwards\n\nAdministration Mode: CAN BE BOTH\n\nProfessional Training Level: LEVEL B\n\nTarget Population Age Range: 16 - 85 years\n\nItem Volume Count: 225 paired statements (210 content pairs + 15 consistency pairs)\n\nCompletion Timeline: 45 minutes\n\nScoring Metrics & Standard Scores:\n• Ipsative / forced-choice scoring",
    "keyScales": [
      "Achievement (ach)\nNeed to accomplish tasks well and excel. \n[High: highly motivated • achievement-driven • works hard to succeed | Low: low motivation to excel • unconcerned with performance]",
      "Deference (def)\nNeed to follow/defer to others and conform to customs. \n[High: highly compliant and deferential to authority | Low: independent • resistant to conventional expectations]",
      "Order (ord)\nNeed to plan, organize, and be neat. \n[High: very organized and methodical | Low: disorganized • low need for structure]",
      "Exhibition (exh)\nNeed to be the center of attention. \n[High: highly attention-seeking • dramatic | Low: prefers anonymity • avoids being center stage]",
      "Autonomy (aut)\nNeed to be free from external constraints. \n[High: highly independent • resists authority | Low: comfortable with external direction and constraints]",
      "Affiliation (aff)\nNeed for friendly social relationships. \n[High: strong need for social connection and group membership | Low: low sociability • prefers working alone]",
      "Intraception (int)\nNeed to understand feelings and motives of others. \n[High: psychologically minded • empathic and insightful | Low: not interested in psychological analysis of others]",
      "Succorance (suc)\nNeed to receive support, sympathy, and help from others. \n[High: seeks support frequently • dependency tendencies | Low: self-sufficient • rarely seeks help]",
      "Dominance (dom)\nNeed to lead, influence, and direct others. \n[High: assertive, leadership-oriented, persuasive | Low: avoids leadership • follows rather than leads]",
      "Abasement (aba)\nNeed to accept blame, feel guilty, or submit to others. \n[High: self-critical • high guilt • possibly low self-esteem | Low: does not accept unnecessary blame • confident]",
      "Nurturance (nur)\nNeed to care for and support others. \n[High: highly caring and altruistic | Low: low caregiving orientation]",
      "Change (chg)\nNeed for novelty, variety, and new experiences. \n[High: seeks variety and change • adventurous | Low: prefers routine and predictability]",
      "Endurance (end)\nNeed to persist at tasks, work hard consistently. \n[High: high work persistence and determination | Low: gives up easily • low task persistence]",
      "Heterosexuality (het)\nDegree of interest in the opposite sex and romantic relationships. \n[High: hgh interest in romantic/heterosexual relationships | Low: low stated interest in heterosexual relationships]",
      "Aggression (agg)\nNeed to criticize, attack, or oppose others. \n[High: high hostility and aggressive expression | Low: avoids confrontation • non-aggressive]"
    ],
    "phContextTip": "• 15 psychological needs:\n         Achievement\n         Deference\n         Order\n         Exhibition\n         Autonomy\n         Affiliation\n         Intraception\n         Succorance\n         Dominance\n         Abasement\n         Nurturance\n         Change\n         Endurance\n         Heterosexuality\n         Aggression\n\n• Ipsative scores measure relative strength of needs within an individual, NOT absolute levels\n\n• EPPS has used the last 15 items to offer the candidate the same item twice, using the results to calculate a consistency score. The results will be considered valid if the consistency checks for more than 9 out of 15 paired items."
  },
  {
    "id": "test-20-16pf",
    "name": "Sixteen Personality Factor Questionnaire (16PF)",
    "acronym": "16PF",
    "type": "Objective Personality",
    "description": "• Comprehensive assessment of normal adult personality through 16 primary factors and 5 global factors\n\n• Used in clinical, counseling, organizational, and research settings",
    "clinicalUtility": "Author/Key Figure: R.B. Cattell\n\nAdministration Mode: CAN BE BOTH\n\nProfessional Training Level: LEVEL B\n\nTarget Population Age Range: 16+ years\n\nItem Volume Count: 185\n\nCompletion Timeline: 30 - 50 minutes\n\nScoring Metrics & Standard Scores:\n• Sten scores (Standard Ten):\n         Mean = 5.5\n         SD = 2\n         Range 1 - 10",
    "keyScales": [
      "Warmth (A) \n[High: warm, caring, easygoing, participating | Low: reserved, impersonal, distant, formal]",
      "Reasoning (B) \n[High: abstract, bright, fast learner | Low: concrete, lower abstract reasoning]",
      "Emotional Stability (C) \n[High: emotionally stable, adaptive, mature | Low: reactive, emotionally changeable, easily upset]",
      "Dominance (E) \n[High: dominant, assertive, forceful | Low: deferential, cooperative, accommodating]",
      "Liveliness (F) \n[High: lively, animated, spontaneous | Low: serious, restrained, careful, taciturn]",
      "Rule-Consciousness (G) \n[High: rule-conscious, dutiful, conscientious | Low: expedient, nonconforming]",
      "Social Boldness (G) \n[High: socially bold, venturesome, thick-skinned | Low: shy, threat-sensitive, timid]",
      "Sensitivity (I) \n[High: sensitive, aesthetic, sentimental | Low: utilitarian, objective, tough-minded]",
      "Vigilance (L) \n[High: vigilant, suspicious, skeptical, wary | Low: trusting, unsuspecting, accepting]",
      "Abstractedness (M) \n[High: abstract, imaginative, idea-oriented | Low: grounded, practical, realistic]",
      "Privateness (N) \n[High: private, discreet, non-disclosing | Low: forthright, genuine, artless, open]",
      "Apprehension (O) \n[High: apprehensive, self-doubting, worrying | Low: self-assured, unworried, complacent]",
      "Openness to Change (Q1) \n[High: open to change, experimental, liberal | Low: traditional, attached to familiar]",
      "Self-Reliance (Q2) \n[High: self-reliant, solitary, resourceful | Low: group-oriented, affiliative, a joiner]",
      "Perfectionism (Q3) \n[High: perfectionistic, organized, self-disciplined | Low: tolerates disorder, unexacting, flexible]",
      "Tension (Q4) \n[High: tense, high energy, impatient, driven | Low: relaxed, placid, patient, composed]",
      "GLOBAL FACTORS",
      "Extraversion\nSocial orientation and engagement\n(A+, F+, H+, N-, Q2-) \n[High: warm, lively, socially bold • outgoing | Low: reserved, serious, shy • introverted]",
      "Anxiety\nLevel of emotional distress\n(C-, L+, O+, Q4+) \n[High: emotionally reactive, tense, apprehensive | Low: emotionally stable, relaxed, confident]",
      "Tough-Mindedness\nReceptivity vs. hardness\n(A-, I-, M-, Q1-) \n[High: practical, unsentimental, objective | Low: open, sensitive, intuitive, idealistic]",
      "Independence\nSelf-sufficiency and autonomy\n(E+, H+, L+, Q1+) \n[High: assertive, independent, questioning | Low: accommodating, agreeable, rule-following]",
      "Self-Control\nAbility to control impulses\n(F-, G+, M-, Q3+) \n[High: controlled, precise, disciplined | Low: unrestrained, impulsive, disorganized]"
    ],
    "phContextTip": "• 16 Primary Factors + 5 Global Factors\n\n• High Sten: 7 - 10\n• Low Sten: 1 - 4\n\n• Primary factors - basic definition of individual personality differences\n\n• Global factors - second-order; provide a broad overview of personality\n\n• One of the oldest and most researched normal personality instruments\n\n• Global Factors align with the Big Five personality model\n\n• Validity Scales:\n→ Impression Management (IM) scale - a bipolar scale with high scores reflecting a preponderance of socially desirable responses and low scores reflecting a preponderance of socially undesirable responses\n→ Acquiescence (ACQ) scale - indexes the degree to which the examinee agreed with items regardless of what was being asked\n→ Infrequency (INF) scale - comprises the most statistically infrequent responses on the test, which are all middle (b) responses and appear in the test booklet with a question mark"
  },
  {
    "id": "test-21-neo-ff-i",
    "name": "NEO Five Factor Inventory (NEO-FF-I)",
    "acronym": "NEO-FF-I",
    "type": "Objective Personality",
    "description": "• Brief assessment of the Big Five personality traits (Five Factor Model / FFM)\n\n• Used in research, clinical screening, vocational guidance, and as a time-efficient alternative to the full NEO-PI-R",
    "clinicalUtility": "Author/Key Figure: Paul T. Costa, Jr.\n• Robert R. McCrae\n\nAdministration Mode: CAN BE BOTH\n\nProfessional Training Level: LEVEL B\n\nTarget Population Age Range: 12 - 85+ years\n\nItem Volume Count: 60 items (12 per domain)\n\nCompletion Timeline: 10 - 15 minutes\n\nScoring Metrics & Standard Scores:\n• T-scores compared against age- and gender-specific normative samples\n         Mean = 50\n         SD = 10",
    "keyScales": [
      "Openness to Experience (O)\nCuriosity, creativity, breadth of interest, intellectual engagement. \n[High: Creative, imaginative, curious, open to new ideas | Low: Conventional, practical, prefers routine and familiarity]",
      "Conscientiousness (C)\nOrganization, self-discipline, reliability, and goal-directedness. \n[High: organized, responsible, reliable, diligent, achievement-oriented | Low: flexible, spontaneous, careless, disorganized]",
      "Extraversion (E)\nOutgoing, social energy; positive affect and assertiveness. \n[High: highly sociable, talkative, energetic, assertive | Low: introverted, reserved, quiet, prefers solitude]",
      "Agreeableness (A)\nTendency to be compassionate, cooperative, and trusting. \n[High: cooperative, helpful, trusting, conflict-avoidant | Low: competitive, skeptical, challenging, blunt]",
      "Neuroticism (N)\nEmotional instability, tendency toward negative emotions. \n[High: emotionally reactive • frequent negative emotions • stress-prone | Low: emotionally stable • calm • resilient under stress]"
    ],
    "phContextTip": "• 5 Domains: OCEAN\n\n• Does not provide facet-level scores (unlike NEO-PI-R)"
  },
  {
    "id": "test-22-pssfc",
    "name": "Pictorial Self-Concept Scale for Children",
    "acronym": "PSSFC",
    "type": "Objective Personality",
    "description": "• Assess self-concept in Filipino children using a bilingual (English and Filipino) pictorial/rating scale format\n\n• Suitable for children with limited verbal skills\n\n• Used in educational and counseling settings",
    "clinicalUtility": "Author/Key Figure: Myrna M. Pasao\n\nAdministration Mode: CAN BE BOTH\n\nProfessional Training Level: LEVEL B\n\nTarget Population Age Range: kindergarten to high school students\n\nItem Volume Count: -\n\nCompletion Timeline: 25 - 40 minutes\n\nScoring Metrics & Standard Scores:\n• Raw scores per factor",
    "keyScales": [
      "Not Me\nItems the respondent does not identify with. \n[High: lower identification with negative self-concept items is adaptive | Low: high endorsement of 'not me' items may reflect denial]",
      "Emotionality\nEmotional awareness and reactivity. \n[High: high emotional awareness and sensitivity | Low: ow emotional awareness • possibly alexithymic]",
      "Goal Directedness\nSense of purpose, direction, and motivation. \n[High: clear goals and motivation • achievement-oriented | Low: lack of direction or motivation]",
      "Accepting Attitudes\nAcceptance of self and others. \n[High: tolerant, accepting of self and others | Low: highly critical of self or others]",
      "Family Relations\nPerception of relationships with family. \n[High: positive family relationships and support | Low: strained or negative family perception]",
      "Peer Relations\nPerception of relationships with peers. \n[High: positive social relationships with peers | Low: poor peer relations • social isolation]",
      "Identity\nSense of personal identity and self-definition. \n[High: strong sense of identity | Low: confused or uncertain self-concept]"
    ],
    "phContextTip": "• 10 Factors from factor analysis:\n         Not Me\n         Emotionality\n         Goal Directedness\n         Accepting Attitudes\n         Family Relations\n         Peer Relations\n         Identity\n         Related self-perception dimensions\n\n• Bilingual item pool\n\n• Likert-type self-rating scale"
  },
  {
    "id": "test-23-pup",
    "name": "Panukat ng Ugali at Pagkatao (PUP)",
    "acronym": "PUP",
    "type": "Objective Personality",
    "description": "• Indigenous Filipino personality test assessing culturally relevant traits, values, and behavioral dimensions significant to Filipino personality\n\n• 1st psychometrically developed culturally-sensitive Filipino personality test",
    "clinicalUtility": "Author/Key Figure: Virgilio G. Enriquez\n• Ma. Angeles Guanzon-Lapeña\n\nAdministration Mode: CAN BE BOTH\n\nProfessional Training Level: LEVEL B\n\nTarget Population Age Range: -\n\nItem Volume Count: 160 items total\n\n141 items in 24 trait scales and 2 validity scales\n\n19 'identifier items' (inaaming ugali)\n\n8 distractor items\n\nCompletion Timeline: 30 - 45 minutes\n\nScoring Metrics & Standard Scores:\n• Percentile scores",
    "keyScales": [
      "Extraversion\nSociability, talkativeness, social engagement. \n[High: highly sociable and outgoing in Filipino social context | Low: withdrawn, reserved, prefers solitude]",
      "Conscientiousness\nResponsibility, orderliness, diligence. \n[High: responsible, organized, hardworking — valued in Filipino culture | Low: disorganized, irresponsible, careless]",
      "Agreeableness\nHelpfulness, cooperativeness, pakikisama. \n[High: highly cooperative • strong group harmony orientation (pakikisama) | Low: individualistic • conflict-prone]",
      "Emotional Stability\nEmotional control and resilience. \n[High: emotionally stable and controlled (lakas ng loob) | Low: emotionally reactive, easily upset]",
      "Intellect / Openness\nCuriosity, creativity, open-mindedness. \n[High: intellectually curious and open to new experiences | Low: conventional, traditional, closed to new ideas]"
    ],
    "phContextTip": "• Available in Filipino, English, Ilocano, Cebuano, Bicolano, Ilonggo, and Kapampangan\n\n• Separate norms for 12 Philippine ethnic groups\n\n• 19 identifier items taps societally relevant characteristics (e.g. prayerfulness, accident-proneness, smoking, gambling) that can be used to generate separate personality profiles\n\n• 2 Intenal Validity Subscales:\n→ Pagkakaila (Denial) Validity Subscale - consists of items that the respondents are expected to disagree with if they are honest and careful in answering the questions\n→ Kaugalian (Cultural Norms) Validity Scale - consists of items that tap some standing truths about the Philippine culture as gleaned from previous studies and observations\n\n• Domains:\n         Extraversion / Surgency\n                  (-) Pagkasunud-sunuran\n                  (+) Ambisyon\n                  (-) Pagkamahiyain\n                  (+) Lakas ng Loob\n         Agreeableness\n                  (-) Pagkamapunahin\n                  (-) Pagkapalaaway\n                  (-) Hirap Kausapin\n                  (+) Pagkamapagkumbaba\n                  (+) Pagkamatulungin\n                  (+) Pagkamapagbigay\n                  (+) Pagkamagalang\n        Conscientiousness\n                  (-) Pagkasalawahan\n                  (+) Katiyahaan\n                  (-) Tigas ng Ulo\n                  (+) Pagkaresponsable\n                  (+/-) Pagkasigurista\n                  (+) Kapatiran\n         Emotional Stability\n                  (+/-) Pagkamapagtimpi\n                  (-) Pagkapikon\n                  (-) Pagkamaramdamin\n                  (-) Sumpong\n         Intellect / Openness to Exp.\n                  (+) Pagkamausisa\n                  (+) Pagkamaalalahanin\n                  (+) Pagkamalikhain"
  },
  {
    "id": "test-24-ppp",
    "name": "Panukat ng Pagkataong Pilipino (PPP)",
    "acronym": "PPP",
    "type": "Objective Personality",
    "description": "• Filipino personality inventory assessing 19 culturally relevant personality traits organized into 3 forms",
    "clinicalUtility": "Author/Key Figure: Annadaisy J. Carlota\n\nAdministration Mode: CAN BE BOTH\n\nProfessional Training Level: LEVEL B\n\nTarget Population Age Range: 13+ years\n\nItem Volume Count: 210\n\nCompletion Timeline: 50 - 90 minutes\n\nScoring Metrics & Standard Scores:\n• Scored by summating items per trait\n\n• 2 types of norms: percentiles and normalized standard scores\n         Mean = 50\n         SD = 10",
    "keyScales": [
      "Pagkamaalalahanin (Thoughtfulness)\nConsideration for others' feelings and perspectives. \n[High: highly considerate and thoughtful toward others | Low: inconsiderate • self-centered]",
      "Pagkamadaldal (Social Curiosity)\nInterest in others and social information-seeking. \n[High: socially curious • enjoys conversation and news about others | Low: socially disengaged • private]",
      "Pagkamagalang (Respectfulness)\nRespect for elders and authority figures (important in Philippine culture). \n[High: highly respectful • honors Filipino cultural values of galang | Low: disrespectful • challenges authority]",
      "Pagkamaramdamin (Sensitiveness)\nEmotional sensitivity to others' feelings. \n[High: empathic and emotionally sensitive | Low: insensitive to others' feelings]",
      "Pagkamasunurin (Obedience)\nTendency to follow rules and authority. \n[High: highly obedient • cooperative with authority | Low: non-compliant • challenges rules]",
      "Pagkamatulungin (Helpfulness)\nWillingness to help others (reflecting pagtulong, a core Filipino value). \n[High: highly helpful and prosocial | Low: unhelpful • self-focused]",
      "Pagkamaunawain (Capacity to Understand)\nAbility to understand others' situations and be forgiving. \n[High: highly understanding and forgiving | Low: rigid • lack of empathy]",
      "Pagkapalakaibigan (Sociability)\nTendency to make and maintain friendships. \n[High: highly sociable • values pakikipagkaibigan | Low: socially withdrawn • few friendships]",
      "PORMA S",
      "Pagkamaayos (Orderliness)\nOrganization and neatness. \n[High: organized, tidy, systematic | Low: disorganized and untidy]",
      "Pagkamahinahon (Emotional Stability)\nCalmness and emotional regulation. \n[High: emotionally stable and composed | Low: emotionally reactive and volatile]",
      "Pagkamapagkumbaba (Humility)\nModesty and lack of arrogance (valued in Philippine culture). \n[High: highly humble • modest about accomplishments | Low: arrogant • boastful]",
      "Pagkamasayahin (Cheerfulness)\nPositive affect and happiness. \n[High: happy, cheerful, optimistic | Low: sad, pessimistic, unhappy]",
      "Pagkamatapat (Honesty)\nTruthfulness and integrity in dealings with others. \n[High: highly honest and trustworthy | Low: deceitful • dishonest in interactions]",
      "Pagkamatiyaga (Patience)\nPersistence and ability to endure difficulties. \n[High: patient, persistent, enduring | Low: impatient, gives up easily]",
      "Pagkaresponsable (Responsibility)\nFulfillment of duties and commitments. \n[High: highly responsible and dependable | Low: irresponsible • avoids duties]",
      "PORMA KS",
      "Intelligence-Creativity\nRisk-taking, Sociability, Sensitivity, and related intelligence-creativity traits. \n[High: creative, risk-taking, intellectually curious | Low: conventional, risk-averse, uncreative]"
    ],
    "phContextTip": "• 19 traits in 3 forms:\n         K (Interpersonal): 8\n         S (Personal): 7\n         KS (Intelligence-Creativity): 4\n\n• Available in Filipino and English\n\n• Reflects Filipino cultural values such as galang (respect), pakikisama (group harmony), and utang na loob (debt of gratitude)"
  },
  {
    "id": "test-25-sii",
    "name": "Strong Campbell Interest Inventory Test (SCII) / Strong Interest Inventory  (SII)",
    "acronym": "SII",
    "type": "Vocational/Specialty",
    "description": "• Measure vocational and occupational interests to guide career counseling, college major selection, and career change decisions\n\n• Based on Holland's 6 RIASEC themes\n\n• Compares individual profiles to those of satisfied workers in specific occupations",
    "clinicalUtility": "Author/Key Figure: Original: E.K. Strong Jr.\n• Revised By: David P. Campbell\n\nAdministration Mode: CAN BE BOTH\n\nProfessional Training Level: LEVEL B\n\nTarget Population Age Range: 13+ years\n\nItem Volume Count: 291\n\nCompletion Timeline: 30 - 50 minutes\n\nScoring Metrics & Standard Scores:\n• Standard scores:\n         Mean = 50\n         SD = 10\n\n• Results presented in 4 sets of scales:\n         Gen. Occupational Themes\n         Basic Interest Scales\n         Occupational Scales\n         Personal Style Scales",
    "keyScales": [
      "Realistic (R)\nInterest in hands-on, mechanical, outdoor, and technical work. \n[High: strong preference for physical, technical, or trades-oriented work | Low: disinterested in mechanical or outdoor work]",
      "Investigative (I)\nInterest in scientific research, analysis, and problem-solving. \n[High: intellectually curious • suited for science, research, medicine | Low: low interest in academic or scientific tasks]",
      "Artistic (A)\nInterest in creative, expressive, and aesthetic activities. \n[High: strong creative and aesthetic orientation • suited for arts, design, writing | Low: prefers structure • low creative orientation]",
      "Social (S)\nInterest in helping, teaching, counseling, and interpersonal work. \n[High: people-oriented • suited for education, counseling, healthcare | Low: prefers working with things / data]",
      "Enterprising (E)\nInterest in leadership, persuasion, and business activities. \n[High: leadership-oriented • suited for business, law, management | Low: avoids high-pressure sales or leadership roles]",
      "Conventional (C)\nInterest in organized, detail-oriented, and administrative tasks. \n[High: detail-oriented • suited for accounting, admin, data work | Low: avoids structured, routine, or detail-heavy tasks]"
    ],
    "phContextTip": "• 6 General Occupational Themes:\n         Realistic\n         Investigative\n         Artistic\n         Social\n         Enterprising\n         Conventional\n\n• 30 Basic Interest Scales (BISs)\n• 260 Occupational Scales (OSs)\n• 5 Personal Style Scales (PSSs)"
  },
  {
    "id": "test-26-tis",
    "name": "Thurstone Interest Schedule (TIS)",
    "acronym": "TIS",
    "type": "Vocational/Specialty",
    "description": "• A paired-comparison checklist for clarifying vocational interests\n\n• Designed as a counseling instrument for systematically identifying interest patterns across 10 vocational fields",
    "clinicalUtility": "Author/Key Figure: Louis Leon Thurstone\n\nAdministration Mode: CAN BE BOTH\n\nProfessional Training Level: LEVEL B\n\nTarget Population Age Range: high school students and above\n\nItem Volume Count: 100 paired items\n\nCompletion Timeline: less than 10 minutes\n\nScoring Metrics & Standard Scores:\n• No scoring stencils needed\n\n• Produces a profile of 10 interest scores",
    "keyScales": [
      "Physical Science (PS) \n[High: oriented toward physical sciences, engineering, or technology | Low: -]",
      "Biological Science (BS) \n[High: oriented toward health sciences, biology, environmental sciences]",
      "Computational (C) \n[High: interested in mathematics, statistics, finance, computing]",
      "Business (B) \n[High: business-minded; interested in commerce, trade, marketing]",
      "Executive (E) \n[High: interested in leading, managing, administering]",
      "Persuasive (P) \n[High: interest in law, sales, advertising, public relations]",
      "Linguistic (L) \n[High: interest in writing, journalism, languages, literature]",
      "Humanitarian (H) \n[High: interest in social services, counseling, public welfare]",
      "Artistic (A) \n[High: creative and aesthetic orientation • suited for arts and design]",
      "Musical (M) \n[High: musical talent or interest • suited for music careers]"
    ],
    "phContextTip": "• 10 Vocational Interest Fields:\n         Physical Science\n         Biological Science\n         Computational\n         Business\n         Executive\n         Persuasive\n         Linguistic\n         Humanitarian\n         Artistic\n         Musical\n\n• One of the earliest formalized interest inventories\n\n• Self-interpreting\n\n• Measures interests, not abilities"
  },
  {
    "id": "test-27-mse",
    "name": "Mental Status Examination (MSE)",
    "acronym": "MSE",
    "type": "Objective Personality",
    "description": "• A structured clinical method for observing and describing a patient's psychological functioning at a given point in time\n\n• Provides a comprehensive cross-sectional snapshot of mental state to guide diagnosis and treatment planning",
    "clinicalUtility": "Author/Key Figure: -\n\nAdministration Mode: INDIVIDUAL\n\nProfessional Training Level: LEVEL C\n\nTarget Population Age Range: all ages\n\nItem Volume Count: no fixed item count, organized around 10 standard domains\n\nCompletion Timeline: 15 - 60 minutes\n\nScoring Metrics & Standard Scores:\n• Qualitative and descriptive",
    "keyScales": [
      "Appearance & Behavior \n[High: well-groomed, appropriate dress, calm demeanor • suggests adequate self-care and social awareness | Low: poor hygiene, disheveled appearance, agitation • may indicate neglect, psychosis, or mood disorder]",
      "Attitude \n[High: cooperative, engaged • conducive to therapeutic alliance and accurate assessment | Low: hostile, guarded, or uncooperative • may suggest paranoia, personality disorder, or resistance]",
      "Motor Activity \n[High: calm, purposeful movement • indicates normal psychomotor functioning | Low: psychomotor agitation (restlessness) or retardation (slowing) • associated with anxiety, depression, mania, or medication effects]",
      "Speech \n[High: normal rate, rhythm, volume • reflects organized thought and good verbal control | Low: pressured, slowed, disorganized, or muted • may indicate mania, depression, aphasia, or psychosis]",
      "Mood & Affect \n[High: euthymic (normal) mood • full, congruent affect • suggests emotional stability | Low: depressed, elevated, dysphoric, or anxious mood • restricted, flat, or incongruent affect • may signal mood disorder or psychosis]",
      "Thought Process \n[High: linear, goal-directed • reflects intact logical thinking | Low: tangential, circumstantial, loose associations, flight of ideas • seen in mania, psychosis, or cognitive impairment]",
      "Thought Content \n[High: absence of delusions, obsessions, or suicidal/homicidal ideation • indicates healthy thought content | Low: delusions, paranoia, obsessive thoughts, suicidal/homicidal ideation • may indicate psychosis, OCD, or severe depression]",
      "Perception \n[High: no hallucinations or illusions • perception is accurate | Low: hallucinations (auditory, visual, tactile) or illusions • associated with psychosis, substance intoxication, or neurological conditions]",
      "Cognition \n[High: intact orientation, memory, attention, and executive function • reflects healthy cognitive status | Low: disorientation, memory deficits, poor concentration • seen in dementia, delirium, TBI, or intellectual disability]",
      "Insight & Judgment \n[High: good insight into illness • sound judgment • facilitates treatment engagement and safe decision-making | Low: poor insight (anosognosia) or impaired judgment • associated with psychosis, mania, or frontal lobe dysfunction]"
    ],
    "phContextTip": "-"
  },
  {
    "id": "test-28-bvmgt",
    "name": "Bender Visual Motor Gestalt Test",
    "acronym": "BVMGT",
    "type": "Cognitive/Intelligence",
    "description": "• Assesses visual-motor integration, developmental maturity, neurological functioning, and perceptual-motor skills\n\n• Used as a screening tool for brain damage, developmental delays, learning disabilities, intellectual disabilities, and emotional / psychiatric disturbances",
    "clinicalUtility": "Author/Key Figure: Original: Lauretta Bender\n• Revised By: Gary G. Brannigan & Scott L. Decker\n\nAdministration Mode: INDIVIDUAL\n\nProfessional Training Level: LEVEL C\n\nTarget Population Age Range: 4 - 85+ years\n\nItem Volume Count: 16 stimulus cards\n\nCompletion Timeline: No time limit\n\nScoring Metrics & Standard Scores:\n• Standard scores:\n          Mean = 100\n          SD = 15\n\n• Percentile ranks using age-based normative tables",
    "keyScales": [
      "Recall Phase (Visual-Motor Memory) \n[High: good visual memory • ability to retain and reproduce geometric designs | Low: poor visual memory • may suggest memory impairment or attentional difficulties]",
      "Motor Supplemental Test \n[High: strong fine motor control | Low: fine motor difficulties • possible neurological or developmental issues]",
      "Perception Supplemental Test \n[High: accurate visual perception | Low: perceptual deficits • possible visual processing disorder]"
    ],
    "phContextTip": "• overall standard score\n          High: ≥115\n          Low: ≤85\n\n• Best used as part of a comprehensive neuropsychological or psychological battery\n\n• Also used as a non-threatening 'warm-up' test at the start of a testing session"
  },
  {
    "id": "test-29-olsat-8",
    "name": "Otis-Lennon School Ability Test 8 (OLSAT-8)",
    "acronym": "OLSAT-8",
    "type": "Cognitive/Intelligence",
    "description": "• Measures abstract thinking and reasoning ability (verbal, quantitative, and spatial / figural) to assess a student's capacity to cope with school learning tasks\n\n• Widely used for gifted and talented program placement",
    "clinicalUtility": "Author/Key Figure: Arthur S. Otis\n• Roger T. Lennon\n\nAdministration Mode: GROUP\n\nProfessional Training Level: LEVEL B\n\nTarget Population Age Range: kindergarten - Grade 12\n\nItem Volume Count: Varies, depends on level (A-G)\n\nCompletion Timeline: 60 - 75 minutes\n\nScoring Metrics & Standard Scores:\n• Raw scores converted to Scaled Scores\n\nSchool Ability Index (SAI)\n          Mean = 100\n          SD = 16\n\nAge-based Percentile Ranks\nGrade-based Percentile Ranks\nStanines",
    "keyScales": [
      "Verbal Cluster \n[High: strong language-based reasoning, comprehension, vocabulary • success in reading / writing tasks | Low: difficulties with verbal reasoning and comprehension • may need language support]",
      "Nonverbal Cluster \n[High: strong spatial / figural and quantitative reasoning • good at patterns, shapes, and numerical logic | Low: difficulty with pattern recognition and abstract visual reasoning]",
      "School Ability Index (Total) \n[High: strong academic reasoning ability • candidate for gifted programming | Low: may require additional academic support • further evaluation recommended]"
    ],
    "phContextTip": "• Measures reasoning potential, NOT learned academic knowledge\n\n• Should be interpreted alongside achievement tests and teacher observations\n\n• SAI is NOT the same as an IQ score\n\n• SAI score\n          High: ≥116\n          Low: ≤84\n\n• Verbal\n          Verbal Comprehension\n          Verbal Reasoning\n\n• Nonverbal\n          Pictorial Reasoning\n          Figural Reasoning\n          Quantitative Reasoning\n\n• OLSAT Test Level:\n          Kindergarten - A\n          Grade 1 - B\n          Grade 2 - C\n          Grade 3 - D\n          Grade 4-5 - E\n          Grade 6-8 - F\n          Grade 9-12 - G"
  },
  {
    "id": "test-30-kolbe a",
    "name": "Kolbe A™ Index (Kolbe A)",
    "acronym": "Kolbe A",
    "type": "Cognitive/Intelligence",
    "description": "• Measures conative (instinctive) strengths — how a person naturally takes action, solves problems, and gets things done\n\n• Does NOT measure personality or intelligence\n\n• Primarily used in career counseling, talent management, team composition, and occupational fit",
    "clinicalUtility": "Author/Key Figure: Kathy Kolbe (founder and Chair, Kolbe Corp)\n\nAdministration Mode: INDIVIDUAL\n\nProfessional Training Level: -\n\nTarget Population Age Range: 18+ years\n\nItem Volume Count: 36\n\nCompletion Timeline: 15 - 30 minutes\n\nScoring Metrics & Standard Scores:\n• Each of the 4 Action Modes is scored on a scale of 1–10\n\n• Scores:\n          1–3 = Preventive\n          4–6 = Accommodating\n          7–10 = Initiating\n\n• Results expressed as a 4-digit MO",
    "keyScales": [
      "Fact Finder (FF)\nHow you gather and share information. \n[High: gathers extensive information • highly detail-oriented • thorough researcher before deciding | Low: prefers overviews and summaries • takes action with minimal information • avoids getting bogged down in detail]",
      "Follow Thru (FT)\nHow you organize and design. \n[High: creates systems, structures, and timelines • strong planner and organizer | Low: adaptable • works in piles • resists rigid structure • flexible approach to organization]",
      "Quick Start (QS)\nHow you deal with risk and uncertainty. \n[High: thrives on risk, innovation, and change • strong entrepreneur • comfortable with ambiguity | Low: prefers proven methods • avoids risk • needs to see precedent before acting]",
      "Implementor (IM)\nHow we handle space and tangibles. \n[High: hands-on • builds tangible solutions • works with physical materials and space | Low: abstract thinker • not physically hands-on • works with concepts rather than objects]"
    ],
    "phContextTip": "• Measures conation (the 'doing' part of the mind) — distinct from cognition (IQ) and affect (personality)\n\n• There are no 'good' or 'bad' scores; all patterns reflect natural strengths\n\n• High: 7-10\n• Low: 1-3"
  },
  {
    "id": "test-31-neo pi-r",
    "name": "Revised NEO Personality Inventory (NEO PI-R)",
    "acronym": "NEO PI-R",
    "type": "Objective Personality",
    "description": "• Measures the Five Factor Model / 'Big Five' dimensions of normal adult personality across emotional, interpersonal, experiential, attitudinal, and motivational styles\n\n• Used in clinical, counseling, vocational, and research settings",
    "clinicalUtility": "Author/Key Figure: Paul T. Costa, Jr.\n• Robert R. McCrae\n\nAdministration Mode: INDIVIDUAL\n\nProfessional Training Level: LEVEL B\n\nTarget Population Age Range: 17 - 89 years\n\nItem Volume Count: 240\n\nCompletion Timeline: 30 - 40 minutes\n\nScoring Metrics & Standard Scores:\n•  T-scores:\n          Mean = 50\n          SD = 10\n\n•  Compared to gender-specific normative groups",
    "keyScales": [
      "Openness to Experience (O)\nActive seeking and appreciation of experiences for their own sake. \n[High: emotionally reactive, prone to stress, anxiety, depression, and mood instability | Low: emotionally stable, calm, resilient, and hardy under stress]",
      "Conscientiousness (C)\nDegree of organization, persistence, control, motivation in goal-directed behavior. \n[High: outgoing, energetic, sociable, assertive, talkative, optimistic | Low: reserved, independent, prefers solitude • not unfriendly but less socially engaged]",
      "Extraversion (E)\nQuantity and intensity of preferred interpersonal interactions, activity level, need for stimulation, and capacity for joy. \n[High: imaginative, intellectually curious, creative, appreciates art/beauty, open to new experiences | Low: practical, conventional, prefers routine and familiar • down-to-earth]",
      "Agreeableness (A)\nKinds of interactions an individual prefers along a continuum from compassion to antagonism. \n[High: compassionate, cooperative, trusting, helpful, and easy to get along with | Low: skeptical, competitive, critical • may be seen as antagonistic or cold]",
      "Neuroticism (N)\nChronic level of emotional adjustment and instability. \n[High: organized, dependable, goal-directed, disciplined, thorough, and hardworking | Low: flexible, spontaneous, may be disorganized or easily distracted • lower goal-directedness]"
    ],
    "phContextTip": "• Very High: >65T\n• Very Low: <35T\n\n• 5 domains with 6 facets each:\n          Openness to Experience\n                    Fantasy\n                    Aesthetics\n                    Feelings\n                    Actions\n                    Ideas\n                    Values\n          Conscientiousness\n                    Competence\n                    Order\n                    Dutifulness\n                    Achievement Striving\n                    Self-Discipline\n                    Deliberation\n          Extraversion\n                    Warmth\n                    Gregariousness\n                    Assertiveness\n                    Activity\n                    Excitement-Seeking\n                    Positive Emotions\n          Agreeableness\n                    Trust\n                    Straightforwardness\n                    Altruism\n                    Compliance\n                    Modesty\n                    Tender-Mindedness\n          Neuroticism\n                    Anxiety\n                    Hostility\n                    Depression\n                    Self-Consciousness\n                    Impulsiveness\n                    Vulnerability"
  },
  {
    "id": "test-32-pai",
    "name": "Personality Assessment Inventory (PAI)",
    "acronym": "PAI",
    "type": "Objective Personality",
    "description": "• Provides comprehensive information for clinical diagnosis, treatment planning, and screening for psychopathology in adults\n\n• Assesses personality and psychopathology across 22 non-overlapping scales",
    "clinicalUtility": "Author/Key Figure: Leslie C. Morey\n\nAdministration Mode: INDIVIDUAL\n\nProfessional Training Level: LEVEL C\n\nTarget Population Age Range: 18 - 89 years\n\nItem Volume Count: 344\n\nCompletion Timeline: 50 - 60 minutes\n\nScoring Metrics & Standard Scores:\n•  T-scores:\n          Mean = 50\n          SD = 10",
    "keyScales": [
      "Inconsistency (ICN)\nMeasures whether a person responded consistently across similar items. \n[High: random or inconsistent responding • protocol may be invalid | Low: consistent responding throughout]",
      "Infrequency (INF)\nFlags responses that are highly unusual or statistically rare, suggesting careless, random, or intentionally bizarre responding. \n[High: highly unusual responses • careless or random responding | Low: typical, credible responding]",
      "Negative Impression Management (NIM)\nAssesses whether someone is over-reporting or exaggerating symptoms. \n[High: exaggerating problems • possible malingering or severe psychopathology | Low: not over-reporting symptoms]",
      "Positive Impression Management (PIM)\nAssesses whether someone is downplaying or denying problems. \n[High: minimizing problems • defensive responding • faking good | Low: transparent, honest responding]",
      "CLINICAL SCALES",
      "Somatic Complaints (SOM)\nMeasures preoccupation with physical health, bodily symptoms, and medically unexplained complaints. \n[High: preoccupation with health/physical symptoms • possible somatic symptom disorder | Low: few physical complaints]",
      "Anxiety (ANX)\nCaptures the breadth of anxiety experienced. \n[High: significant anxiety symptoms across cognitive, affective, and physiological domains | Low: llow anxiety • feels calm and relaxed]",
      "Anxiety-Related Disorders (ARD)\nFocuses on specific anxiety disorder. \n[High: features of OCD, specific phobias, or trauma-related symptoms | Low: absence of anxiety disorder features]",
      "Depression (DEP)\nAssesses depressive symptoms across thinking, emotion, and body. \n[High: significant depressive symptoms • hopelessness, anhedonia, low energy | Low: no notable depressive features • positive mood]",
      "Mania (MAN)\nMeasures elevated or irritable mood, inflated self-esteem, and heightened energy or activity, consistent with bipolar-spectrum features. \n[High: elevated mood, increased energy, grandiose thinking, irritability • possible bipolar features | Low: calm, modest, and even-tempered]",
      "Paranoia (PAR)\nReflects suspiciousness, mistrust, and the belief that others are out to harm or exploit oneself. \n[High: suspicious, distrustful, feels targeted • possible paranoid features | Low: trusting, open, no feelings of persecution]",
      "Schizophrenia (SCZ)\n Captures psychosis-related features including unusual perceptions, disorganized thinking, and social withdrawal. \n[High: unusual perceptual experiences, thought disorder, social withdrawal • possible psychosis | Low: reality-based thinking, socially connected]",
      "Borderline Features (BOR)\nAssesses instability across emotions, self-image, relationships, and impulsive or self-destructive behavior. \n[High: emotional dysregulation, unstable identity, turbulent relationships, self-harm risk | Low: stable identity and relationships, emotional regulation intact]",
      "Antisocial Features (ANT)\nMeasures a pattern of rule-breaking, self-centeredness, exploitation of others, and sensation-seeking. \n[High: history of antisocial acts, lack of empathy, exploitation of others, thrill-seeking | Low: prosocial, empathic, law-abiding]",
      "Alcohol Problems (ALC)\nIndicates problematic alcohol use. \n[High: significant alcohol use, dependence features, negative consequences | Low: no notable alcohol-related problems]",
      "Drug Problems (DRG)\nIndicates problematic substance use. \n[High: significant drug use, dependence features, negative life consequences | Low: no notable drug-related problems]",
      "TREATMENT CONSIDERATION SCALES",
      "Aggression (AGG)\nMeasures hostile attitudes and the tendency toward verbal or physical aggression in interpersonal contexts. \n[High: aggressive attitudes or behaviors • hostility and physical aggression risk | Low: non-aggressive, controlled interpersonal style]",
      "Suicidal Ideation (SUI)\nDirectly assesses the presence and intensity of suicidal thoughts. \n[High: active suicidal thoughts • requires immediate clinical attention | Low: no suicidal ideation reported]",
      "Stress (STR)\nReflects the degree of recent life stressors. \n[High: experiencing significant recent life stressors | Low: low environmental stress at present]",
      "Nonsupport (NON)\nMeasures the person's perception of how much social and emotional support they feel they have available. \n[High: perceived lack of social and interpersonal support | Low: good perceived social support network]",
      "Treatment Rejection (RXR)\nIndicates how open or resistant someone is to engaging in psychological treatment and making personal changes. \n[High: resistant to change and psychological treatment • poor treatment prognosis | Low: open to treatment • motivated for change]",
      "INTERPERSONAL SCALES",
      "Dominance (DOM)\nReflects the degree to which a person takes charge, asserts control, and directs others in relationships. \n[High: controlling, assertive, directive in relationships | Low: submissive, deferential, follower]",
      "Warmth (WRM)\nReflects the degree to which a person seeks closeness, expresses empathy, and engages warmly with others. \n[High: warm, empathic, seeks closeness and affiliation | Low: cold, distant, avoids emotional intimacy]"
    ],
    "phContextTip": "• Clinically significant elevation: ≥70\n• Below average: <50\n\n• 4 validity scales + 11 clinical scales + 5 treatment consideration scales + 2 interpersonal scales"
  },
  {
    "id": "test-33-mmpi-3",
    "name": "Minnesota Multiphasic Personality Inventory-3 (MMPI-3)",
    "acronym": "MMPI-3",
    "type": "Objective Personality",
    "description": "• Contemporary, empirically validated assessment of personality and psychopathology in adults\n\n• Used in mental health, medical, forensic, and public safety settings for diagnosis, treatment planning, and risk assessment",
    "clinicalUtility": "Author/Key Figure: Yossef S. Ben-Porath\n• Auke Tellegen\n\nAdministration Mode: INDIVIDUAL\n\nProfessional Training Level: LEVEL C\n\nTarget Population Age Range: 18+ years\n\nItem Volume Count: 335\n\nCompletion Timeline: 25 - 50 minutes\n\nScoring Metrics & Standard Scores:\n•  T-scores:\n          Mean = 50\n          SD = 10",
    "keyScales": [
      "Combined Response Inconsistency (CRIN) \n[High: combined random/fixed inconsistency • protocol possibly invalid | Low: consistent responding]",
      "Variable Response Inconsistency (VRIN-r) \n[High: random, careless, or confused responding | Low: careful, consistent responding]",
      "True Response Inconsistency (TRIN-r) \n[High: fixed 'True' bias (acquiescence) • responses not content-based | Low: fixed 'False' bias • or balanced responding]",
      "Infrequent Responses (F-r) \n[High: over-reporting; possible malingering or severe psychopathology | Low: typical response pattern]",
      "Infrequent Psychopathology Responses (Fp-r) \n[High: exaggerating psychiatric symptoms beyond typical clinical populations | Low: credible psychiatric symptom reporting]",
      "Infrequent Somatic Responses (Fs) \n[High: over-reporting somatic complaints beyond medical patients | Low: credible somatic reporting]",
      "Symptom Validity Scale (FBS-r) \n[High: non-credible somatic/cognitive symptom reporting • possible feigning | Low: credible symptom reporting]",
      "Response Bias Scale (RBS) \n[High: exaggerated memory/cognitive complaints • non-credible reporting | Low: credible cognitive/memory reporting]",
      "Uncommon Virtues (L-r) \n[High: defensive • presenting in overly virtuous way • possible underreporting | Low: self-critical • not overly defensive]",
      "Adjustment Validity (K-r) \n[High: defensive/minimizing psychological problems | Low: open acknowledgment of difficulties]",
      "HIGHER-ORDER (H-O) SCALES",
      "Emotional/Internalizing Dysfunction (EID)\nBroad measure of emotional distress. \n[High: significant mood and affect problems (depression, anxiety, emotional distress) | Low: emotionally stable • low internalizing distress]",
      "Thought Dysfunction (THD)\n Captures disorganized or psychotic-like thinking and unusual perceptual experiences. \n[High: disordered thinking, psychotic-like experiences, unusual perceptions | Low: reality-based, clear thinking]",
      "Behavioral/Externalizing Dysfunction (BXD)\nReflects a general tendency toward impulsive, rule-breaking, or externally disruptive behavior. \n[High: poor impulse control, acting-out behaviors, substance use, rule-breaking | Low: behavioral control intact • no externalizing problems]",
      "RESTRUCTURED CLINICAL (RC) SCALES",
      "Demoralization (RCd)\nCaptures a general sense of unhappiness, pessimism, and dissatisfaction with life. \n[High: generalized unhappiness, dissatisfaction, low mood | Low: positive outlook • general life satisfaction]",
      "Somatic Complaints (RC1)\nMeasures preoccupation with physical symptoms lacking clear medical explanation. \n[High: multiple physical complaints without clear medical cause | Low: free of somatic preoccupation]",
      "Low Positive Emotions (RC2)\nReflects loss of positive emotions and inability to experience pleasure. \n[High: anhedonia • loss of interest • characteristic of depression | Low: positive emotionality • able to enjoy activities]",
      "Cynicism (RC3)\nMeasures distrust and cynicism toward others, viewed as dishonest or exploitative. \n[High: non-self-referential mistrust • others are seen as bad or exploitative | Low: trusting, positive view of others]",
      "Antisocial Behavior (RC4)\nReflects a history of antisocial acts, rule violations, and conflict with authority. \n[High: past and current antisocial acts, rule violation, authority conflict | Low: law-abiding • no antisocial behavior history]",
      "Ideas of Persecution (RC6)\nCaptures paranoid beliefs that others intend harm or are out to get the person. \n[High: beliefs others intend harm • paranoid ideation | Low: no persecutory ideation • feels safe]",
      "Dysfunctional Negative Emotions (RC7)\nMeasures broad negative emotionality. \n[High: anxiety, anger, fear | Low: emotionally regulated • low negative affect]",
      "Aberrant Experiences (RC8)\nFlags unusual perceptual experiences. \n[High: unusual perceptual and thought experiences • possible psychosis | Low: normal perceptual experiences • reality-grounded]",
      "Hypomanic Activation (RC9)\nReflects elevated energy, impulsivity, and manic-spectrum activation. \n[High: elevated energy, racing thoughts, decreased need for sleep • manic features | Low: low energy, slow activation • possible depression]"
    ],
    "phContextTip": "• Clinically relevant elevation: ≥80\n• Within normal limits: <60"
  },
  {
    "id": "test-34-mmpi-a-rf",
    "name": "Minnesota Multiphasic Personality Inventory–Adolescent–Restructured Form (MMPI-A-RF)",
    "acronym": "MMPI-A-RF",
    "type": "Objective Personality",
    "description": "• Broad-spectrum assessment of personality and psychopathology in adolescents\n\n• Used in clinical, forensic, and school settings for problem identification, diagnosis, and treatment planning",
    "clinicalUtility": "Author/Key Figure: Robert P. Archer\n• Richard W. Handel\n• Yossef S. Ben-Porath\n• Auke Tellegen\n\nAdministration Mode: INDIVIDUAL\n\nProfessional Training Level: LEVEL C\n\nTarget Population Age Range: 14 - 18 years\n\nItem Volume Count: 241\n\nCompletion Timeline: 25 - 45 minutes\n\nScoring Metrics & Standard Scores:\n•  Non-gendered T-scores:\n          Mean = 50\n          SD = 10",
    "keyScales": [
      "Malaise (MLS)\nReports of overall poor health, physical weakness, and persistent fatigue. \n[High: chronic fatigue, weakness, feeling physically unwell without clear medical cause | Low: adequate energy • no general physical complaints]",
      "Gastrointestinal Complaints (GIC)\nNausea, upset stomach, poor appetite, and digestive problems. \n[High: recurring GI distress • may reflect somatic expression of distress | Low: no GI complaints reported]",
      "Head Pain Complaints (HPC)\nReports of head and neck pain. \n[High: endorses frequent headaches, migraines, or neck pain | Low: no significant head or neck pain reported]",
      "Neurological Complaints (NUC)\nReports of neurological-type symptoms without confirmed medical basis. \n[High: dizziness, weakness, numbness, paralysis, or loss of balance | Low: no neurological complaints • normal sensory and motor functioning reported]",
      "Cognitive Complaints (COG)\nSelf-reported problems with memory and cognitive functioning. \n[High: reports memory difficulties, trouble concentrating, and slowed thinking | Low: no cognitive concerns • reports intact memory and concentration]",
      "INTERNALIZING SCALES",
      "Helplessness/Hopelessness (HLP)\nBelief that personal goals cannot be reached and that problems cannot be solved. \n[High: feels hopeless, helpless, and resigned • may endorse passive or pessimistic beliefs | Low: maintains hope and a sense of personal efficacy • optimistic about the future]",
      "Self-Doubt (SFD)\nLack of self-confidence and feelings of personal inadequacy or uselessness. \n[High: reports feeling useless, insecure, and lacking confidence in own abilities | Low: feels competent and self-assured • minimal self-doubt]",
      "Inefficacy (NFC)\nBelief that one is indecisive and unable to act effectively. \n[High: sees self as ineffective, indecisive, and unable to accomplish tasks | Low: believes oneself capable of making decisions and completing tasks successfully]",
      "Obsessions/Compulsions (OCS)\nPresence of intrusive, repetitive thoughts or compulsive behaviors. \n[High: reports unwanted thoughts, ritualistic behaviors, and difficulty controlling mental or behavioral patterns | Low: no significant obsessive or compulsive symptoms reported]",
      "Stress/Worry (STW)\nPreoccupation with disappointments and perceived time pressure. \n[High: reports chronic worry, difficulty managing stress, and feeling overwhelmed by demands | Low: low stress and worry • generally feels capable of handling pressure]",
      "Anxiety (AXY)\nPervasive anxiety, including frights and frequent nightmares. \n[High: reports constant anxiety, fear, and disturbing nightmares or intrusive fears | Low: low anxiety • generally calm and free from persistent fearfulness]",
      "Anger Proneness (ANP)\nTendency to become easily and intensely angered. \n[High: becomes quickly and intensely angry • reports impatience and difficulty controlling temper | Low: even-tempered • not easily provoked or angered]",
      "Behavior-Restricting Fears (BRF)\nFears that limit daily functioning and activities. \n[High: reports fears that restrict daily life, avoiding situations due to intense fear or anxiety | Low: no significant fears restricting behavior or daily activities]",
      "Specific Fears (SPF)\nPresence of specific fears. \n[High: endorses a range of specific phobic fears that cause distress or avoidance | Low: no specific phobic fears reported • does not avoid typical feared stimuli]",
      "EXTERNALIZING SCALES",
      "Negative School Attitudes (NSA)\nNegative views toward school, academic effort, and teachers (unique to MMPI-A-RF). \n[High: expresses dislike for school, poor academic motivation, and conflict with school authority | Low: positive attitude toward school and academic engagement]",
      "Antisocial Attitudes (ASA)\nEndorsement of attitudes supporting rule-breaking and exploitative behavior. \n[High: reports attitudes that rationalize dishonesty, manipulation, and disregard for rules | Low: conventional, prosocial attitudes • does not endorse antisocial thinking]",
      "Conduct Problems (CNP)\nHistory of acting-out behaviors and violations of social norms. \n[High: reports a pattern of conduct violations, aggression, and disciplinary problems | Low: no significant conduct problems reported • behaves within social norms]",
      "Substance Abuse (SUB)\nUse or misuse of alcohol and other substances. \n[High: acknowledges problematic substance use or abuse | Low: reports no substance use or abuse concerns]",
      "Negative Peer Influence (NPI)\nAssociation with peers who engage in antisocial or delinquent behavior (unique to MMPI-A-RF). \n[High: reports peer relationships that encourage or normalize rule-breaking and risky behavior | Low: describes peer relationships as positive and prosocial]",
      "Aggression (AGG)\nTendency toward physical or verbal aggression and intimidation. \n[High: reports aggressive behavior, enjoyment of intimidating others, and use of force | Low: non-aggressive • reports little to no physically or verbally aggressive behavior]",
      "INTERPERSONAL SCALES",
      "Family Problems (FML)\nDifficulties and conflicts within the family system. \n[High: reports significant family conflict, discord, and strained family relationships | Low: perceives family relationships as supportive and functioning well]",
      "Interpersonal Passivity (IPP)\nTendency to be submissive and avoid asserting oneself in relationships. \n[High: defers excessively to others, avoids conflict, and is highly accommodating | Low: appropriately assertive and comfortable expressing opinions in relationships]",
      "Social Avoidance (SAV)\nActive avoidance of social situations and group activities. \n[High: dislikes and avoids social situations, prefers solitude to groups | Low: enjoys social activities and does not avoid group interactions]",
      "Shyness (SHY)\nDiscomfort and anxiety in social interactions, especially with unfamiliar people. \n[High: reports significant shyness, social discomfort, and anxiety around others | Low: socially confident and comfortable in interactions with others]",
      "Disaffiliativeness (DSF)\nA general dislike of and disinterest in people and social relationships. \n[High: expresses not liking people in general • prefers social isolation and avoids closeness | Low: values social relationships and feels connected to others]",
      "PSY-5-R SCALES",
      "Aggressiveness-Revised (AGGR-r)\nMeasures interpersonal dominance, assertiveness, and willingness to use aggression or intimidation to achieve goals. \n[High: seeks to dominate others • uses aggression or intimidation • enjoys controlling and threatening others • interpersonally assertive to a fault | Low: non-aggressive, not dominant • unlikely to use force or intimidation • may be submissive]",
      "Psychoticism-Revised (PSYC-r)\nCaptures disconnection from reality, including unusual perceptual experiences and disorganized thinking. \n[High: endorses hallucinations, unusual beliefs, and distorted perception of reality • possible psychotic features | Low: reality-oriented, clear thinking • no unusual perceptual experiences reported]",
      "Disconstraint-Revised (DISC-r)\nReflects a broad tendency toward risk-taking, impulsivity, and disregard for social norms and consequences. \n[High: acts impulsively; engages in risky or antisocial behavior; low self-control • seeks excitement and disregards rules | Low: high impulse control • cautious, conventional, and rule-abiding behavior]",
      "Negative Emotionality/Neuroticism-Revised (NEGE-r)\nMeasures a pervasive tendency to experience a broad range of negative emotions including anxiety, anger, and fear. \n[High: prone to anxiety, worry, anger, irritability, and emotional distress across a wide variety of situations | Low: emotionally stable • not prone to negative affect • able to manage stress without marked emotional reactivity]",
      "Introversion/Low Positive Emotionality-Revised (INTR-r)\nReflects low positive affect, social withdrawal, and reduced engagement with the environment. \n[High: socially withdrawn • experiences low pleasure or positive emotion; disengaged from activities • possible anhedonia | Low: high positive emotionality • socially engaged, enthusiastic, and able to experience pleasure and enjoyment]"
    ],
    "phContextTip": "• Clinically significant elevation: ≥65\n• Within normal limits: <60\n\n• 48 scales:\n          6 validity\n          3 H-O\n          9 RC\n          25 specific problems\n                    5 somatic/cognitive\n                    9 internalizing\n                    6 externalizing\n                    5 interpersonal functioning\n          5 PSY-5-r scales"
  },
  {
    "id": "test-35-bdi-ii",
    "name": "Beck Depression Inventory-II (BDI-II)",
    "acronym": "BDI-II",
    "type": "Objective Personality",
    "description": "• Measures the severity of depressive symptoms in adolescents and adults\n\n• Widely used in clinical, research, and treatment-monitoring contexts\n\n• Not a diagnostic instrument but an indicator of depression severity aligned with DSM criteria",
    "clinicalUtility": "Author/Key Figure: Aaron T. Beck\n• Robert A. Steer\n• Gregory K. Brown\n\nAdministration Mode: INDIVIDUAL\n\nProfessional Training Level: LEVEL B\n\nTarget Population Age Range: 13+ years\n\nItem Volume Count: 21\n\nCompletion Timeline: 5 - 10 minutes\n\nScoring Metrics & Standard Scores:\n• Sum of all item scores",
    "keyScales": [
      "Total BDI-II Score \n[High: severe depressive symptoms • significant functional impairment • clinical intervention indicated • suicidal ideation items should always be reviewed | Low: minimal or no depressive symptoms • within normal range]"
    ],
    "phContextTip": "• Minimal / no depression: 0 - 13\n• Severe depression: 29 - 63"
  },
  {
    "id": "test-36-bai",
    "name": "Beck Anxiety Inventory (BAI)",
    "acronym": "BAI",
    "type": "Objective Personality",
    "description": "• Measures the severity of anxiety symptoms, with emphasis on somatic/physiological manifestations\n\n• Designed to discriminate anxiety from depression",
    "clinicalUtility": "Author/Key Figure: Aaron T. Beck\n• Robert A. Steer\n\nAdministration Mode: INDIVIDUAL\n\nProfessional Training Level: LEVEL B\n\nTarget Population Age Range: 17 - 80 years\n\nItem Volume Count: 21\n\nCompletion Timeline: 5 - 10 minutes\n\nScoring Metrics & Standard Scores:\n• Sum of all item scores",
    "keyScales": [
      "Total BAI Score \n[High: significant somatic and cognitive anxiety features • clinical intervention warranted | Low: normal day-to-day functioning]"
    ],
    "phContextTip": "• Minimal anxiety: 0 - 7\n• Severe anxiety: 26 - 63"
  },
  {
    "id": "test-37-bhs",
    "name": "Beck Hopelessness Scale (BHS)",
    "acronym": "BHS",
    "type": "Objective Personality",
    "description": "• Measures the extent of an individual's negative expectations about the future (hopelessness)\n\n• Used as an indicator of suicide risk in depressed individuals and those who have made suicide attempts\n\n• Also used as a treatment outcome measure",
    "clinicalUtility": "Author/Key Figure: Aaron T. Beck\n\nAdministration Mode: INDIVIDUAL\n\nProfessional Training Level: LEVEL B\n\nTarget Population Age Range: 17 - 80 years\n\nItem Volume Count: 20\n\nCompletion Timeline: 5 - 10 minutes\n\nScoring Metrics & Standard Scores:\n• Each item scored 0 or 1",
    "keyScales": [
      "Total BHS Score \n[High: clinical action required | Low: realistic positive expectations about the future]"
    ],
    "phContextTip": "• Normal / minimal: 0 - 3\n• Severe hopelessness: 15 - 20"
  },
  {
    "id": "test-38-rit",
    "name": "Rorschach Inkblot Test",
    "acronym": "RIT",
    "type": "Projective Personality",
    "description": "• Assess personality structure, unconscious conflicts, emotional functioning, cognitive processes, and psychopathology\n\n• Originally designed to detect schizophrenic thought patterns",
    "clinicalUtility": "Author/Key Figure: Hermann Rorschach\n\nAdministration Mode: INDIVIDUAL\n\nProfessional Training Level: LEVEL C\n\nTarget Population Age Range: 5+ years\n\nItem Volume Count: 10 inkblot cards:\n5 black and gray inkblots\n2 black, gray, and red inkblots\n3 multicolored without black inkblots\n\nCompletion Timeline: Untimed\n\nScoring Metrics & Standard Scores:\n• Exner Comprehensive System (most standardized)",
    "keyScales": [
      "General assessment guidelines only"
    ],
    "phContextTip": "-"
  },
  {
    "id": "test-39-tat",
    "name": "Thematic Apperception Test (TAT)",
    "acronym": "TAT",
    "type": "Projective Personality",
    "description": "• Reveal dominant drives, emotions, sentiments, complexes, and conflicts of personality through story narratives constructed around ambiguous picture cards\n\n• Based on Murray's need-press theory of personality",
    "clinicalUtility": "Author/Key Figure: Henry A. Murray\n• Christiana D. Morgan\n\nAdministration Mode: INDIVIDUAL\n\nProfessional Training Level: LEVEL C\n\nTarget Population Age Range: 5 - 79 years\n\nItem Volume Count: 31 picture cards total\n\nCompletion Timeline: 2 sessions of 1 hour each\n\nScoring Metrics & Standard Scores:\n• No single universal scoring system",
    "keyScales": [
      "General assessment guidelines only"
    ],
    "phContextTip": "-"
  },
  {
    "id": "test-40-cat-a",
    "name": "Children's Apperception Test (CAT-A)",
    "acronym": "CAT-A",
    "type": "Objective Personality",
    "description": "• For children that uses animal pictures in human social contexts to elicit stories\n\n• Designed to understand psychodynamic processes, needs, conflicts, drives, and interpersonal dynamics in young children",
    "clinicalUtility": "Author/Key Figure: Leopold Bellak\n• Sonya Sorel Bellak\n\nAdministration Mode: INDIVIDUAL\n\nProfessional Training Level: LEVEL C\n\nTarget Population Age Range: 3 - 10 years\n\nItem Volume Count: 10 picture cards depicting animals in human social situations (eating, playing, sleeping, etc.)\n\nCompletion Timeline: 20 - 45 minutes\n\nScoring Metrics & Standard Scores:\n• Qualitative / clinical",
    "keyScales": [
      "General assessment guidelines only"
    ],
    "phContextTip": "-"
  },
  {
    "id": "test-41-ht",
    "name": "House-Tree-Person (HTP) Test",
    "acronym": "HT",
    "type": "Projective Personality",
    "description": "• Assesses personality functioning, emotional adjustment, and cognitive ability\n\n• Each drawing is interpreted as a symbolic representation of different life domains",
    "clinicalUtility": "Author/Key Figure: John N. Buck\n• Emmanuel Hammer\n\nAdministration Mode: INDIVIDUAL\n\nProfessional Training Level: LEVEL C\n\nTarget Population Age Range: 3+ years\n\nItem Volume Count: 3 drawings (House, Tree, Person)\n\nCompletion Timeline: Untimed\n\nScoring Metrics & Standard Scores:\n• Quantitative + qualitative",
    "keyScales": [
      "General assessment guidelines only"
    ],
    "phContextTip": "-"
  },
  {
    "id": "test-42-kfdt",
    "name": "Kinetic Family Drawing (KFD) Test",
    "acronym": "KFDT",
    "type": "Objective Personality",
    "description": "• Assesses a child's perception of family dynamics, interpersonal relationships, self-concept, and emotional functioning within the family system",
    "clinicalUtility": "Author/Key Figure: Robert C. Burns\n• S. Harvard Kaufman\n\nAdministration Mode: INDIVIDUAL\n\nProfessional Training Level: LEVEL C\n\nTarget Population Age Range: all ages\n\nItem Volume Count: 1 drawing (family members doing something) + optional clinical interview\n\nCompletion Timeline: Untimed\n\nScoring Metrics & Standard Scores:\n• Qualitative and semi-quantitative",
    "keyScales": [
      "General assessment guidelines only"
    ],
    "phContextTip": "-"
  },
  {
    "id": "test-43-risb",
    "name": "Rotter Incomplete Sentences Blank (RISB)",
    "acronym": "RISB",
    "type": "Objective Personality",
    "description": "• For assessing overall psychological adjustment and maladjustment in adolescents and adults",
    "clinicalUtility": "Author/Key Figure: Julian B. Rotter\n• Michael I. Lah\n• Janet E. Rafferty\n\nAdministration Mode: BOTH\n\nProfessional Training Level: LEVEL B\n\nTarget Population Age Range: high school, college, and adults\n\nItem Volume Count: 40 incomplete sentence stems\n\nCompletion Timeline: 20-40 minutes\n\nScoring Metrics & Standard Scores:\n• Each sentence completion is scored 0–6 against empirically derived gender-specific scoring manuals\n\n• Total score (0–240) is an index of maladjustment",
    "keyScales": [
      "General assessment guidelines only"
    ],
    "phContextTip": "-"
  },
  {
    "id": "test-44-ssct",
    "name": "Sacks Sentence Completion Test (SSCT)",
    "acronym": "SSCT",
    "type": "Projective Personality",
    "description": "• Used to identify emotionally disturbed areas and plan therapeutic interventions",
    "clinicalUtility": "Author/Key Figure: Joseph M. Sacks\n• Sidney Levy\n\nAdministration Mode: BOTH\n\nProfessional Training Level: LEVEL C\n\nTarget Population Age Range: adults\n\nItem Volume Count: 60 incomplete sentence stems\n\n4 domains:\nfamily, sex, interpersonal relationship, self-concept\n\nCompletion Timeline: 20 - 40 minutes\n\nScoring Metrics & Standard Scores:\n• Each item response is rated for degree of disturbance",
    "keyScales": [
      "General assessment guidelines only"
    ],
    "phContextTip": "-"
  },
  {
    "id": "test-45-wat",
    "name": "Word Association Test (WAT)",
    "acronym": "WAT",
    "type": "Objective Personality",
    "description": "• To uncover unconscious complexes, repressed memories, and emotional conflicts by analyzing disruptions in word-association responses\n\n• Originally used to diagnose schizophrenic thought patterns\n\n• Later applied to forensic, personality, and psychoanalytic contexts",
    "clinicalUtility": "Author/Key Figure: Originally developed by F. Galton\n• Was first to apply by E. Kraeplin to study of abnormality\n• Later applied by Carl Jung in his psychotherapy\n\nAdministration Mode: INDIVIDUAL\n\nProfessional Training Level: LEVEL C\n\nTarget Population Age Range: 7+ years\n\nItem Volume Count: 60 words\n\nCompletion Timeline: 15 minutes, 15 seconds per word\n\nScoring Metrics & Standard Scores:\n• Responses analyzed for Complex Indicators",
    "keyScales": [
      "General assessment guidelines only"
    ],
    "phContextTip": "-"
  },
  {
    "id": "test-46-s",
    "name": "Scenotest",
    "acronym": "S",
    "type": "Objective Personality",
    "description": "• A projective play technique using 3D materials (flexible human figures and accessories) for diagnostic and therapeutic purposes\n\n• Reveals unconscious thoughts, conflicts, and personality structure in children and adolescents, particularly when verbal expression is limited",
    "clinicalUtility": "Author/Key Figure: Gerhild Irmgard Elisabeth von Staabs\n\nAdministration Mode: INDIVIDUAL\n\nProfessional Training Level: LEVEL C\n\nTarget Population Age Range: all ages\n\nItem Volume Count: Standardized kit\n\nCompletion Timeline: Untimed\n\nScoring Metrics & Standard Scores:\n• Qualitative/clinical",
    "keyScales": [
      "General assessment guidelines only"
    ],
    "phContextTip": "-"
  },
  {
    "id": "test-47-oasis-3",
    "name": "Occupational Aptitude Survey and Interest Schedule, Third Edition (OASIS-3)",
    "acronym": "OASIS-3",
    "type": "Vocational/Specialty",
    "description": "• Designed to assist students and adults in self-exploration, vocational exploration, and career development",
    "clinicalUtility": "Author/Key Figure: Randall M. Parker\n\nAdministration Mode: BOTH\n\nProfessional Training Level: LEVEL A\n\nTarget Population Age Range: Grades 8 - 12 and postsecondary/adult learners\n\nItem Volume Count: 2 separate tests:\n\nAptitude Survey (AS)\n5 timed substests\n\nInterest Schedule (IS)\n240 items\n\nCompletion Timeline: 30 - 45 minutes per instrument\n\nScoring Metrics & Standard Scores:\n• Aptitude Survey: standard scores (mean=100, SD=15) and percentile ranks using norm tables in the examiner's manual\n\n• Interest Schedule: converted to percentile ranks",
    "keyScales": [
      "General Ability (GA)\nA composite measure of overall cognitive aptitude. \n[High: strong overall cognitive aptitude • well-suited for occupations requiring complex reasoning, higher education, and professional/managerial roles | Low: limited general cognitive ability as measured • better suited for concrete, structured occupations with less cognitive demand • may need additional academic support or vocational training]",
      "Verbal Aptitude (V)\nAbility to understand and use words effectively. \n[High: strong verbal skills • suited for language-intensive occupations such as writing, teaching, law, social work, counseling, or customer-facing roles requiring clear communication | Low: weaker verbal ability • may struggle with language-heavy tasks • better suited for nonverbal, technical, or manual occupations with minimal reading/writing demands]",
      "Numerical Aptitude (N)\nAbility to perform arithmetic operations accurately and to reason quantitatively. \n[High: strong mathematical aptitude • suited for careers in accounting, engineering, science, data analysis, banking, or any field requiring significant quantitative reasoning | Low: lower numerical ability • may find math-intensive tasks difficult • better suited for occupations with minimal quantitative requirements such as manual trades or service roles]",
      "Spatial Aptitude (S)\nAbility to mentally visualize and manipulate 2D and 3D figures. \n[High: strong spatial reasoning • well-suited for careers in drafting, architecture, design, engineering, mechanics, surgery, or any field requiring 3D visualization | Low: limited spatial aptitude • tasks involving blueprints, assembly, or geometric reasoning may be challenging • better suited for verbal or clerical roles]",
      "Perceptual Aptitude (P)\nAbility to rapidly and accurately compare visual details. \n[High: high perceptual speed and accuracy • suited for occupations requiring meticulous detail work such as proofreading, quality control, data entry, lab work, or filing | Low: slower or less accurate perceptual processing • occupations demanding rapid visual discrimination may be challenging • more suited for paced or self-directed tasks]",
      "Manual Dexterity (M)\nSpeed and coordination of simple hand and finger movements. \n[High: high motor speed and dexterity • suited for occupations requiring rapid and precise hand movements such as assembly, manufacturing, clerical work, surgery, or skilled trades | Low: lower motor speed • may find rapid manual tasks difficult • better suited for occupations without a heavy emphasis on hand speed or fine motor precision]",
      "INTEREST FACTORS",
      "Artistic (ART) \n[High: strong preference for creative, expressive work • likely drawn to careers in fine arts, graphic design, music, acting, writing, photography, interior design, or other creative fields | Low: little interest in purely creative or aesthetic activities • prefers structured, concrete, or procedural tasks over open-ended artistic expression]",
      "Scientific (SCI) \n[High: strongly drawn to research, analysis, and investigation • suited for careers in biology, chemistry, medicine, psychology, research, environmental science, or laboratory work | Low: little interest in scientific investigation or analytical research • prefers applied, hands-on, or social occupations over theoretical or laboratory-based work]",
      "Nature (NAT) \n[High: drawn to outdoor work and natural environments • suited for careers in agriculture, forestry, wildlife management, veterinary science, horticulture, or conservation | Low: little interest in outdoor or nature-based work • prefers indoor, technical, or social environments over animal or plant-related occupations]",
      "Protective (PRO) \n[High: strongly drawn to protective and enforcement roles • suited for careers in law enforcement, firefighting, security, military, border patrol, emergency services, or corrections | Low: little interest in protective or enforcement work • prefers other occupational domains and may find high-risk, authority-based roles unappealing]",
      "Mechanical (MEC) \n[High: strong interest in mechanical and technical work • suited for careers in engineering, auto mechanics, aviation, electronics, HVAC, construction, or manufacturing | Low: little interest in mechanical tasks or working with equipment • prefers non-mechanical, social, or cognitive occupations]",
      "Industrial (IND) \n[High: drawn to structured, production-oriented work • suited for careers in assembly, factory work, packaging, machine operation, or quality control | Low: little interest in repetitive industrial tasks • prefers varied, intellectual, or social work environments]",
      "Business Detail (BUS) \n[High: strong preference for clerical and administrative work • suited for careers in bookkeeping, data entry, records management, administrative assistance, banking, or office coordination | Low: little interest in detail-oriented, clerical, or administrative tasks • prefers more variable, interpersonal, or creative work environments]",
      "Selling (SEL) \n[High: drawn to persuasive, sales-oriented work • suited for careers in retail sales, real estate, insurance, marketing, advertising, or any role involving promotion and persuasion | Low: little interest in sales or persuasion • prefers occupational roles that do not require actively promoting products or convincing others to make purchases]",
      "Accommodating (ACC) \n[High: strong interest in service and hospitality roles • suited for careers in food service, hotel management, flight attending, customer service, event planning, or personal care | Low: little interest in service or hospitality work • may prefer more independent, technical, or analytical roles over direct customer accommodation]",
      "Humanitarian (HUM) \n[High: strongly drawn to helping professions • suited for careers in counseling, social work, nursing, education, rehabilitation, community services, or mental health | Low: little interest in direct helping or caregiving roles • prefers tasks that do not primarily involve emotional support, teaching, or social service]",
      "Leading-Influencing (LEA) \n[High: drawn to leadership and management roles • suited for careers in administration, business management, law, politics, consulting, entrepreneurship, or executive functions | Low: little interest in directing others or holding authority roles • prefers individual contributor, technical, or support roles over managerial or leadership positions]",
      "Physical Performing (PHY) \n[High: strong interest in physical and athletic work • suited for careers in sports, coaching, personal training, dance, military fitness, physical therapy, or physically demanding trades | Low: little interest in physically demanding or performance-based roles • prefers sedentary, cognitive, or administrative occupational settings]"
    ],
    "phContextTip": "• Designed to be cost- and time-effective\n\n• Suitable for use with both handicapped, non-handicapped, and disadvantaged students"
  },
  {
    "id": "test-48-wms-iv",
    "name": "Wechsler Memory Scale, Fourth Edition (WMS-IV)",
    "acronym": "WMS-IV",
    "type": "Cognitive/Intelligence",
    "description": "• Designed as a comprehensive neuropsychological instrument to measure different memory functions in individuals\n\n• Assists in assessing, diagnosing, and monitoring clinical conditions characterized by memory deficits → Alzheimer's disease, traumatic brain injury (TBI), dementia, and other neurological disorders",
    "clinicalUtility": "Author/Key Figure: David Wechsler\n\nAdministration Mode: INDIVIDUAL\n\nProfessional Training Level: LEVEL C\n\nTarget Population Age Range: 16 - 90 years, 11 months\n\nAdult Battery:\n16:69\n\nOlder Adult Battery:\n70:90\n\nItem Volume Count: Varies, depends on the specific battery version, the client's age, and standard basal and ceiling rules\n\nCompletion Timeline: 45 - 60 minutes for primary subtests with a mandatory 20-30 mnutes delay interval\n\nScoring Metrics & Standard Scores:\n• Standard Scaled Scores:\n          Mean = 10\n          SD = 3\n\n• Index Scores:\n          Mean = 100\n          SD = 15",
    "keyScales": [
      "Auditory Memory Index (AMI)\nEvaluates both immediate and delayed recall. \n[High: exceptional capability to recall verbally presented information, including contextual stories and explicit spoken word pairings | Low: severe structural or functional deficits in processing vocal cues, retaining spoken conversations, or utilizing verbal mnemonic techniques]",
      "Visual Memory Index (VMI)\nMeasures memory for visual details and spatial locations. \n[High: superior non-verbal abstract retrieval • easily remembers geometric configurations, abstract layout arrays, maps, and visual details | Low: vulnerabilities in processing complex visual scenes, remembering facial/spatial configurations, or recreating visual schemas from memory]",
      "Visual Working Memory Index (VWMI)\nMeasures the ability to temporarily hold and actively manipulate visual information (mental tracking). \n[High: highly developed dynamic mental visual workspace • high capacity to temporarily hold, manipulate, and structurally alter spatial orientations online | Low: severe operational limits in short-term spatial storage; easily loses place during active sequencing tasks or multi-layered spatial directions]",
      "Immediate Memory Index (IMI)\nMeasures the initial encoding capacity and ability to recall information right after it is presented. \n[High: flawless immediate encodement of novel incoming data • retains and mimics verbal and visual stimuli smoothly directly following initial exposure | Low: immediate registration failure. Information is dropped or distorted before it can ever be transferred to downstream consolidation networks]",
      "Delayed Memory Index (DMI)\nEvaluates delayed performance across both Auditory and Visual modalities. \n[High: intact, highly robust consolidation and long-term storage mechanisms | Low: rapid memory decay or structural retrieval failure • highlights a potential inability to convert daily tracking events into stable long-term records]"
    ],
    "phContextTip": "• standard WMS-IV contains 7 subtests\n\n• 5 Primary Index Scales:\n         Auditory Memory Index\n         Visual Memory Index\n         Visual Working Memory Index\n         Immediate Memory Index\n         Delayed Memory Index\n\n• Brief Cognitive Status Exam (BCSE) - optional screening tool which evaluates global cognitive function before deep-dive memory testing begins\n\n• Standardized and co-normed directly alongside the WAIS-IV"
  },
  {
    "id": "test-49-ktea-3",
    "name": "Kaufman Test of Educational Achievement, Third Edition (KTEA-3)",
    "acronym": "KTEA-3",
    "type": "Cognitive/Intelligence",
    "description": "• Used for diagnosing learning disabilities, identifying strengths and weaknesses, and monitoring academic progress in children, adolescents, and young adults",
    "clinicalUtility": "Author/Key Figure: Alan S. Kaufman\n• Nadeen L. Kaufman\n\nAdministration Mode: INDIVIDUAL\n\nProfessional Training Level: LEVEL C\n\nTarget Population Age Range: 4 years - 25 years, 11 months\n\nItem Volume Count: 19 subtests across 2 parallel forms (A & B)\n\nCompletion Timeline: 15 - 85 minutes for ASB composite\n\nScoring Metrics & Standard Scores:\n• Standard Scores:\n          Mean = 100\n          SD = 15\n\n• Also yields percentile ranks, age and grade equivalents, stanines, normal curve equivalents (NCEs), and Growth Scale Values (GSVs)",
    "keyScales": [
      "Reading Composite (RC) \n[High: strong word recognition and reading comprehension • proficient decoding and text understanding | Low: reading difficulties • possible dyslexia, comprehension deficits, or inadequate phonological awareness]",
      "Math Composite (MC) \n[High: solid math reasoning, computation, and application • strong numerical fluency | Low: math learning disability (dyscalculia) • difficulties with computation, concepts, or practical problem-solving]",
      "Written Language Composite (WLC) \n[High: strong written expression and spelling • organized and mechanically accurate writing | Low: written language disorder • struggles with spelling rules, sentence construction, or written organization]",
      "Oral Language Composite (OLC) \n[High: strong verbal expression and listening comprehension • effective communication | Low: language processing difficulties • limited vocabulary or difficulty following oral directions]",
      "Comprehensive Achievement Composite (CAC) \n[High: broadly strong academic achievement across all domains | Low: widespread academic underachievement • may indicate intellectual disability or multiple learning disabilities]"
    ],
    "phContextTip": "• grounded in Cattell-Horn-Carroll (CHC) theory of cognitive abilities"
  },
  {
    "id": "test-50-wj v cog",
    "name": "Woodcock-Johnson V Tests of Cognitive Abilities (WJ V COG)",
    "acronym": "WJ V COG",
    "type": "Cognitive/Intelligence",
    "description": "• Measures broad and narrow cognitive abilities including fluid reasoning, comprehension-knowledge, short-term working memory, visual-spatial processing, auditory processing, long-term retrieval, and processing speed\n\n• Used for identifying cognitive strengths and weaknesses, learning disabilities, giftedness, and for educational and clinical planning",
    "clinicalUtility": "Author/Key Figure: Richard W. Woodcock\n• Kevin S. McGrew\n• Nancy Mather\n• Fredrick A. Schrank\n\nAdministration Mode: INDIVIDUAL\n\nProfessional Training Level: LEVEL C\n\nTarget Population Age Range: 2 - 90+ years\n\nItem Volume Count: 20 tests:\nstandard set - 14\nextended set - 6\n\nCompletion Timeline: -\n\nScoring Metrics & Standard Scores:\n• Standard Scores:\n          Mean = 100\n          SD = 15\n\n• Percentile ranks, age and grade equivalents, Relative Proficiency Index (RPI), W-scale scores, and Normal Curve Equivalents (NCEs)",
    "keyScales": [
      "General Intellectual Ability (GIA)\nOverall intelligence composite. \n[High: above-average overall cognitive ability • strong intellectual functioning | Low: below-average general intelligence • may indicate intellectual disability or significant cognitive delay]",
      "Fluid Reasoning (Gf)\nInductive/deductive reasoning. \n[High: strong ability to solve novel problems • high capacity for abstract thinking and inductive/deductive reasoning | Low: difficulty solving unfamiliar problems • challenges in tasks requiring novel reasoning]",
      "Comprehension-Knowledge (Gc)\nAccumulated knowledge and verbal ability. \n[High: broad verbal knowledge and vocabulary • high accumulated academic learning | Low: limited acquired knowledge • may reflect educational deprivation or language-based learning disability]",
      "Short-Term Working Memory (Gwm)\nCapacity to hold and use information in immediate awareness. \n[High: strong capacity to hold and manipulate information • good attentional resources | Low: working memory deficits • often associated with ADHD, reading difficulties, and math learning disabilities]",
      "Visual-Spatial Processing (Gv)\nAbility to perceive, analyze, and mentally manipulate visual patterns. \n[High: strong visual perception and mental rotation • good spatial reasoning | Low: nonverbal learning disability • difficulty with visual-spatial tasks, maps, geometry, and visual organization]",
      "Auditory Processing (Ga)\nAbility to discriminate, analyze, and synthesize auditory stimuli. \n[High: strong phonological processing and auditory discrimination • excellent sound-symbol relationships | Low: auditory processing disorder • phonological weaknesses linked to dyslexia and reading difficulties]",
      "Long-Term Retrieval (Glr)\nAbility to store and fluently retrieve information over time. \n[High: efficient storage and retrieval of learned information • strong fluency | Low: slow or inefficient recall • impacts foreign language learning, reading fluency, and associative memory]",
      "Processing Speed (Gs)\nSpeed and efficiency of cognitive processing under pressure. \n[High: fast, efficient, and accurate cognitive processing • strong automaticity | Low: slow processing • affects reading fluency, math automaticity, and timed academic tasks]"
    ],
    "phContextTip": "• only major intelligence battery structured directly around CHC theory"
  },
  {
    "id": "test-51-wj iv ach",
    "name": "Woodcock-Johnson IV Tests of Achievement (WJ IV ACH)",
    "acronym": "WJ IV ACH",
    "type": "Cognitive/Intelligence",
    "description": "• Used to identify academic strengths and weaknesses, diagnose learning disabilities, qualify students for special education, evaluate response to intervention, and conduct ability-achievement discrepancy analyses",
    "clinicalUtility": "Author/Key Figure: Richard W. Woodcock\n• Kevin S. McGrew\n• Nancy Mather\n• Fredrick A. Schrank\n\nAdministration Mode: INDIVIDUAL\n\nProfessional Training Level: LEVEL B\n\nTarget Population Age Range: 2 - 90+ years\n\nItem Volume Count: 20 tests in total\n\nCompletion Timeline: 60 - 90 minutes for standard battery\n\nScoring Metrics & Standard Scores:\n• Standard Scores:\n          Mean = 100\n          SD = 15\n\n• Percentile ranks, age and grade equivalents, Relative Proficiency Index (RPI), W-scale, NCEs",
    "keyScales": [
      "Broad Reading (BRS) \n[High: strong word recognition, reading fluency, and comprehension • proficient overall reading | Low: reading disorder • possible dyslexia • difficulties across decoding, fluency, or comprehension]",
      "Broad Mathematics (BM) \n[High: strong arithmetic, math reasoning, and fluency • solid mathematical foundation | Low: math learning disability (dyscalculia) • difficulty with calculation, application, or math concepts]",
      "Broad Written Language (BWL) \n[High: strong spelling, written composition, and writing fluency | Low: written language disorder • struggles with spelling accuracy, written expression, or writing speed]",
      "Oral Language (ORL) \n[High: strong verbal expression and auditory comprehension • effective use of language | Low: oral language deficit • may indicate language processing disorder or limited language exposure]",
      "Academic Knowledge (ACA) \n[High: broad content-area knowledge across science, social studies, humanities | Low: limited academic knowledge base • may reflect gaps in schooling or exposure]"
    ],
    "phContextTip": "• 3 parallel forms (A, B, C)"
  }
];
