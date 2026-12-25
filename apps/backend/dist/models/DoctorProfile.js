"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.DoctorProfile = void 0;
var _mongoose = require("mongoose");
const doctorProfileSchema = new _mongoose.Schema({
  userId: {
    type: _mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
    index: true
  },
  medicalRegistrationNumber: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    index: true
  },
  stateMedicalCouncil: {
    type: String,
    required: true,
    trim: true
  },
  yearOfRegistration: {
    type: Number,
    required: true
  },
  qualifications: [{
    degree: {
      type: String,
      required: true
    },
    institution: {
      type: String,
      required: true
    },
    year: {
      type: Number,
      required: true
    }
  }],
  specializations: {
    type: [String],
    required: true,
    default: ['Kayachikitsa']
  },
  experienceYears: {
    type: Number,
    required: true,
    default: 0
  },
  bio: {
    type: String,
    default: ''
  },
  consultationFee: {
    type: Number,
    required: true,
    default: 300
  },
  languagesSpoken: {
    type: [String],
    default: ['English', 'Hindi']
  },
  verificationStatus: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'suspended'],
    default: 'pending',
    index: true
  },
  averageRating: {
    type: Number,
    default: 0
  },
  totalRatings: {
    type: Number,
    default: 0
  },
  profileImageUrl: String
}, {
  timestamps: true
});
const DoctorProfile = exports.DoctorProfile = (0, _mongoose.model)('DoctorProfile', doctorProfileSchema);