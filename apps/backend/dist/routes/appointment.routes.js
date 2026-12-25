"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _express = require("express");
var _appointment = require("../controllers/appointment.controller");
var _auth = require("../middlewares/auth");
const router = (0, _express.Router)();
router.use(_auth.authenticate);
router.post('/book', (0, _auth.requireRole)('patient'), _appointment.AppointmentController.bookAppointment);
router.get('/patient', (0, _auth.requireRole)('patient'), _appointment.AppointmentController.getPatientAppointments);
router.get('/doctor', (0, _auth.requireRole)('doctor'), _appointment.AppointmentController.getDoctorAppointments);
router.put('/:id/accept', (0, _auth.requireRole)('doctor'), _appointment.AppointmentController.acceptAppointment);
router.put('/:id/reject', (0, _auth.requireRole)('doctor'), _appointment.AppointmentController.rejectAppointment);
router.put('/:id/cancel', _appointment.AppointmentController.cancelAppointment);
router.post('/:id/consultation', (0, _auth.requireRole)('doctor'), _appointment.AppointmentController.addConsultationNotes);
var _default = exports.default = router;