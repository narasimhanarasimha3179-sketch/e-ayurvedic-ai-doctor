"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Notification = void 0;
var _mongoose = require("mongoose");
const notificationSchema = new _mongoose.Schema({
  recipientUserId: {
    type: _mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  title: {
    type: String,
    required: true
  },
  message: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['appointment', 'verification', 'reminder', 'system', 'alert'],
    default: 'system',
    index: true
  },
  data: {
    type: _mongoose.Schema.Types.Mixed
  },
  isRead: {
    type: Boolean,
    default: false,
    index: true
  }
}, {
  timestamps: true
});
const Notification = exports.Notification = (0, _mongoose.model)('Notification', notificationSchema);