"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.PrakritiAssessment = void 0;
var _mongoose = require("mongoose");
const prakritiAssessmentSchema = new _mongoose.Schema({
  userId: {
    type: _mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  answers: [{
    questionId: {
      type: String,
      required: true
    },
    selectedOption: {
      type: String,
      required: true
    },
    doshaImpact: {
      type: String,
      enum: ['Vata', 'Pitta', 'Kapha'],
      required: true
    }
  }],
  vataScore: {
    type: Number,
    required: true
  },
  pittaScore: {
    type: Number,
    required: true
  },
  kaphaScore: {
    type: Number,
    required: true
  },
  vataPercentage: {
    type: Number,
    required: true
  },
  pittaPercentage: {
    type: Number,
    required: true
  },
  kaphaPercentage: {
    type: Number,
    required: true
  },
  primaryDosha: {
    type: String,
    required: true,
    enum: ['Vata', 'Pitta', 'Kapha', 'Vata-Pitta', 'Pitta-Kapha', 'Vata-Kapha', 'Tridoshic']
  },
  secondaryDosha: {
    type: String,
    enum: ['Vata', 'Pitta', 'Kapha']
  },
  characteristics: [String],
  dietaryGuidance: [String],
  lifestyleGuidance: [String],
  assessedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});
const PrakritiAssessment = exports.PrakritiAssessment = (0, _mongoose.model)('PrakritiAssessment', prakritiAssessmentSchema);