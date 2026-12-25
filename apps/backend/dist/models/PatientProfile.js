"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.PatientProfile = void 0;
var _mongoose = require("mongoose");
const patientProfileSchema = new _mongoose.Schema({
  userId: {
    type: _mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
    index: true
  },
  dateOfBirth: Date,
  gender: {
    type: String,
    enum: ['male', 'female', 'other']
  },
  bloodGroup: String,
  address: {
    street: String,
    city: String,
    state: String,
    postalCode: String,
    country: {
      type: String,
      default: 'India'
    }
  },
  emergencyContact: {
    name: String,
    relationship: String,
    phoneNumber: String
  },
  prakritiResult: {
    primaryDosha: String,
    secondaryDosha: String,
    vataScore: Number,
    pittaScore: Number,
    kaphaScore: Number,
    assessedAt: Date
  }
}, {
  timestamps: true
});
const PatientProfile = exports.PatientProfile = (0, _mongoose.model)('PatientProfile', patientProfileSchema);