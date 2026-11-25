import { Schema, model, Document } from 'mongoose';
import { IAyurvedicProperties } from '@e-ayurveda/types';

export interface IMedicinalPlantDocument extends Document {
  botanicalName: string;
  sanskritName: string;
  commonNames: string[];
  ayurvedicProperties: IAyurvedicProperties;
  therapeuticUses: string[];
  partsUsed: string[];
  morphologyDescription: string;
  safetyWarnings: string[];
  referenceImageUrls: string[];
  createdAt: Date;
  updatedAt: Date;
}

const medicinalPlantSchema = new Schema<IMedicinalPlantDocument>(
  {
    botanicalName: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
    },
    sanskritName: {
      type: String,
      required: true,
      index: true,
      trim: true,
    },
    commonNames: [String],
    ayurvedicProperties: {
      rasa: [String],
      guna: [String],
      virya: String,
      vipaka: String,
      prabhava: String,
      doshaAction: String,
    },
    therapeuticUses: [String],
    partsUsed: [String],
    morphologyDescription: {
      type: String,
      required: true,
    },
    safetyWarnings: [String],
    referenceImageUrls: [String],
  },
  {
    timestamps: true,
  }
);

medicinalPlantSchema.index({ botanicalName: 'text', sanskritName: 'text', commonNames: 'text' });

export const MedicinalPlant = model<IMedicinalPlantDocument>('MedicinalPlant', medicinalPlantSchema);
