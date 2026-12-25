"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.AdminController = void 0;
var _store = require("../services/store.service");
var _audit = require("../utils/audit");
class AdminController {
  static async getDashboardMetrics(req, res) {
    // Calculate REAL counts from collections
    const totalPatients = await _store.dbStore.users.count({
      role: 'patient'
    });
    const totalDoctors = await _store.dbStore.users.count({
      role: 'doctor'
    });
    const verifiedDoctors = await _store.dbStore.doctorProfiles.count({
      verificationStatus: 'approved'
    });
    const pendingDoctors = await _store.dbStore.doctorProfiles.count({
      verificationStatus: 'pending'
    });
    const totalAppointments = await _store.dbStore.appointments.count();
    const confirmedAppointments = await _store.dbStore.appointments.count({
      status: 'confirmed'
    });
    const completedAppointments = await _store.dbStore.appointments.count({
      status: 'completed'
    });
    const pendingAppointments = await _store.dbStore.appointments.count({
      status: 'pending'
    });
    const totalMedicines = await _store.dbStore.medicines.count();
    const totalPlants = await _store.dbStore.medicinalPlants.count();
    const totalArticles = await _store.dbStore.articles.count();
    const totalPrakritiTests = await _store.dbStore.prakritiAssessments.count();
    const recentLogs = await _store.dbStore.auditLogs.find();
    const recentAuditLogs = recentLogs.slice(-10).reverse();
    res.status(200).json({
      success: true,
      data: {
        users: {
          totalPatients,
          totalDoctors,
          verifiedDoctors,
          pendingDoctors
        },
        appointments: {
          totalAppointments,
          confirmedAppointments,
          completedAppointments,
          pendingAppointments
        },
        knowledgeBase: {
          totalMedicines,
          totalPlants,
          totalArticles,
          totalPrakritiTests
        },
        recentAuditLogs
      },
      timestamp: new Date().toISOString()
    });
  }
  static async listPendingDoctors(req, res) {
    const pendingProfiles = await _store.dbStore.doctorProfiles.find({
      verificationStatus: 'pending'
    });
    const enriched = await Promise.all(pendingProfiles.map(async doc => {
      const user = await _store.dbStore.users.findById(doc.userId);
      return {
        ...doc,
        firstName: user?.firstName,
        lastName: user?.lastName,
        email: user?.email,
        phoneNumber: user?.phoneNumber
      };
    }));
    res.status(200).json({
      success: true,
      data: enriched,
      total: enriched.length,
      timestamp: new Date().toISOString()
    });
  }
  static async verifyDoctor(req, res) {
    const adminId = req.user?.userId;
    const docId = req.params.id;
    const {
      status,
      adminNotes
    } = req.body;
    if (!['approved', 'rejected'].includes(status)) {
      res.status(400).json({
        success: false,
        message: 'Status must be approved or rejected',
        timestamp: new Date().toISOString()
      });
      return;
    }
    const doc = await _store.dbStore.doctorProfiles.findById(docId);
    if (!doc) {
      res.status(404).json({
        success: false,
        message: 'Doctor profile not found',
        timestamp: new Date().toISOString()
      });
      return;
    }
    await _store.dbStore.doctorProfiles.findByIdAndUpdate(docId, {
      verificationStatus: status
    });

    // Notify doctor
    await _store.dbStore.notifications.create({
      recipientUserId: doc.userId,
      title: status === 'approved' ? 'Doctor Credentials Approved!' : 'Doctor Application Update',
      message: status === 'approved' ? 'Your medical registration and qualifications have been verified. You may now accept patient consultations.' : `Your application could not be verified at this time. Notes: ${adminNotes || 'Incomplete credential documentation.'}`,
      type: 'verification',
      data: {
        doctorProfileId: docId,
        status
      }
    });
    await (0, _audit.logAuditEvent)(req, 'VERIFY_DOCTOR', 'DoctorProfile', docId, {
      status,
      adminNotes,
      adminId
    });
    res.status(200).json({
      success: true,
      message: `Doctor verification status updated to ${status}`,
      timestamp: new Date().toISOString()
    });
  }
  static async listUsers(req, res) {
    const {
      role
    } = req.query;
    let users = await _store.dbStore.users.find();
    if (role) {
      users = users.filter(u => u.role === role);
    }
    const safeUsers = users.map(u => ({
      _id: u._id,
      email: u.email,
      role: u.role,
      firstName: u.firstName,
      lastName: u.lastName,
      phoneNumber: u.phoneNumber,
      isEmailVerified: u.isEmailVerified,
      isActive: u.isActive,
      createdAt: u.createdAt
    }));
    res.status(200).json({
      success: true,
      data: safeUsers,
      total: safeUsers.length,
      timestamp: new Date().toISOString()
    });
  }
  static async updateUserStatus(req, res) {
    const userId = req.params.id;
    const {
      isActive
    } = req.body;
    const user = await _store.dbStore.users.findById(userId);
    if (!user) {
      res.status(404).json({
        success: false,
        message: 'User not found',
        timestamp: new Date().toISOString()
      });
      return;
    }
    if (user.role === 'admin') {
      res.status(403).json({
        success: false,
        message: 'Cannot deactivate an administrator account',
        timestamp: new Date().toISOString()
      });
      return;
    }
    await _store.dbStore.users.findByIdAndUpdate(userId, {
      isActive: Boolean(isActive)
    });
    await (0, _audit.logAuditEvent)(req, 'UPDATE_USER_STATUS', 'User', userId, {
      isActive
    });
    res.status(200).json({
      success: true,
      message: `User account ${isActive ? 'activated' : 'suspended'} successfully`,
      timestamp: new Date().toISOString()
    });
  }
  static async getAuditLogs(req, res) {
    const logs = await _store.dbStore.auditLogs.find();
    res.status(200).json({
      success: true,
      data: logs.reverse(),
      total: logs.length,
      timestamp: new Date().toISOString()
    });
  }
}
exports.AdminController = AdminController;