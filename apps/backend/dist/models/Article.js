"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Article = void 0;
var _mongoose = require("mongoose");
const articleSchema = new _mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    index: true,
    trim: true
  },
  content: {
    type: String,
    required: true
  },
  excerpt: {
    type: String,
    required: true
  },
  authorId: {
    type: _mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  category: {
    type: String,
    enum: ['dinacharya', 'ritucharya', 'prakriti', 'herbal_remedies', 'yoga_pranayama'],
    required: true,
    index: true
  },
  tags: [String],
  coverImageUrl: String,
  isPublished: {
    type: Boolean,
    default: true,
    index: true
  },
  language: {
    type: String,
    enum: ['en', 'hi', 'kn'],
    default: 'en'
  },
  publishedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});
articleSchema.index({
  title: 'text',
  content: 'text',
  tags: 'text'
});
const Article = exports.Article = (0, _mongoose.model)('Article', articleSchema);