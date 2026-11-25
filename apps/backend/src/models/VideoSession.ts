import { Schema, model, Document, Types } from 'mongoose';

export interface IVideoSessionDocument extends Document {
  appointmentId: Types.ObjectId;
  roomId: string;
  doctorJoined: boolean;
  patientJoined: boolean;
  startedAt?: Date;
  endedAt?: Date;
  durationSeconds: number;
  status: 'waiting' | 'in_progress' | 'ended' | 'failed';
  createdAt: Date;
  updatedAt: Date;
}

const videoSessionSchema = new Schema<IVideoSessionDocument>(
  {
    appointmentId: {
      type: Schema.Types.ObjectId,
      ref: 'Appointment',
      required: true,
      unique: true,
      index: true,
    },
    roomId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    doctorJoined: {
      type: Boolean,
      default: false,
    },
    patientJoined: {
      type: Boolean,
      default: false,
    },
    startedAt: Date,
    endedAt: Date,
    durationSeconds: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ['waiting', 'in_progress', 'ended', 'failed'],
      default: 'waiting',
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

export const VideoSession = model<IVideoSessionDocument>('VideoSession', videoSessionSchema);
