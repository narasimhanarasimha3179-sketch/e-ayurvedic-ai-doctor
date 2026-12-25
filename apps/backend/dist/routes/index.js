"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _express = require("express");
var _auth = _interopRequireDefault(require("./auth.routes"));
var _patient = _interopRequireDefault(require("./patient.routes"));
var _doctor = _interopRequireDefault(require("./doctor.routes"));
var _appointment = _interopRequireDefault(require("./appointment.routes"));
var _prakriti = _interopRequireDefault(require("./prakriti.routes"));
var _ai = _interopRequireDefault(require("./ai.routes"));
var _catalog = _interopRequireDefault(require("./catalog.routes"));
var _admin = _interopRequireDefault(require("./admin.routes"));
var _video = _interopRequireDefault(require("./video.routes"));
var _payment = _interopRequireDefault(require("./payment.routes"));
var _feedback = _interopRequireDefault(require("./feedback.routes"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
const router = (0, _express.Router)();
router.use('/auth', _auth.default);
router.use('/patient', _patient.default);
router.use('/doctors', _doctor.default);
router.use('/appointments', _appointment.default);
router.use('/prakriti', _prakriti.default);
router.use('/ai', _ai.default);
router.use('/catalog', _catalog.default);
router.use('/admin', _admin.default);
router.use('/video', _video.default);
router.use('/payments', _payment.default);
router.use('/feedback', _feedback.default);

// System health check
router.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    system: 'E-Ayurvedic AI Doctor System',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});
var _default = exports.default = router;