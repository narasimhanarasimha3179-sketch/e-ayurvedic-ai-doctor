import { Schema, model, Document, Types } from 'mongoose';

export interface IDoctorAvailabilityDocument extends Document {
  doctorId: Types.ObjectId;
  dayOfWeek: number; // 0 (Sunday) to 6 (Saturday)
  timeSlots: {
    startTime: string;
    endTime: string;
    maxPatients: number;
  }[];
  isActive: boolean;
  exceptionalLeaves: Date[];
  createdAt: Date;
  updatedAt: Date;
}

const doctorAvailabilitySchema = new Schema<IDoctorAvailabilityDocument>(
  {
    doctorId: {
      type: Schema.Types.ObjectId,
      ref: 'DoctorProfile',
      required: true,
      index: true,
    },
    dayOfWeek: {
      type: Number,
      required: true,
      min: 0,
      max: 6,
    },
    timeSlots: [
      {
        startTime: { type: String, required: true },
        endTime: { type: String, required: true },
        maxPatients: { type: Number, default: 1 },
      },
    ],
    isActive: {
      type: Boolean,
      default: true,
    },
    exceptionalLeaves: [Date],
  },
  {
    timestamps: true,
  }
);

export const DoctorAvailability = model<IDoctorAvailabilityDocument>(
  'DoctorAvailability',
  doctorAvailabilitySchema
);
