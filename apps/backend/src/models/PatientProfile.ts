import { Schema, model, Document, Types } from 'mongoose';

export interface IPatientProfileDocument extends Document {
  userId: Types.ObjectId;
  dateOfBirth?: Date;
  gender?: 'male' | 'female' | 'other';
  bloodGroup?: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    postalCode?: string;
    country?: string;
  };
  emergencyContact?: {
    name: string;
    relationship: string;
    phoneNumber: string;
  };
  prakritiResult?: {
    primaryDosha: string;
    secondaryDosha?: string;
    vataScore: number;
    pittaScore: number;
    kaphaScore: number;
    assessedAt: Date;
  };
  createdAt: Date;
  updatedAt: Date;
}

const patientProfileSchema = new Schema<IPatientProfileDocument>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true,
    },
    dateOfBirth: Date,
    gender: {
      type: String,
      enum: ['male', 'female', 'other'],
    },
    bloodGroup: String,
    address: {
      street: String,
      city: String,
      state: String,
      postalCode: String,
      country: { type: String, default: 'India' },
    },
    emergencyContact: {
      name: String,
      relationship: String,
      phoneNumber: String,
    },
    prakritiResult: {
      primaryDosha: String,
      secondaryDosha: String,
      vataScore: Number,
      pittaScore: Number,
      kaphaScore: Number,
      assessedAt: Date,
    },
  },
  {
    timestamps: true,
  }
);

export const PatientProfile = model<IPatientProfileDocument>('PatientProfile', patientProfileSchema);
