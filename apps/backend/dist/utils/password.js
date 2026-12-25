"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.comparePassword = comparePassword;
exports.hashPassword = hashPassword;
var _bcryptjs = _interopRequireDefault(require("bcryptjs"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
const SALT_ROUNDS = 12;
async function hashPassword(plainText) {
  return _bcryptjs.default.hash(plainText, SALT_ROUNDS);
}
async function comparePassword(plainText, hash) {
  return _bcryptjs.default.compare(plainText, hash);
}