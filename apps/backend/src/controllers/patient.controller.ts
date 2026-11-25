import { Request, Response } from 'express';
import { dbStore } from '../services/store.service';
import { logAuditEvent } from '../utils/audit';

export class PatientController {
  public static async getProfile(req: Request, res: Response): Promise<void> {
    const userId = (req as any).user?.userId;
    const profile = await dbStore.patientProfiles.findOne({ userId });
    const user = await dbStore.users.findById(userId);

    res.status(200).json({
      success: true,
      data: {
        ...profile,
        firstName: user?.firstName,
        lastName: user?.lastName,
        email: user?.email,
        phoneNumber: user?.phoneNumber,
      },
      timestamp: new Date().toISOString(),
    });
  }

  public static async updateProfile(req: Request, res: Response): Promise<void> {
    const userId = (req as any).user?.userId;
    const { dateOfBirth, gender, bloodGroup, address, emergencyContact, firstName, lastName, phoneNumber } = req.body;

    const profile = await dbStore.patientProfiles.findOne({ userId });
    if (!profile) {
      res.status(404).json({ success: false, message: 'Profile not found', timestamp: new Date().toISOString() });
      return;
    }

    await dbStore.patientProfiles.findByIdAndUpdate(profile._id, {
      dateOfBirth,
      gender,
      bloodGroup,
      address,
      emergencyContact,
    });

    if (firstName || lastName || phoneNumber) {
      await dbStore.users.findByIdAndUpdate(userId, { firstName, lastName, phoneNumber });
    }

    await logAuditEvent(req, 'UPDATE_PATIENT_PROFILE', 'PatientProfile', profile._id);

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      timestamp: new Date().toISOString(),
    });
  }

  public static async getMedicalRecords(req: Request, res: Response): Promise<void> {
    const userId = (req as any).user?.userId;
    const records = await dbStore.medicalRecords.find({ patientId: userId });

    res.status(200).json({
      success: true,
      data: records,
      timestamp: new Date().toISOString(),
    });
  }

  public static async addMedicalRecord(req: Request, res: Response): Promise<void> {
    const userId = (req as any).user?.userId;
    const { recordType, title, fileUrl, fileMimeType, fileSizeBytes, notes, recordDate } = req.body;

    if (!title || !fileUrl) {
      res.status(400).json({ success: false, message: 'Record title and file URL are required', timestamp: new Date().toISOString() });
      return;
    }

    const record = await dbStore.medicalRecords.create({
      patientId: userId,
      recordType: recordType || 'other',
      title,
      fileUrl,
      fileMimeType: fileMimeType || 'application/pdf',
      fileSizeBytes: fileSizeBytes || 1024,
      uploadedBy: userId,
      isPrivateToPatient: false,
      notes: notes || '',
      recordDate: recordDate || new Date().toISOString(),
    });

    await logAuditEvent(req, 'ADD_MEDICAL_RECORD', 'MedicalRecord', record._id);

    res.status(201).json({
      success: true,
      message: 'Medical record uploaded successfully',
      data: record,
      timestamp: new Date().toISOString(),
    });
  }

  public static async deleteMedicalRecord(req: Request, res: Response): Promise<void> {
    const userId = (req as any).user?.userId;
    const recordId = req.params.id;

    const record = await dbStore.medicalRecords.findById(recordId);
    if (!record || record.patientId !== userId) {
      res.status(404).json({ success: false, message: 'Record not found or access unauthorized', timestamp: new Date().toISOString() });
      return;
    }

    await dbStore.medicalRecords.deleteById(recordId);
    await logAuditEvent(req, 'DELETE_MEDICAL_RECORD', 'MedicalRecord', recordId);

    res.status(200).json({
      success: true,
      message: 'Record deleted',
      timestamp: new Date().toISOString(),
    });
  }
}
