import { Schema, model, Document, Types } from 'mongoose';

export interface IMedicalRecordDocument extends Document {
  patientId: Types.ObjectId;
  recordType: 'prescription' | 'lab_report' | 'imaging' | 'discharge_summary' | 'other';
  title: string;
  fileUrl: string;
  fileMimeType: string;
  fileSizeBytes: number;
  uploadedBy: Types.ObjectId;
  isPrivateToPatient: boolean;
  notes?: string;
  recordDate: Date;
  createdAt: Date;
  updatedAt: Date;
}

const medicalRecordSchema = new Schema<IMedicalRecordDocument>(
  {
    patientId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    recordType: {
      type: String,
      enum: ['prescription', 'lab_report', 'imaging', 'discharge_summary', 'other'],
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    fileUrl: {
      type: String,
      required: true,
    },
    fileMimeType: {
      type: String,
      required: true,
    },
    fileSizeBytes: {
      type: Number,
      required: true,
    },
    uploadedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    isPrivateToPatient: {
      type: Boolean,
      default: false,
    },
    notes: String,
    recordDate: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

export const MedicalRecord = model<IMedicalRecordDocument>('MedicalRecord', medicalRecordSchema);
