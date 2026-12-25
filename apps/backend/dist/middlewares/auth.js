"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.authenticate = authenticate;
exports.requireRole = requireRole;
var _token = require("../utils/token");
var _store = require("../services/store.service");
async function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    const response = {
      success: false,
      message: 'Access denied: No Bearer token provided',
      timestamp: new Date().toISOString()
    };
    res.status(401).json(response);
    return;
  }
  const token = authHeader.split(' ')[1];
  try {
    const payload = (0, _token.verifyAccessToken)(token);

    // Verify user still exists and is active
    const user = await _store.dbStore.users.findById(payload.userId);
    if (!user || !user.isActive) {
      const response = {
        success: false,
        message: 'Account is deactivated or does not exist',
        timestamp: new Date().toISOString()
      };
      res.status(401).json(response);
      return;
    }
    req.user = payload;
    next();
  } catch (err) {
    const response = {
      success: false,
      message: 'Invalid or expired authentication token',
      error: err.message,
      timestamp: new Date().toISOString()
    };
    res.status(401).json(response);
    return;
  }
}
function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user) {
      const response = {
        success: false,
        message: 'Authentication required',
        timestamp: new Date().toISOString()
      };
      res.status(401).json(response);
      return;
    }
    if (!roles.includes(req.user.role)) {
      const response = {
        success: false,
        message: `Forbidden: Requires one of [${roles.join(', ')}] role`,
        timestamp: new Date().toISOString()
      };
      res.status(403).json(response);
      return;
    }
    next();
  };
}