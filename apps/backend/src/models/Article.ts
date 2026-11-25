import { Schema, model, Document, Types } from 'mongoose';

export interface IArticleDocument extends Document {
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  authorId?: Types.ObjectId;
  category: 'dinacharya' | 'ritucharya' | 'prakriti' | 'herbal_remedies' | 'yoga_pranayama';
  tags: string[];
  coverImageUrl?: string;
  isPublished: boolean;
  language: 'en' | 'hi' | 'kn';
  publishedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const articleSchema = new Schema<IArticleDocument>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
    },
    content: {
      type: String,
      required: true,
    },
    excerpt: {
      type: String,
      required: true,
    },
    authorId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    category: {
      type: String,
      enum: ['dinacharya', 'ritucharya', 'prakriti', 'herbal_remedies', 'yoga_pranayama'],
      required: true,
      index: true,
    },
    tags: [String],
    coverImageUrl: String,
    isPublished: {
      type: Boolean,
      default: true,
      index: true,
    },
    language: {
      type: String,
      enum: ['en', 'hi', 'kn'],
      default: 'en',
    },
    publishedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

articleSchema.index({ title: 'text', content: 'text', tags: 'text' });

export const Article = model<IArticleDocument>('Article', articleSchema);
