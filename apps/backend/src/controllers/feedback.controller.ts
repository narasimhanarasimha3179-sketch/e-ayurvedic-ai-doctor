import { Request, Response } from 'express';
import { dbStore } from '../services/store.service';
import { logAuditEvent } from '../utils/audit';

export class FeedbackController {
  public static async submitFeedback(req: Request, res: Response): Promise<void> {
    const userId = (req as any).user?.userId;
    const { doctorId, appointmentId, rating, review } = req.body;

    if (!rating || !review) {
      res.status(400).json({ success: false, message: 'Rating and review are required', timestamp: new Date().toISOString() });
      return;
    }

    const item = await dbStore.feedback.create({
      patientId: userId,
      doctorId,
      appointmentId,
      rating: Number(rating),
      review,
    });

    // Update doctor average rating if doctor feedback
    if (doctorId) {
      const allFeedback = await dbStore.feedback.find({ doctorId });
      const avg = allFeedback.reduce((acc, curr) => acc + curr.rating, 0) / allFeedback.length;
      await dbStore.doctorProfiles.findByIdAndUpdate(doctorId, {
        averageRating: parseFloat(avg.toFixed(1)),
        totalRatings: allFeedback.length,
      });
    }

    await logAuditEvent(req, 'SUBMIT_FEEDBACK', 'Feedback', item._id);

    res.status(201).json({
      success: true,
      message: 'Feedback submitted successfully',
      data: item,
      timestamp: new Date().toISOString(),
    });
  }

  public static async fileComplaint(req: Request, res: Response): Promise<void> {
    const userId = (req as any).user?.userId;
    const { category, subject, description, targetUserId } = req.body;

    if (!category || !subject || !description) {
      res.status(400).json({ success: false, message: 'Category, subject, and description are required', timestamp: new Date().toISOString() });
      return;
    }

    const complaint = await dbStore.complaints.create({
      complainantUserId: userId,
      targetUserId,
      category,
      subject,
      description,
      status: 'open',
    });

    await logAuditEvent(req, 'FILE_COMPLAINT', 'Complaint', complaint._id);

    res.status(201).json({
      success: true,
      message: 'Complaint filed and assigned for administrative investigation',
      data: complaint,
      timestamp: new Date().toISOString(),
    });
  }

  public static async getMyNotifications(req: Request, res: Response): Promise<void> {
    const userId = (req as any).user?.userId;
    const notifications = await dbStore.notifications.find({ recipientUserId: userId });
    res.status(200).json({ success: true, data: notifications.reverse(), timestamp: new Date().toISOString() });
  }

  public static async markNotificationRead(req: Request, res: Response): Promise<void> {
    const notifId = req.params.id;
    await dbStore.notifications.findByIdAndUpdate(notifId, { isRead: true });
    res.status(200).json({ success: true, message: 'Notification marked read', timestamp: new Date().toISOString() });
  }
}
