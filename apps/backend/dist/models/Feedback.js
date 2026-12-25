"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Feedback = void 0;
var _mongoose = require("mongoose");
const feedbackSchema = new _mongoose.Schema({
  patientId: {
    type: _mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  doctorId: {
    type: _mongoose.Schema.Types.ObjectId,
    ref: 'DoctorProfile',
    index: true
  },
  appointmentId: {
    type: _mongoose.Schema.Types.ObjectId,
    ref: 'Appointment'
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  review: {
    type: String,
    required: true,
    trim: true
  }
}, {
  timestamps: true
});
const Feedback = exports.Feedback = (0, _mongoose.model)('Feedback', feedbackSchema);