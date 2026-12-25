"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _express = require("express");
var _doctor = require("../controllers/doctor.controller");
var _auth = require("../middlewares/auth");
const router = (0, _express.Router)();

// Public doctor search & directory
router.get('/', _doctor.DoctorController.listDoctors);
router.get('/profile/me', _auth.authenticate, (0, _auth.requireRole)('doctor'), _doctor.DoctorController.getMyDoctorProfile);
router.put('/profile/me', _auth.authenticate, (0, _auth.requireRole)('doctor'), _doctor.DoctorController.updateMyDoctorProfile);
router.put('/availability/me', _auth.authenticate, (0, _auth.requireRole)('doctor'), _doctor.DoctorController.updateAvailability);
router.get('/:id', _doctor.DoctorController.getDoctorById);
var _default = exports.default = router;