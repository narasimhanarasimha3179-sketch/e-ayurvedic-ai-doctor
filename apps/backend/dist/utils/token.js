"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.generateAccessToken = generateAccessToken;
exports.generateRefreshToken = generateRefreshToken;
exports.verifyAccessToken = verifyAccessToken;
exports.verifyRefreshToken = verifyRefreshToken;
var _jsonwebtoken = _interopRequireDefault(require("jsonwebtoken"));
var _env = require("../config/env");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function generateAccessToken(payload) {
  return _jsonwebtoken.default.sign(payload, _env.env.JWT_SECRET, {
    expiresIn: _env.env.JWT_EXPIRES_IN
  });
}
function generateRefreshToken(payload) {
  return _jsonwebtoken.default.sign(payload, _env.env.JWT_REFRESH_SECRET, {
    expiresIn: _env.env.JWT_REFRESH_EXPIRES_IN
  });
}
function verifyAccessToken(token) {
  return _jsonwebtoken.default.verify(token, _env.env.JWT_SECRET);
}
function verifyRefreshToken(token) {
  return _jsonwebtoken.default.verify(token, _env.env.JWT_REFRESH_SECRET);
}