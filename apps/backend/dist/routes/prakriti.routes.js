"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _express = require("express");
var _prakriti = require("../controllers/prakriti.controller");
var _auth = require("../middlewares/auth");
const router = (0, _express.Router)();
router.get('/questions', _prakriti.PrakritiController.getQuestions);
router.post('/calculate', _prakriti.PrakritiController.calculate);
router.get('/history', _auth.authenticate, _prakriti.PrakritiController.getHistory);
var _default = exports.default = router;