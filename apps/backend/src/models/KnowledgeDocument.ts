import { Schema, model, Document, Types } from 'mongoose';

export interface IKnowledgeDocumentModel extends Document {
  title: string;
  classicalTextSource:
    | 'Charaka Samhita'
    | 'Sushruta Samhita'
    | 'Ashtanga Hridaya'
    | 'Bhavaprakasha'
    | 'Sarangadhara Samhita'
    | 'Modern Clinical Research';
  author: string;
  language: string;
  category: 'doshas' | 'herbs' | 'pathology' | 'therapeutics' | 'dietetics';
  totalChunks: number;
  createdAt: Date;
  updatedAt: Date;
}

const knowledgeDocumentSchema = new Schema<IKnowledgeDocumentModel>(
  {
    title: { type: String, required: true, index: true },
    classicalTextSource: {
      type: String,
      required: true,
      enum: [
        'Charaka Samhita',
        'Sushruta Samhita',
        'Ashtanga Hridaya',
        'Bhavaprakasha',
        'Sarangadhara Samhita',
        'Modern Clinical Research',
      ],
      index: true,
    },
    author: String,
    language: { type: String, default: 'Sanskrit/English' },
    category: {
      type: String,
      enum: ['doshas', 'herbs', 'pathology', 'therapeutics', 'dietetics'],
      required: true,
      index: true,
    },
    totalChunks: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const KnowledgeDocument = model<IKnowledgeDocumentModel>(
  'KnowledgeDocument',
  knowledgeDocumentSchema
);

export interface IKnowledgeChunkModel extends Document {
  documentId: Types.ObjectId;
  chunkText: string;
  chunkIndex: number;
  embedding: number[];
  keywords: string[];
  metadata: {
    section?: string;
    chapter?: string;
    verses?: string;
    sourceTitle?: string;
  };
  createdAt: Date;
}

const knowledgeChunkSchema = new Schema<IKnowledgeChunkModel>(
  {
    documentId: {
      type: Schema.Types.ObjectId,
      ref: 'KnowledgeDocument',
      required: true,
      index: true,
    },
    chunkText: {
      type: String,
      required: true,
    },
    chunkIndex: {
      type: Number,
      required: true,
    },
    embedding: {
      type: [Number],
      default: [],
    },
    keywords: [String],
    metadata: {
      section: String,
      chapter: String,
      verses: String,
      sourceTitle: String,
    },
  },
  { timestamps: true }
);

knowledgeChunkSchema.index({ chunkText: 'text', keywords: 'text' });

export const KnowledgeChunk = model<IKnowledgeChunkModel>(
  'KnowledgeChunk',
  knowledgeChunkSchema
);
