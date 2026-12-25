"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ChatSession = void 0;
var _mongoose = require("mongoose");
const chatMessageSchema = new _mongoose.Schema({
  sender: {
    type: String,
    enum: ['user', 'assistant', 'system'],
    required: true
  },
  content: {
    type: String,
    required: true
  },
  citations: [{
    sourceTitle: String,
    excerpt: String,
    chapterOrVerse: String
  }],
  isRedFlagEscalation: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  _id: true
});
const chatSessionSchema = new _mongoose.Schema({
  userId: {
    type: _mongoose.Schema.Types.ObjectId,
    ref: 'User',
    index: true
  },
  title: {
    type: String,
    required: true,
    default: 'Ayurvedic Consultation Inquiry'
  },
  language: {
    type: String,
    enum: ['en', 'hi', 'kn'],
    default: 'en'
  },
  category: {
    type: String,
    enum: ['general', 'prakriti', 'symptoms', 'herbs', 'diet'],
    default: 'general'
  },
  messages: [chatMessageSchema]
}, {
  timestamps: true
});
const ChatSession = exports.ChatSession = (0, _mongoose.model)('ChatSession', chatSessionSchema);