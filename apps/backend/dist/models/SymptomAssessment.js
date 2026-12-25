"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SymptomAssessment = void 0;
var _mongoose = require("mongoose");
const symptomAssessmentSchema = new _mongoose.Schema({
  userId: {
    type: _mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  symptoms: [{
    symptomName: {
      type: String,
      required: true
    },
    severity: {
      type: String,
      enum: ['mild', 'moderate', 'severe'],
      required: true
    },
    duration: {
      type: String,
      required: true
    },
    notes: String
  }],
  associatedFactors: [String],
  possibleDoshaImbalance: [String],
  educationalSummary: {
    type: String,
    required: true
  },
  isEmergency: {
    type: Boolean,
    default: false,
    index: true
  },
  emergencyEscalationMessage: String,
  recommendedAction: {
    type: String,
    required: true
  }
}, {
  timestamps: true
});
const SymptomAssessment = exports.SymptomAssessment = (0, _mongoose.model)('SymptomAssessment', symptomAssessmentSchema);