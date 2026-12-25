"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.DoctorController = void 0;
var _store = require("../services/store.service");
var _audit = require("../utils/audit");
class DoctorController {
  static async listDoctors(req, res) {
    const {
      specialization,
      search,
      maxFee
    } = req.query;
    // Only approved doctors appear in public directory
    let profiles = await _store.dbStore.doctorProfiles.find({
      verificationStatus: 'approved'
    });
    if (specialization) {
      const specStr = specialization.toString().toLowerCase();
      profiles = profiles.filter(p => p.specializations?.some(s => s.toLowerCase().includes(specStr)));
    }
    if (maxFee) {
      const feeNum = parseInt(maxFee.toString(), 10);
      profiles = profiles.filter(p => p.consultationFee <= feeNum);
    }

    // Populate user info (name, email)
    const enriched = await Promise.all(profiles.map(async doc => {
      const user = await _store.dbStore.users.findById(doc.userId);
      const availability = await _store.dbStore.doctorAvailability.find({
        doctorId: doc._id,
        isActive: true
      });
      return {
        ...doc,
        firstName: user?.firstName,
        lastName: user?.lastName,
        email: user?.email,
        availability
      };
    }));
    let result = enriched;
    if (search) {
      const q = search.toString().toLowerCase();
      result = enriched.filter(d => d.firstName?.toLowerCase().includes(q) || d.lastName?.toLowerCase().includes(q) || d.specializations?.some(s => s.toLowerCase().includes(q)));
    }
    res.status(200).json({
      success: true,
      data: result,
      total: result.length,
      timestamp: new Date().toISOString()
    });
  }
  static async getDoctorById(req, res) {
    const docId = req.params.id;
    const doc = await _store.dbStore.doctorProfiles.findById(docId);
    if (!doc) {
      res.status(404).json({
        success: false,
        message: 'Doctor not found',
        timestamp: new Date().toISOString()
      });
      return;
    }
    const user = await _store.dbStore.users.findById(doc.userId);
    const availability = await _store.dbStore.doctorAvailability.find({
      doctorId: doc._id,
      isActive: true
    });
    const reviews = await _store.dbStore.feedback.find({
      doctorId: doc._id
    });
    res.status(200).json({
      success: true,
      data: {
        ...doc,
        firstName: user?.firstName,
        lastName: user?.lastName,
        availability,
        reviews
      },
      timestamp: new Date().toISOString()
    });
  }
  static async getMyDoctorProfile(req, res) {
    const userId = req.user?.userId;
    const doc = await _store.dbStore.doctorProfiles.findOne({
      userId
    });
    if (!doc) {
      res.status(404).json({
        success: false,
        message: 'Doctor profile not found',
        timestamp: new Date().toISOString()
      });
      return;
    }
    const user = await _store.dbStore.users.findById(userId);
    const availability = await _store.dbStore.doctorAvailability.find({
      doctorId: doc._id
    });
    res.status(200).json({
      success: true,
      data: {
        ...doc,
        firstName: user?.firstName,
        lastName: user?.lastName,
        email: user?.email,
        availability
      },
      timestamp: new Date().toISOString()
    });
  }
  static async updateMyDoctorProfile(req, res) {
    const userId = req.user?.userId;
    const doc = await _store.dbStore.doctorProfiles.findOne({
      userId
    });
    if (!doc) {
      res.status(404).json({
        success: false,
        message: 'Doctor profile not found',
        timestamp: new Date().toISOString()
      });
      return;
    }
    const {
      bio,
      consultationFee,
      languagesSpoken,
      specializations,
      profileImageUrl
    } = req.body;
    await _store.dbStore.doctorProfiles.findByIdAndUpdate(doc._id, {
      bio,
      consultationFee,
      languagesSpoken,
      specializations,
      profileImageUrl
    });
    await (0, _audit.logAuditEvent)(req, 'UPDATE_DOCTOR_PROFILE', 'DoctorProfile', doc._id);
    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      timestamp: new Date().toISOString()
    });
  }
  static async updateAvailability(req, res) {
    const userId = req.user?.userId;
    const doc = await _store.dbStore.doctorProfiles.findOne({
      userId
    });
    if (!doc) {
      res.status(404).json({
        success: false,
        message: 'Doctor profile not found',
        timestamp: new Date().toISOString()
      });
      return;
    }
    const {
      availabilitySlots
    } = req.body;
    if (!Array.isArray(availabilitySlots)) {
      res.status(400).json({
        success: false,
        message: 'availabilitySlots must be an array',
        timestamp: new Date().toISOString()
      });
      return;
    }

    // Replace availability
    const existing = await _store.dbStore.doctorAvailability.find({
      doctorId: doc._id
    });
    for (const item of existing) {
      await _store.dbStore.doctorAvailability.deleteById(item._id);
    }
    for (const slot of availabilitySlots) {
      await _store.dbStore.doctorAvailability.create({
        doctorId: doc._id,
        dayOfWeek: slot.dayOfWeek,
        timeSlots: slot.timeSlots,
        isActive: slot.isActive !== false
      });
    }
    await (0, _audit.logAuditEvent)(req, 'UPDATE_DOCTOR_AVAILABILITY', 'DoctorAvailability', doc._id);
    res.status(200).json({
      success: true,
      message: 'Weekly availability updated',
      timestamp: new Date().toISOString()
    });
  }
}
exports.DoctorController = DoctorController;