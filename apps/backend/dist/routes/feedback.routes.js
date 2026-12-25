"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _express = require("express");
var _feedback = require("../controllers/feedback.controller");
var _auth = require("../middlewares/auth");
const router = (0, _express.Router)();
router.use(_auth.authenticate);
router.post('/', _feedback.FeedbackController.submitFeedback);
router.post('/complaints', _feedback.FeedbackController.fileComplaint);
router.get('/notifications', _feedback.FeedbackController.getMyNotifications);
router.put('/notifications/:id/read', _feedback.FeedbackController.markNotificationRead);
var _default = exports.default = router;