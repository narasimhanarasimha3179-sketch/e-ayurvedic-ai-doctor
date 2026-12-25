"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.VideoSession = void 0;
var _mongoose = require("mongoose");
const videoSessionSchema = new _mongoose.Schema({
  appointmentId: {
    type: _mongoose.Schema.Types.ObjectId,
    ref: 'Appointment',
    required: true,
    unique: true,
    index: true
  },
  roomId: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  doctorJoined: {
    type: Boolean,
    default: false
  },
  patientJoined: {
    type: Boolean,
    default: false
  },
  startedAt: Date,
  endedAt: Date,
  durationSeconds: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['waiting', 'in_progress', 'ended', 'failed'],
    default: 'waiting',
    index: true
  }
}, {
  timestamps: true
});
const VideoSession = exports.VideoSession = (0, _mongoose.model)('VideoSession', videoSessionSchema);