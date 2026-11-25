import { Schema, model, Document, Types } from 'mongoose';

export interface ISymptomAssessmentDocument extends Document {
  userId: Types.ObjectId;
  symptoms: {
    symptomName: string;
    severity: 'mild' | 'moderate' | 'severe';
    duration: string;
    notes?: string;
  }[];
  associatedFactors: string[];
  possibleDoshaImbalance: string[];
  educationalSummary: string;
  isEmergency: boolean;
  emergencyEscalationMessage?: string;
  recommendedAction: string;
  createdAt: Date;
  updatedAt: Date;
}

const symptomAssessmentSchema = new Schema<ISymptomAssessmentDocument>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    symptoms: [
      {
        symptomName: { type: String, required: true },
        severity: { type: String, enum: ['mild', 'moderate', 'severe'], required: true },
        duration: { type: String, required: true },
        notes: String,
      },
    ],
    associatedFactors: [String],
    possibleDoshaImbalance: [String],
    educationalSummary: {
      type: String,
      required: true,
    },
    isEmergency: {
      type: Boolean,
      default: false,
      index: true,
    },
    emergencyEscalationMessage: String,
    recommendedAction: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export const SymptomAssessment = model<ISymptomAssessmentDocument>(
  'SymptomAssessment',
  symptomAssessmentSchema
);
