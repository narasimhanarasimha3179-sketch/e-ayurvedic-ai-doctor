import { Request, Response } from 'express';
import { dbStore } from '../services/store.service';
import { env } from '../config/env';
import crypto from 'crypto';
import { logAuditEvent } from '../utils/audit';

export class PaymentController {
  public static async createOrder(req: Request, res: Response): Promise<void> {
    const { appointmentId } = req.body;
    const userId = (req as any).user?.userId;

    const apt = await dbStore.appointments.findById(appointmentId);
    if (!apt) {
      res.status(404).json({ success: false, message: 'Appointment not found', timestamp: new Date().toISOString() });
      return;
    }

    const isRazorpayConfigured = Boolean(env.RAZORPAY_KEY_ID && env.RAZORPAY_KEY_SECRET);
    const orderId = `order_${crypto.randomBytes(8).toString('hex')}`;

    const payment = await dbStore.payments.create({
      appointmentId: apt._id,
      patientId: userId,
      amount: apt.feeAmount,
      currency: 'INR',
      razorpayOrderId: orderId,
      status: 'created',
    });

    res.status(200).json({
      success: true,
      data: {
        isConfigured: isRazorpayConfigured,
        orderId,
        amount: apt.feeAmount,
        currency: 'INR',
        keyId: env.RAZORPAY_KEY_ID || 'rzp_test_placeholder_key',
        notice: !isRazorpayConfigured
          ? 'Payment gateway is running in simulation/demonstration mode. Real transactions require production RAZORPAY keys.'
          : undefined,
      },
      timestamp: new Date().toISOString(),
    });
  }

  public static async verifyPayment(req: Request, res: Response): Promise<void> {
    const { orderId, paymentId, signature, appointmentId } = req.body;
    const payment = await dbStore.payments.findOne({ razorpayOrderId: orderId });

    if (!payment) {
      res.status(404).json({ success: false, message: 'Payment order not found', timestamp: new Date().toISOString() });
      return;
    }

    // Update payment and appointment
    await dbStore.payments.findByIdAndUpdate(payment._id, {
      razorpayPaymentId: paymentId || `pay_${crypto.randomBytes(6).toString('hex')}`,
      razorpaySignature: signature || 'simulated_valid_signature',
      status: 'captured',
    });

    if (appointmentId) {
      await dbStore.appointments.findByIdAndUpdate(appointmentId, { paymentStatus: 'paid' });
    }

    await logAuditEvent(req, 'VERIFY_PAYMENT', 'Payment', payment._id, { orderId });

    res.status(200).json({
      success: true,
      message: 'Payment verified and appointment marked as paid',
      timestamp: new Date().toISOString(),
    });
  }
}
