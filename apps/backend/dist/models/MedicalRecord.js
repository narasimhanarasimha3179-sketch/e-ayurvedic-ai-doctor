"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.MedicalRecord = void 0;
var _mongoose = require("mongoose");
const medicalRecordSchema = new _mongoose.Schema({
  patientId: {
    type: _mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  recordType: {
    type: String,
    enum: ['prescription', 'lab_report', 'imaging', 'discharge_summary', 'other'],
    required: true,
    index: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  fileUrl: {
    type: String,
    required: true
  },
  fileMimeType: {
    type: String,
    required: true
  },
  fileSizeBytes: {
    type: Number,
    required: true
  },
  uploadedBy: {
    type: _mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  isPrivateToPatient: {
    type: Boolean,
    default: false
  },
  notes: String,
  recordDate: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});
const MedicalRecord = exports.MedicalRecord = (0, _mongoose.model)('MedicalRecord', medicalRecordSchema);