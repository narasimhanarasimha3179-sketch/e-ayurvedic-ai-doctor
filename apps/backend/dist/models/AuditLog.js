"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.AuditLog = void 0;
var _mongoose = require("mongoose");
const auditLogSchema = new _mongoose.Schema({
  actorUserId: {
    type: _mongoose.Schema.Types.ObjectId,
    ref: 'User',
    index: true
  },
  actorRole: {
    type: String,
    required: true
  },
  action: {
    type: String,
    required: true,
    index: true
  },
  resourceType: {
    type: String,
    required: true
  },
  resourceId: String,
  ipAddress: String,
  userAgent: String,
  details: _mongoose.Schema.Types.Mixed,
  timestamp: {
    type: Date,
    default: Date.now,
    index: true
  }
}, {
  timestamps: false
});
const AuditLog = exports.AuditLog = (0, _mongoose.model)('AuditLog', auditLogSchema);