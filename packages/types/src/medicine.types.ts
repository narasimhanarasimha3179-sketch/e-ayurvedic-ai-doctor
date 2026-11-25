export type AyurvedicFormulation =
  | 'Churna'
  | 'Vati'
  | 'Asava/Arishta'
  | 'Taila'
  | 'Ghrita'
  | 'Kashaya'
  | 'Avaleha'
  | 'Bhasma';

export interface IAyurvedicMedicine {
  _id: string;
  name: string;
  sanskritName: string;
  commonName: string;
  formulationType: AyurvedicFormulation;
  keyIngredients: string[];
  classicalIndications: string[];
  traditionalUses: string;
  safetyPrecautions: string[];
  contraindications: string[];
  knownInteractions: string[];
  classicalReferenceSource: string;
  standardDosageNotes: string;
}
