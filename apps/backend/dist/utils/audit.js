"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.logAuditEvent = logAuditEvent;
var _store = require("../services/store.service");
async function logAuditEvent(req, action, resourceType, resourceId, details) {
  try {
    const actorUserId = req?.user?.userId;
    const actorRole = req?.user?.role || 'anonymous';
    const ipAddress = req?.ip || req?.socket?.remoteAddress;
    const userAgent = req?.headers['user-agent'];
    await _store.dbStore.auditLogs.create({
      actorUserId,
      actorRole,
      action,
      resourceType,
      resourceId,
      ipAddress,
      userAgent,
      details,
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    console.error('[AuditLog] Failed to record audit log:', err.message);
  }
}