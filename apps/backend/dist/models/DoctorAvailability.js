"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.DoctorAvailability = void 0;
var _mongoose = require("mongoose");
const doctorAvailabilitySchema = new _mongoose.Schema({
  doctorId: {
    type: _mongoose.Schema.Types.ObjectId,
    ref: 'DoctorProfile',
    required: true,
    index: true
  },
  dayOfWeek: {
    type: Number,
    required: true,
    min: 0,
    max: 6
  },
  timeSlots: [{
    startTime: {
      type: String,
      required: true
    },
    endTime: {
      type: String,
      required: true
    },
    maxPatients: {
      type: Number,
      default: 1
    }
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  exceptionalLeaves: [Date]
}, {
  timestamps: true
});
const DoctorAvailability = exports.DoctorAvailability = (0, _mongoose.model)('DoctorAvailability', doctorAvailabilitySchema);