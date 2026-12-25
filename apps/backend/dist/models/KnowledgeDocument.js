"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.KnowledgeDocument = exports.KnowledgeChunk = void 0;
var _mongoose = require("mongoose");
const knowledgeDocumentSchema = new _mongoose.Schema({
  title: {
    type: String,
    required: true,
    index: true
  },
  classicalTextSource: {
    type: String,
    required: true,
    enum: ['Charaka Samhita', 'Sushruta Samhita', 'Ashtanga Hridaya', 'Bhavaprakasha', 'Sarangadhara Samhita', 'Modern Clinical Research'],
    index: true
  },
  author: String,
  language: {
    type: String,
    default: 'Sanskrit/English'
  },
  category: {
    type: String,
    enum: ['doshas', 'herbs', 'pathology', 'therapeutics', 'dietetics'],
    required: true,
    index: true
  },
  totalChunks: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});
const KnowledgeDocument = exports.KnowledgeDocument = (0, _mongoose.model)('KnowledgeDocument', knowledgeDocumentSchema);
const knowledgeChunkSchema = new _mongoose.Schema({
  documentId: {
    type: _mongoose.Schema.Types.ObjectId,
    ref: 'KnowledgeDocument',
    required: true,
    index: true
  },
  chunkText: {
    type: String,
    required: true
  },
  chunkIndex: {
    type: Number,
    required: true
  },
  embedding: {
    type: [Number],
    default: []
  },
  keywords: [String],
  metadata: {
    section: String,
    chapter: String,
    verses: String,
    sourceTitle: String
  }
}, {
  timestamps: true
});
knowledgeChunkSchema.index({
  chunkText: 'text',
  keywords: 'text'
});
const KnowledgeChunk = exports.KnowledgeChunk = (0, _mongoose.model)('KnowledgeChunk', knowledgeChunkSchema);