import { Schema, model, Document, Types } from 'mongoose';
import { DoctorVerificationStatus } from '@e-ayurveda/types';

export interface IDoctorProfileDocument extends Document {
  userId: Types.ObjectId;
  medicalRegistrationNumber: string;
  stateMedicalCouncil: string;
  yearOfRegistration: number;
  qualifications: {
    degree: string;
    institution: string;
    year: number;
  }[];
  specializations: string[];
  experienceYears: number;
  bio: string;
  consultationFee: number;
  languagesSpoken: string[];
  verificationStatus: DoctorVerificationStatus;
  averageRating: number;
  totalRatings: number;
  profileImageUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

const doctorProfileSchema = new Schema<IDoctorProfileDocument>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true,
    },
    medicalRegistrationNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true,
    },
    stateMedicalCouncil: {
      type: String,
      required: true,
      trim: true,
    },
    yearOfRegistration: {
      type: Number,
      required: true,
    },
    qualifications: [
      {
        degree: { type: String, required: true },
        institution: { type: String, required: true },
        year: { type: Number, required: true },
      },
    ],
    specializations: {
      type: [String],
      required: true,
      default: ['Kayachikitsa'],
    },
    experienceYears: {
      type: Number,
      required: true,
      default: 0,
    },
    bio: {
      type: String,
      default: '',
    },
    consultationFee: {
      type: Number,
      required: true,
      default: 300,
    },
    languagesSpoken: {
      type: [String],
      default: ['English', 'Hindi'],
    },
    verificationStatus: {
      type: String,
      enum: ['pending', 'approved', 'rejected', 'suspended'],
      default: 'pending',
      index: true,
    },
    averageRating: {
      type: Number,
      default: 0,
    },
    totalRatings: {
      type: Number,
      default: 0,
    },
    profileImageUrl: String,
  },
  {
    timestamps: true,
  }
);

export const DoctorProfile = model<IDoctorProfileDocument>('DoctorProfile', doctorProfileSchema);
