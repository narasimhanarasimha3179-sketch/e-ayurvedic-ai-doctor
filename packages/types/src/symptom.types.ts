export interface ISymptomEntry {
  symptomName: string;
  severity: 'mild' | 'moderate' | 'severe';
  duration: string; // e.g. "2 days", "1 week"
  notes?: string;
}

export interface ISymptomAnalysisResult {
  isEmergency: boolean;
  emergencyAlert?: string;
  associatedDoshas: string[];
  ayurvedicInterpretation: string;
  recommendedHerbs: string[];
  lifestyleTips: string[];
  disclaimer: string;
  requiresDoctorConsultation: boolean;
}

export interface ISymptomAssessment {
  _id: string;
  userId: string;
  symptoms: ISymptomEntry[];
  result: ISymptomAnalysisResult;
  createdAt: string;
}
