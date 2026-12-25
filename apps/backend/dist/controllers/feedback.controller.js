"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.FeedbackController = void 0;
var _store = require("../services/store.service");
var _audit = require("../utils/audit");
class FeedbackController {
  static async submitFeedback(req, res) {
    const userId = req.user?.userId;
    const {
      doctorId,
      appointmentId,
      rating,
      review
    } = req.body;
    if (!rating || !review) {
      res.status(400).json({
        success: false,
        message: 'Rating and review are required',
        timestamp: new Date().toISOString()
      });
      return;
    }
    const item = await _store.dbStore.feedback.create({
      patientId: userId,
      doctorId,
      appointmentId,
      rating: Number(rating),
      review
    });

    // Update doctor average rating if doctor feedback
    if (doctorId) {
      const allFeedback = await _store.dbStore.feedback.find({
        doctorId
      });
      const avg = allFeedback.reduce((acc, curr) => acc + curr.rating, 0) / allFeedback.length;
      await _store.dbStore.doctorProfiles.findByIdAndUpdate(doctorId, {
        averageRating: parseFloat(avg.toFixed(1)),
        totalRatings: allFeedback.length
      });
    }
    await (0, _audit.logAuditEvent)(req, 'SUBMIT_FEEDBACK', 'Feedback', item._id);
    res.status(201).json({
      success: true,
      message: 'Feedback submitted successfully',
      data: item,
      timestamp: new Date().toISOString()
    });
  }
  static async fileComplaint(req, res) {
    const userId = req.user?.userId;
    const {
      category,
      subject,
      description,
      targetUserId
    } = req.body;
    if (!category || !subject || !description) {
      res.status(400).json({
        success: false,
        message: 'Category, subject, and description are required',
        timestamp: new Date().toISOString()
      });
      return;
    }
    const complaint = await _store.dbStore.complaints.create({
      complainantUserId: userId,
      targetUserId,
      category,
      subject,
      description,
      status: 'open'
    });
    await (0, _audit.logAuditEvent)(req, 'FILE_COMPLAINT', 'Complaint', complaint._id);
    res.status(201).json({
      success: true,
      message: 'Complaint filed and assigned for administrative investigation',
      data: complaint,
      timestamp: new Date().toISOString()
    });
  }
  static async getMyNotifications(req, res) {
    const userId = req.user?.userId;
    const notifications = await _store.dbStore.notifications.find({
      recipientUserId: userId
    });
    res.status(200).json({
      success: true,
      data: notifications.reverse(),
      timestamp: new Date().toISOString()
    });
  }
  static async markNotificationRead(req, res) {
    const notifId = req.params.id;
    await _store.dbStore.notifications.findByIdAndUpdate(notifId, {
      isRead: true
    });
    res.status(200).json({
      success: true,
      message: 'Notification marked read',
      timestamp: new Date().toISOString()
    });
  }
}
exports.FeedbackController = FeedbackController;