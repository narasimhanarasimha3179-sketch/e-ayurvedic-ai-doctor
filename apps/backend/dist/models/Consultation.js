"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Consultation = void 0;
var _mongoose = require("mongoose");
const consultationSchema = new _mongoose.Schema({
  appointmentId: {
    type: _mongoose.Schema.Types.ObjectId,
    ref: 'Appointment',
    required: true,
    unique: true,
    index: true
  },
  patientId: {
    type: _mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  doctorId: {
    type: _mongoose.Schema.Types.ObjectId,
    ref: 'DoctorProfile',
    required: true,
    index: true
  },
  symptomsReported: [String],
  clinicalDiagnosis: {
    type: String,
    required: true
  },
  ayurvedicNidana: {
    doshaInvolvement: [String],
    dushya: String,
    agniStatus: String
  },
  treatmentPlan: {
    type: String,
    required: true
  },
  ayurvedicPrescriptions: [{
    medicineName: {
      type: String,
      required: true
    },
    dosage: {
      type: String,
      required: true
    },
    formulation: {
      type: String,
      required: true
    },
    timing: {
      type: String,
      required: true
    },
    anupana: {
      type: String,
      required: true
    },
    durationDays: {
      type: Number,
      required: true
    },
    instructions: String
  }],
  dietaryAdvice: [String],
  lifestyleAdvice: [String],
  followUpDate: Date,
  completedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});
const Consultation = exports.Consultation = (0, _mongoose.model)('Consultation', consultationSchema);