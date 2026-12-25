"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _express = require("express");
var _ai = require("../controllers/ai.controller");
var _auth = require("../middlewares/auth");
const router = (0, _express.Router)();

// AI Chat is publicly explorative or personalized with auth
router.post('/chat', (req, res, next) => {
  // Optional auth
  if (req.headers.authorization) {
    return (0, _auth.authenticate)(req, res, next);
  }
  next();
}, _ai.AiController.chat);
router.get('/history', _auth.authenticate, _ai.AiController.getChatHistory);
router.post('/symptom-check', (req, res, next) => {
  if (req.headers.authorization) {
    return (0, _auth.authenticate)(req, res, next);
  }
  next();
}, _ai.AiController.symptomCheck);
router.post('/plant-identify', _ai.AiController.plantIdentify);
var _default = exports.default = router;