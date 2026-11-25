import { Schema, model, Document, Types } from 'mongoose';
import { ICitation } from '@e-ayurveda/types';

export interface IChatMessageSubDoc {
  sender: 'user' | 'assistant' | 'system';
  content: string;
  citations: ICitation[];
  isRedFlagEscalation: boolean;
  createdAt: Date;
}

export interface IChatSessionDocument extends Document {
  userId?: Types.ObjectId;
  title: string;
  language: 'en' | 'hi' | 'kn';
  category: 'general' | 'prakriti' | 'symptoms' | 'herbs' | 'diet';
  messages: IChatMessageSubDoc[];
  createdAt: Date;
  updatedAt: Date;
}

const chatMessageSchema = new Schema<IChatMessageSubDoc>(
  {
    sender: {
      type: String,
      enum: ['user', 'assistant', 'system'],
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    citations: [
      {
        sourceTitle: String,
        excerpt: String,
        chapterOrVerse: String,
      },
    ],
    isRedFlagEscalation: {
      type: Boolean,
      default: false,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: true }
);

const chatSessionSchema = new Schema<IChatSessionDocument>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      index: true,
    },
    title: {
      type: String,
      required: true,
      default: 'Ayurvedic Consultation Inquiry',
    },
    language: {
      type: String,
      enum: ['en', 'hi', 'kn'],
      default: 'en',
    },
    category: {
      type: String,
      enum: ['general', 'prakriti', 'symptoms', 'herbs', 'diet'],
      default: 'general',
    },
    messages: [chatMessageSchema],
  },
  {
    timestamps: true,
  }
);

export const ChatSession = model<IChatSessionDocument>('ChatSession', chatSessionSchema);
