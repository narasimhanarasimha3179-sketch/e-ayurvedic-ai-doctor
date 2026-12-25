"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Appointment = void 0;
var _mongoose = require("mongoose");
const appointmentSchema = new _mongoose.Schema({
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
  appointmentDate: {
    type: Date,
    required: true,
    index: true
  },
  timeSlot: {
    startTime: {
      type: String,
      required: true
    },
    endTime: {
      type: String,
      required: true
    }
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'rejected', 'cancelled', 'completed', 'rescheduled'],
    default: 'pending',
    index: true
  },
  reasonForVisit: {
    type: String,
    required: true
  },
  consultationType: {
    type: String,
    enum: ['video', 'in_person'],
    default: 'video'
  },
  feeAmount: {
    type: Number,
    required: true,
    default: 0
  },
  paymentStatus: {
    type: String,
    enum: ['unpaid', 'paid', 'refunded', 'exempt'],
    default: 'unpaid'
  },
  cancellationReason: String
}, {
  timestamps: true
});

// Prevent double bookings for same doctor on same date & start time if status is confirmed or pending
appointmentSchema.index({
  doctorId: 1,
  appointmentDate: 1,
  'timeSlot.startTime': 1,
  status: 1
}, {
  name: 'doctor_slot_conflict_idx'
});
const Appointment = exports.Appointment = (0, _mongoose.model)('Appointment', appointmentSchema);