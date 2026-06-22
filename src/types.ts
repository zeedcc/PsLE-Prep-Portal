export interface Question {
  id: string;
  subject: 'clinical' | 'assessment' | 'abnormal' | 'counseling' | 'ethics';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  reference?: string;
}

export interface CaseStudyVignette {
  id: string;
  title: string;
  age: number;
  gender: string;
  presentingProblems: string;
  historyOfPresentIllness: string;
  mentalStatusExam: string;
  expectedDiagnosis: string;
  suggestedInterventions: string[];
}

export interface PsychTest {
  id: string;
  name: string;
  acronym: string;
  type: 'Objective Personality' | 'Projective Personality' | 'Cognitive/Intelligence' | 'Neuropsychological' | 'Vocational/Specialty';
  description: string;
  clinicalUtility: string;
  keyScales: string[];
  phContextTip?: string; // Philippine context tips for the board exam
}

export interface StudyPlan {
  timeline: {
    week: number;
    focusArea: string;
    topics: string[];
    recommendedReadings: string[];
  }[];
  tips: string[];
}

export interface CaseEvaluationResult {
  accuracyScore: number; // out of 100
  criteriaFeedback: {
    diagnosis: string;
    rationale: string;
    differentialDiagnosis: string;
    recommendedAssessment: string;
    treatmentPlan: string;
  };
  clinicalGrade: 'Excellent (Pass)' | 'Satisfactory (Pass)' | 'Incomplete (Review Required)' | 'Needs Critical Realignment';
  professionalAnalysisMarkdown: string;
}
