"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.PatientController = void 0;
var _store = require("../services/store.service");
var _audit = require("../utils/audit");
class PatientController {
  static async getProfile(req, res) {
    const userId = req.user?.userId;
    const profile = await _store.dbStore.patientProfiles.findOne({
      userId
    });
    const user = await _store.dbStore.users.findById(userId);
    res.status(200).json({
      success: true,
      data: {
        ...profile,
        firstName: user?.firstName,
        lastName: user?.lastName,
        email: user?.email,
        phoneNumber: user?.phoneNumber
      },
      timestamp: new Date().toISOString()
    });
  }
  static async updateProfile(req, res) {
    const userId = req.user?.userId;
    const {
      dateOfBirth,
      gender,
      bloodGroup,
      address,
      emergencyContact,
      firstName,
      lastName,
      phoneNumber
    } = req.body;
    const profile = await _store.dbStore.patientProfiles.findOne({
      userId
    });
    if (!profile) {
      res.status(404).json({
        success: false,
        message: 'Profile not found',
        timestamp: new Date().toISOString()
      });
      return;
    }
    await _store.dbStore.patientProfiles.findByIdAndUpdate(profile._id, {
      dateOfBirth,
      gender,
      bloodGroup,
      address,
      emergencyContact
    });
    if (firstName || lastName || phoneNumber) {
      await _store.dbStore.users.findByIdAndUpdate(userId, {
        firstName,
        lastName,
        phoneNumber
      });
    }
    await (0, _audit.logAuditEvent)(req, 'UPDATE_PATIENT_PROFILE', 'PatientProfile', profile._id);
    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      timestamp: new Date().toISOString()
    });
  }
  static async getMedicalRecords(req, res) {
    const userId = req.user?.userId;
    const records = await _store.dbStore.medicalRecords.find({
      patientId: userId
    });
    res.status(200).json({
      success: true,
      data: records,
      timestamp: new Date().toISOString()
    });
  }
  static async addMedicalRecord(req, res) {
    const userId = req.user?.userId;
    const {
      recordType,
      title,
      fileUrl,
      fileMimeType,
      fileSizeBytes,
      notes,
      recordDate
    } = req.body;
    if (!title || !fileUrl) {
      res.status(400).json({
        success: false,
        message: 'Record title and file URL are required',
        timestamp: new Date().toISOString()
      });
      return;
    }
    const record = await _store.dbStore.medicalRecords.create({
      patientId: userId,
      recordType: recordType || 'other',
      title,
      fileUrl,
      fileMimeType: fileMimeType || 'application/pdf',
      fileSizeBytes: fileSizeBytes || 1024,
      uploadedBy: userId,
      isPrivateToPatient: false,
      notes: notes || '',
      recordDate: recordDate || new Date().toISOString()
    });
    await (0, _audit.logAuditEvent)(req, 'ADD_MEDICAL_RECORD', 'MedicalRecord', record._id);
    res.status(201).json({
      success: true,
      message: 'Medical record uploaded successfully',
      data: record,
      timestamp: new Date().toISOString()
    });
  }
  static async deleteMedicalRecord(req, res) {
    const userId = req.user?.userId;
    const recordId = req.params.id;
    const record = await _store.dbStore.medicalRecords.findById(recordId);
    if (!record || record.patientId !== userId) {
      res.status(404).json({
        success: false,
        message: 'Record not found or access unauthorized',
        timestamp: new Date().toISOString()
      });
      return;
    }
    await _store.dbStore.medicalRecords.deleteById(recordId);
    await (0, _audit.logAuditEvent)(req, 'DELETE_MEDICAL_RECORD', 'MedicalRecord', recordId);
    res.status(200).json({
      success: true,
      message: 'Record deleted',
      timestamp: new Date().toISOString()
    });
  }
}
exports.PatientController = PatientController;