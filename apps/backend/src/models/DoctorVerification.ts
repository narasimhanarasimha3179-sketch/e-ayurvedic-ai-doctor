import { Schema, model, Document, Types } from 'mongoose';

export interface IDoctorVerificationDocument extends Document {
  doctorId: Types.ObjectId;
  documentType: 'degree_certificate' | 'registration_council_cert' | 'id_proof' | 'other';
  documentUrl: string;
  submittedAt: Date;
  verifiedByAdminId?: Types.ObjectId;
  verificationDate?: Date;
  status: 'pending' | 'approved' | 'rejected';
  adminNotes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const doctorVerificationSchema = new Schema<IDoctorVerificationDocument>(
  {
    doctorId: {
      type: Schema.Types.ObjectId,
      ref: 'DoctorProfile',
      required: true,
      index: true,
    },
    documentType: {
      type: String,
      enum: ['degree_certificate', 'registration_council_cert', 'id_proof', 'other'],
      required: true,
    },
    documentUrl: {
      type: String,
      required: true,
    },
    submittedAt: {
      type: Date,
      default: Date.now,
    },
    verifiedByAdminId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    verificationDate: Date,
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
      index: true,
    },
    adminNotes: String,
  },
  {
    timestamps: true,
  }
);

export const DoctorVerification = model<IDoctorVerificationDocument>(
  'DoctorVerification',
  doctorVerificationSchema
);
