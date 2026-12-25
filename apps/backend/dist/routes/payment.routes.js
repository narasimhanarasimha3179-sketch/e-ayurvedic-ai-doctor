"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _express = require("express");
var _payment = require("../controllers/payment.controller");
var _auth = require("../middlewares/auth");
const router = (0, _express.Router)();
router.use(_auth.authenticate);
router.post('/order', _payment.PaymentController.createOrder);
router.post('/verify', _payment.PaymentController.verifyPayment);
var _default = exports.default = router;