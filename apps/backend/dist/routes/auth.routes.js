"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _express = require("express");
var _auth = require("../controllers/auth.controller");
var _auth2 = require("../middlewares/auth");
const router = (0, _express.Router)();
router.post('/register/patient', _auth.AuthController.registerPatient);
router.post('/register/doctor', _auth.AuthController.registerDoctor);
router.post('/login', _auth.AuthController.login);
router.post('/refresh', _auth.AuthController.refreshToken);
router.get('/me', _auth2.authenticate, _auth.AuthController.getCurrentUser);
router.post('/logout', _auth2.authenticate, _auth.AuthController.logout);
var _default = exports.default = router;