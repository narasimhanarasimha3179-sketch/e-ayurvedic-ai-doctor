export type DoshaType = 'Vata' | 'Pitta' | 'Kapha';

export type PrakritiClassification =
  | 'Vata'
  | 'Pitta'
  | 'Kapha'
  | 'Vata-Pitta'
  | 'Pitta-Kapha'
  | 'Vata-Kapha'
  | 'Tridoshic';

export interface IPrakritiQuestionOption {
  optionId: string;
  text: string;
  dosha: DoshaType;
}

export interface IPrakritiQuestion {
  id: string;
  category: 'physical' | 'physiological' | 'psychological';
  question: string;
  options: IPrakritiQuestionOption[];
}

export interface IPrakritiCalculationResult {
  vataScore: number;
  pittaScore: number;
  kaphaScore: number;
  vataPercentage: number;
  pittaPercentage: number;
  kaphaPercentage: number;
  primaryDosha: PrakritiClassification;
  secondaryDosha?: DoshaType;
  characteristics: string[];
  dietaryGuidance: string[];
  lifestyleGuidance: string[];
}

export interface IPrakritiAssessment {
  _id: string;
  userId: string;
  answers: {
    questionId: string;
    selectedOption: string;
    doshaImpact: DoshaType;
  }[];
  result: IPrakritiCalculationResult;
  assessedAt: string;
}
