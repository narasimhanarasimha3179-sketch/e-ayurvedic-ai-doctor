import { Schema, model, Document, Types } from 'mongoose';
import { AppointmentStatus, PaymentStatus } from '@e-ayurveda/types';

export interface IAppointmentDocument extends Document {
  patientId: Types.ObjectId;
  doctorId: Types.ObjectId;
  appointmentDate: Date;
  timeSlot: {
    startTime: string;
    endTime: string;
  };
  status: AppointmentStatus;
  reasonForVisit: string;
  consultationType: 'video' | 'in_person';
  feeAmount: number;
  paymentStatus: PaymentStatus;
  cancellationReason?: string;
  createdAt: Date;
  updatedAt: Date;
}

const appointmentSchema = new Schema<IAppointmentDocument>(
  {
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
    appointmentDate: {
      type: Date,
      required: true,
      index: true,
    },
    timeSlot: {
      startTime: { type: String, required: true },
      endTime: { type: String, required: true },
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'rejected', 'cancelled', 'completed', 'rescheduled'],
      default: 'pending',
      index: true,
    },
    reasonForVisit: {
      type: String,
      required: true,
    },
    consultationType: {
      type: String,
      enum: ['video', 'in_person'],
      default: 'video',
    },
    feeAmount: {
      type: Number,
      required: true,
      default: 0,
    },
    paymentStatus: {
      type: String,
      enum: ['unpaid', 'paid', 'refunded', 'exempt'],
      default: 'unpaid',
    },
    cancellationReason: String,
  },
  {
    timestamps: true,
  }
);

// Prevent double bookings for same doctor on same date & start time if status is confirmed or pending
appointmentSchema.index(
  { doctorId: 1, appointmentDate: 1, 'timeSlot.startTime': 1, status: 1 },
  { name: 'doctor_slot_conflict_idx' }
);

export const Appointment = model<IAppointmentDocument>('Appointment', appointmentSchema);
