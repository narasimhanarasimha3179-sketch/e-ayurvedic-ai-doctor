"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _express = require("express");
var _patient = require("../controllers/patient.controller");
var _auth = require("../middlewares/auth");
const router = (0, _express.Router)();
router.use(_auth.authenticate);
router.get('/profile', _patient.PatientController.getProfile);
router.put('/profile', _patient.PatientController.updateProfile);
router.get('/records', _patient.PatientController.getMedicalRecords);
router.post('/records', _patient.PatientController.addMedicalRecord);
router.delete('/records/:id', _patient.PatientController.deleteMedicalRecord);
var _default = exports.default = router;