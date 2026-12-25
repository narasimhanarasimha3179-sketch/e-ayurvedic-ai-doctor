"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.env = void 0;
var _dotenv = _interopRequireDefault(require("dotenv"));
var _path = _interopRequireDefault(require("path"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
_dotenv.default.config({
  path: _path.default.resolve(__dirname, '../../.env')
});
const env = exports.env = {
  PORT: parseInt(process.env.PORT || '5000', 10),
  NODE_ENV: process.env.NODE_ENV || 'development',
  API_PREFIX: process.env.API_PREFIX || '/api/v1',
  CORS_ORIGIN: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',').map(o => o.trim()) : ['http://localhost:3000', 'http://localhost:8081', 'http://127.0.0.1:3000'],
  MONGODB_URI: process.env.MONGODB_URI || 'mongodb://localhost:27017/e_ayurvedic_db',
  JWT_SECRET: process.env.JWT_SECRET || 'super_secure_ayurvedic_jwt_secret_key_2026_dev',
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET || 'super_secure_ayurvedic_refresh_secret_key_2026_dev',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '15m',
  JWT_REFRESH_EXPIRES_IN: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
  ADMIN_EMAIL: process.env.ADMIN_EMAIL || 'admin@e-ayurveda.health',
  ADMIN_PASSWORD: process.env.ADMIN_PASSWORD || 'AdminStrongSecurePassword2026!',
  ADMIN_FIRSTNAME: process.env.ADMIN_FIRSTNAME || 'System',
  ADMIN_LASTNAME: process.env.ADMIN_LASTNAME || 'Administrator',
  GEMINI_API_KEY: process.env.GEMINI_API_KEY || '',
  AI_MODEL_NAME: process.env.AI_MODEL_NAME || 'gemini-1.5-flash',
  RAZORPAY_KEY_ID: process.env.RAZORPAY_KEY_ID || '',
  RAZORPAY_KEY_SECRET: process.env.RAZORPAY_KEY_SECRET || '',
  SMTP_HOST: process.env.SMTP_HOST || 'smtp.gmail.com',
  SMTP_PORT: parseInt(process.env.SMTP_PORT || '587', 10),
  SMTP_USER: process.env.SMTP_USER || '',
  SMTP_PASS: process.env.SMTP_PASS || '',
  SMTP_FROM: process.env.SMTP_FROM || '"E-Ayurvedic AI Healthcare" <no-reply@e-ayurveda.health>'
};