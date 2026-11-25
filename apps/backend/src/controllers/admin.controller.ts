import { Request, Response } from 'express';
import { dbStore } from '../services/store.service';
import { logAuditEvent } from '../utils/audit';

export class AdminController {
  public static async getDashboardMetrics(req: Request, res: Response): Promise<void> {
    // Calculate REAL counts from collections
    const totalPatients = await dbStore.users.count({ role: 'patient' });
    const totalDoctors = await dbStore.users.count({ role: 'doctor' });
    const verifiedDoctors = await dbStore.doctorProfiles.count({ verificationStatus: 'approved' });
    const pendingDoctors = await dbStore.doctorProfiles.count({ verificationStatus: 'pending' });

    const totalAppointments = await dbStore.appointments.count();
    const confirmedAppointments = await dbStore.appointments.count({ status: 'confirmed' });
    const completedAppointments = await dbStore.appointments.count({ status: 'completed' });
    const pendingAppointments = await dbStore.appointments.count({ status: 'pending' });

    const totalMedicines = await dbStore.medicines.count();
    const totalPlants = await dbStore.medicinalPlants.count();
    const totalArticles = await dbStore.articles.count();
    const totalPrakritiTests = await dbStore.prakritiAssessments.count();

    const recentLogs = await dbStore.auditLogs.find();
    const recentAuditLogs = recentLogs.slice(-10).reverse();

    res.status(200).json({
      success: true,
      data: {
        users: {
          totalPatients,
          totalDoctors,
          verifiedDoctors,
          pendingDoctors,
        },
        appointments: {
          totalAppointments,
          confirmedAppointments,
          completedAppointments,
          pendingAppointments,
        },
        knowledgeBase: {
          totalMedicines,
          totalPlants,
          totalArticles,
          totalPrakritiTests,
        },
        recentAuditLogs,
      },
      timestamp: new Date().toISOString(),
    });
  }

  public static async listPendingDoctors(req: Request, res: Response): Promise<void> {
    const pendingProfiles = await dbStore.doctorProfiles.find({ verificationStatus: 'pending' });

    const enriched = await Promise.all(
      pendingProfiles.map(async (doc) => {
        const user = await dbStore.users.findById(doc.userId);
        return {
          ...doc,
          firstName: user?.firstName,
          lastName: user?.lastName,
          email: user?.email,
          phoneNumber: user?.phoneNumber,
        };
      })
    );

    res.status(200).json({ success: true, data: enriched, total: enriched.length, timestamp: new Date().toISOString() });
  }

  public static async verifyDoctor(req: Request, res: Response): Promise<void> {
    const adminId = (req as any).user?.userId;
    const docId = req.params.id;
    const { status, adminNotes } = req.body;

    if (!['approved', 'rejected'].includes(status)) {
      res.status(400).json({ success: false, message: 'Status must be approved or rejected', timestamp: new Date().toISOString() });
      return;
    }

    const doc = await dbStore.doctorProfiles.findById(docId);
    if (!doc) {
      res.status(404).json({ success: false, message: 'Doctor profile not found', timestamp: new Date().toISOString() });
      return;
    }

    await dbStore.doctorProfiles.findByIdAndUpdate(docId, {
      verificationStatus: status,
    });

    // Notify doctor
    await dbStore.notifications.create({
      recipientUserId: doc.userId,
      title: status === 'approved' ? 'Doctor Credentials Approved!' : 'Doctor Application Update',
      message:
        status === 'approved'
          ? 'Your medical registration and qualifications have been verified. You may now accept patient consultations.'
          : `Your application could not be verified at this time. Notes: ${adminNotes || 'Incomplete credential documentation.'}`,
      type: 'verification',
      data: { doctorProfileId: docId, status },
    });

    await logAuditEvent(req, 'VERIFY_DOCTOR', 'DoctorProfile', docId, { status, adminNotes, adminId });

    res.status(200).json({
      success: true,
      message: `Doctor verification status updated to ${status}`,
      timestamp: new Date().toISOString(),
    });
  }

  public static async listUsers(req: Request, res: Response): Promise<void> {
    const { role } = req.query;
    let users = await dbStore.users.find();

    if (role) {
      users = users.filter((u) => u.role === role);
    }

    const safeUsers = users.map((u) => ({
      _id: u._id,
      email: u.email,
      role: u.role,
      firstName: u.firstName,
      lastName: u.lastName,
      phoneNumber: u.phoneNumber,
      isEmailVerified: u.isEmailVerified,
      isActive: u.isActive,
      createdAt: u.createdAt,
    }));

    res.status(200).json({ success: true, data: safeUsers, total: safeUsers.length, timestamp: new Date().toISOString() });
  }

  public static async updateUserStatus(req: Request, res: Response): Promise<void> {
    const userId = req.params.id;
    const { isActive } = req.body;

    const user = await dbStore.users.findById(userId);
    if (!user) {
      res.status(404).json({ success: false, message: 'User not found', timestamp: new Date().toISOString() });
      return;
    }

    if (user.role === 'admin') {
      res.status(403).json({ success: false, message: 'Cannot deactivate an administrator account', timestamp: new Date().toISOString() });
      return;
    }

    await dbStore.users.findByIdAndUpdate(userId, { isActive: Boolean(isActive) });
    await logAuditEvent(req, 'UPDATE_USER_STATUS', 'User', userId, { isActive });

    res.status(200).json({
      success: true,
      message: `User account ${isActive ? 'activated' : 'suspended'} successfully`,
      timestamp: new Date().toISOString(),
    });
  }

  public static async getAuditLogs(req: Request, res: Response): Promise<void> {
    const logs = await dbStore.auditLogs.find();
    res.status(200).json({ success: true, data: logs.reverse(), total: logs.length, timestamp: new Date().toISOString() });
  }
}
