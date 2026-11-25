export interface IAyurvedicProperties {
  rasa: string[];       // Taste (e.g. Madhura, Tikta, Kashaya)
  guna: string[];       // Attributes (e.g. Laghu, Ruksha)
  virya: string;        // Potency (Ushna / Shita)
  vipaka: string;       // Post-digestive effect (Madhura, Amla, Katu)
  prabhava?: string;    // Special action
  doshaAction: string;  // e.g. "Pacifies Vata and Kapha"
}

export interface IMedicinalPlant {
  _id: string;
  botanicalName: string;
  sanskritName: string;
  commonNames: string[];
  ayurvedicProperties: IAyurvedicProperties;
  therapeuticUses: string[];
  partsUsed: string[];
  morphologyDescription: string;
  safetyWarnings: string[];
  referenceImageUrls: string[];
}

export interface IPlantIdentificationResult {
  identifiedPlant: IMedicinalPlant | null;
  confidence: number;
  alternativeMatches: {
    plantName: string;
    botanicalName: string;
    confidence: number;
  }[];
  expertVerificationRequired: boolean;
  cautionaryNotice: string;
}
