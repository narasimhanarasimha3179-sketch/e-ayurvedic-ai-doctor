export interface IAyurvedicPrescription {
  medicineName: string;
  dosage: string;
  formulation: string; // e.g. "Churna", "Vati", "Kashaya"
  timing: string;      // e.g. "Before food", "After food"
  anupana: string;     // e.g. "Warm water", "Honey", "Milk"
  durationDays: number;
  instructions?: string;
}

export interface IAyurvedicNidana {
  doshaInvolvement: string[];
  dushya?: string;
  agniStatus?: string; // e.g. "Sama", "Vishama", "Tikshna", "Manda"
}

export interface IConsultation {
  _id: string;
  appointmentId: string;
  patientId: string;
  doctorId: string;
  symptomsReported: string[];
  clinicalDiagnosis: string;
  ayurvedicNidana: IAyurvedicNidana;
  treatmentPlan: string;
  ayurvedicPrescriptions: IAyurvedicPrescription[];
  dietaryAdvice: string[];
  lifestyleAdvice: string[];
  followUpDate?: string;
  completedAt: string;
}
