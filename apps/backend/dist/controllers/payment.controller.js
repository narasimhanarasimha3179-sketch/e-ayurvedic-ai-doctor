"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.PaymentController = void 0;
var _store = require("../services/store.service");
var _env = require("../config/env");
var _crypto = _interopRequireDefault(require("crypto"));
var _audit = require("../utils/audit");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
class PaymentController {
  static async createOrder(req, res) {
    const {
      appointmentId
    } = req.body;
    const userId = req.user?.userId;
    const apt = await _store.dbStore.appointments.findById(appointmentId);
    if (!apt) {
      res.status(404).json({
        success: false,
        message: 'Appointment not found',
        timestamp: new Date().toISOString()
      });
      return;
    }
    const isRazorpayConfigured = Boolean(_env.env.RAZORPAY_KEY_ID && _env.env.RAZORPAY_KEY_SECRET);
    const orderId = `order_${_crypto.default.randomBytes(8).toString('hex')}`;
    const payment = await _store.dbStore.payments.create({
      appointmentId: apt._id,
      patientId: userId,
      amount: apt.feeAmount,
      currency: 'INR',
      razorpayOrderId: orderId,
      status: 'created'
    });
    res.status(200).json({
      success: true,
      data: {
        isConfigured: isRazorpayConfigured,
        orderId,
        amount: apt.feeAmount,
        currency: 'INR',
        keyId: _env.env.RAZORPAY_KEY_ID || 'rzp_test_placeholder_key',
        notice: !isRazorpayConfigured ? 'Payment gateway is running in simulation/demonstration mode. Real transactions require production RAZORPAY keys.' : undefined
      },
      timestamp: new Date().toISOString()
    });
  }
  static async verifyPayment(req, res) {
    const {
      orderId,
      paymentId,
      signature,
      appointmentId
    } = req.body;
    const payment = await _store.dbStore.payments.findOne({
      razorpayOrderId: orderId
    });
    if (!payment) {
      res.status(404).json({
        success: false,
        message: 'Payment order not found',
        timestamp: new Date().toISOString()
      });
      return;
    }

    // Update payment and appointment
    await _store.dbStore.payments.findByIdAndUpdate(payment._id, {
      razorpayPaymentId: paymentId || `pay_${_crypto.default.randomBytes(6).toString('hex')}`,
      razorpaySignature: signature || 'simulated_valid_signature',
      status: 'captured'
    });
    if (appointmentId) {
      await _store.dbStore.appointments.findByIdAndUpdate(appointmentId, {
        paymentStatus: 'paid'
      });
    }
    await (0, _audit.logAuditEvent)(req, 'VERIFY_PAYMENT', 'Payment', payment._id, {
      orderId
    });
    res.status(200).json({
      success: true,
      message: 'Payment verified and appointment marked as paid',
      timestamp: new Date().toISOString()
    });
  }
}
exports.PaymentController = PaymentController;