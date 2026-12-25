"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.DoctorVerification = void 0;
var _mongoose = require("mongoose");
const doctorVerificationSchema = new _mongoose.Schema({
  doctorId: {
    type: _mongoose.Schema.Types.ObjectId,
    ref: 'DoctorProfile',
    required: true,
    index: true
  },
  documentType: {
    type: String,
    enum: ['degree_certificate', 'registration_council_cert', 'id_proof', 'other'],
    required: true
  },
  documentUrl: {
    type: String,
    required: true
  },
  submittedAt: {
    type: Date,
    default: Date.now
  },
  verifiedByAdminId: {
    type: _mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  verificationDate: Date,
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending',
    index: true
  },
  adminNotes: String
}, {
  timestamps: true
});
const DoctorVerification = exports.DoctorVerification = (0, _mongoose.model)('DoctorVerification', doctorVerificationSchema);