"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.errorHandler = errorHandler;
function errorHandler(err, req, res, next) {
  console.error('[Error]', err);
  if (err.name === 'ZodError' || Array.isArray(err.errors)) {
    const response = {
      success: false,
      message: 'Validation failed',
      error: err.errors ? err.errors.map(e => `${e.path?.join?.('.') || ''}: ${e.message}`).join(', ') : err.message,
      timestamp: new Date().toISOString()
    };
    res.status(400).json(response);
    return;
  }
  const statusCode = err.statusCode || err.status || 500;
  const message = err.message || 'Internal Server Error';
  const response = {
    success: false,
    message,
    error: process.env.NODE_ENV === 'development' ? err.stack : undefined,
    timestamp: new Date().toISOString()
  };
  res.status(statusCode).json(response);
}