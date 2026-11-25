import { Schema, model, Document, Types } from 'mongoose';
import { PrakritiClassification, DoshaType } from '@e-ayurveda/types';

export interface IPrakritiAssessmentDocument extends Document {
  userId: Types.ObjectId;
  answers: {
    questionId: string;
    selectedOption: string;
    doshaImpact: DoshaType;
  }[];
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
  assessedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const prakritiAssessmentSchema = new Schema<IPrakritiAssessmentDocument>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    answers: [
      {
        questionId: { type: String, required: true },
        selectedOption: { type: String, required: true },
        doshaImpact: { type: String, enum: ['Vata', 'Pitta', 'Kapha'], required: true },
      },
    ],
    vataScore: { type: Number, required: true },
    pittaScore: { type: Number, required: true },
    kaphaScore: { type: Number, required: true },
    vataPercentage: { type: Number, required: true },
    pittaPercentage: { type: Number, required: true },
    kaphaPercentage: { type: Number, required: true },
    primaryDosha: {
      type: String,
      required: true,
      enum: [
        'Vata',
        'Pitta',
        'Kapha',
        'Vata-Pitta',
        'Pitta-Kapha',
        'Vata-Kapha',
        'Tridoshic',
      ],
    },
    secondaryDosha: {
      type: String,
      enum: ['Vata', 'Pitta', 'Kapha'],
    },
    characteristics: [String],
    dietaryGuidance: [String],
    lifestyleGuidance: [String],
    assessedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

export const PrakritiAssessment = model<IPrakritiAssessmentDocument>(
  'PrakritiAssessment',
  prakritiAssessmentSchema
);
