import { Schema, model, Document, Types } from 'mongoose';

export interface IComplaintDocument extends Document {
  complainantUserId: Types.ObjectId;
  targetUserId?: Types.ObjectId;
  category: 'doctor_conduct' | 'platform_issue' | 'billing' | 'privacy' | 'other';
  subject: string;
  description: string;
  status: 'open' | 'in_review' | 'resolved' | 'dismissed';
  resolutionNotes?: string;
  resolvedByAdminId?: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const complaintSchema = new Schema<IComplaintDocument>(
  {
    complainantUserId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    targetUserId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    category: {
      type: String,
      enum: ['doctor_conduct', 'platform_issue', 'billing', 'privacy', 'other'],
      required: true,
      index: true,
    },
    subject: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['open', 'in_review', 'resolved', 'dismissed'],
      default: 'open',
      index: true,
    },
    resolutionNotes: String,
    resolvedByAdminId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true,
  }
);

export const Complaint = model<IComplaintDocument>('Complaint', complaintSchema);
