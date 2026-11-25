import { Schema, model, Document } from 'mongoose';
import { AyurvedicFormulation } from '@e-ayurveda/types';

export interface IMedicineDocument extends Document {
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
  createdAt: Date;
  updatedAt: Date;
}

const medicineSchema = new Schema<IMedicineDocument>(
  {
    name: {
      type: String,
      required: true,
      index: true,
      trim: true,
    },
    sanskritName: {
      type: String,
      required: true,
      trim: true,
    },
    commonName: {
      type: String,
      required: true,
      trim: true,
    },
    formulationType: {
      type: String,
      required: true,
      enum: ['Churna', 'Vati', 'Asava/Arishta', 'Taila', 'Ghrita', 'Kashaya', 'Avaleha', 'Bhasma'],
    },
    keyIngredients: [String],
    classicalIndications: [String],
    traditionalUses: {
      type: String,
      required: true,
    },
    safetyPrecautions: [String],
    contraindications: [String],
    knownInteractions: [String],
    classicalReferenceSource: {
      type: String,
      required: true,
    },
    standardDosageNotes: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

medicineSchema.index({ name: 'text', sanskritName: 'text', commonName: 'text', classicalIndications: 'text' });

export const Medicine = model<IMedicineDocument>('Medicine', medicineSchema);
