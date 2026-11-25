import { Schema, model, Document, Types } from 'mongoose';
import { IAyurvedicPrescription, IAyurvedicNidana } from '@e-ayurveda/types';

export interface IConsultationDocument extends Document {
  appointmentId: Types.ObjectId;
  patientId: Types.ObjectId;
  doctorId: Types.ObjectId;
  symptomsReported: string[];
  clinicalDiagnosis: string;
  ayurvedicNidana: IAyurvedicNidana;
  treatmentPlan: string;
  ayurvedicPrescriptions: IAyurvedicPrescription[];
  dietaryAdvice: string[];
  lifestyleAdvice: string[];
  followUpDate?: Date;
  completedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const consultationSchema = new Schema<IConsultationDocument>(
  {
    appointmentId: {
      type: Schema.Types.ObjectId,
      ref: 'Appointment',
      required: true,
      unique: true,
      index: true,
    },
    patientId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    doctorId: {
      type: Schema.Types.ObjectId,
      ref: 'DoctorProfile',
      required: true,
      index: true,
    },
    symptomsReported: [String],
    clinicalDiagnosis: {
      type: String,
      required: true,
    },
    ayurvedicNidana: {
      doshaInvolvement: [String],
      dushya: String,
      agniStatus: String,
    },
    treatmentPlan: {
      type: String,
      required: true,
    },
    ayurvedicPrescriptions: [
      {
        medicineName: { type: String, required: true },
        dosage: { type: String, required: true },
        formulation: { type: String, required: true },
        timing: { type: String, required: true },
        anupana: { type: String, required: true },
        durationDays: { type: Number, required: true },
        instructions: String,
      },
    ],
    dietaryAdvice: [String],
    lifestyleAdvice: [String],
    followUpDate: Date,
    completedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

export const Consultation = model<IConsultationDocument>('Consultation', consultationSchema);
