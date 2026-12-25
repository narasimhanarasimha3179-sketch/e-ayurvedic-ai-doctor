"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _express = require("express");
var _video = require("../controllers/video.controller");
var _auth = require("../middlewares/auth");
const router = (0, _express.Router)();
router.use(_auth.authenticate);
router.get('/session/:appointmentId', _video.VideoController.getSession);
router.post('/session/:appointmentId/join', _video.VideoController.joinSession);
router.post('/session/:appointmentId/end', _video.VideoController.endSession);
var _default = exports.default = router;