import { Schema, model, Document, Types } from 'mongoose';

export interface INotificationDocument extends Document {
  recipientUserId: Types.ObjectId;
  title: string;
  message: string;
  type: 'appointment' | 'verification' | 'reminder' | 'system' | 'alert';
  data?: any;
  isRead: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const notificationSchema = new Schema<INotificationDocument>(
  {
    recipientUserId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ['appointment', 'verification', 'reminder', 'system', 'alert'],
      default: 'system',
      index: true,
    },
    data: {
      type: Schema.Types.Mixed,
    },
    isRead: {
      type: Boolean,
      default: false,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

export const Notification = model<INotificationDocument>('Notification', notificationSchema);
