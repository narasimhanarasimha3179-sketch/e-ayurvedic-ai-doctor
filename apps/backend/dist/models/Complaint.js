"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Complaint = void 0;
var _mongoose = require("mongoose");
const complaintSchema = new _mongoose.Schema({
  complainantUserId: {
    type: _mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  targetUserId: {
    type: _mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  category: {
    type: String,
    enum: ['doctor_conduct', 'platform_issue', 'billing', 'privacy', 'other'],
    required: true,
    index: true
  },
  subject: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['open', 'in_review', 'resolved', 'dismissed'],
    default: 'open',
    index: true
  },
  resolutionNotes: String,
  resolvedByAdminId: {
    type: _mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});
const Complaint = exports.Complaint = (0, _mongoose.model)('Complaint', complaintSchema);