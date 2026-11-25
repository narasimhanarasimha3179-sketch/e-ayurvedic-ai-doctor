import { Request, Response } from 'express';
import { dbStore } from '../services/store.service';
import { logAuditEvent } from '../utils/audit';
import { validateAppointmentBooking } from '@e-ayurveda/validation';

export class AppointmentController {
  public static async bookAppointment(req: Request, res: Response): Promise<void> {
    const userId = (req as any).user?.userId;
    const { isValid, errors } = validateAppointmentBooking(req.body);

    if (!isValid) {
      res.status(400).json({ success: false, message: 'Invalid booking data', errors, timestamp: new Date().toISOString() });
      return;
    }

    const { doctorId, appointmentDate, timeSlot, reasonForVisit, consultationType } = req.body;

    // 1. Verify doctor exists and is verified
    const doc = await dbStore.doctorProfiles.findById(doctorId);
    if (!doc || doc.verificationStatus !== 'approved') {
      res.status(400).json({ success: false, message: 'Doctor is not available or not verified', timestamp: new Date().toISOString() });
      return;
    }

    // 2. Conflict prevention: Check if doctor is already booked for this slot
    const existing = await dbStore.appointments.find({
      doctorId,
      appointmentDate,
      status: 'confirmed',
    });

    const isSlotTaken = existing.some(
      (a) => a.timeSlot?.startTime === timeSlot.startTime && a.status !== 'cancelled' && a.status !== 'rejected'
    );

    if (isSlotTaken) {
      res.status(409).json({
        success: false,
        message: 'This time slot is already booked. Please select another slot.',
        timestamp: new Date().toISOString(),
      });
      return;
    }

    // 3. Create appointment
    const appointment = await dbStore.appointments.create({
      patientId: userId,
      doctorId,
      appointmentDate,
      timeSlot,
      status: 'pending',
      reasonForVisit,
      consultationType: consultationType || 'video',
      feeAmount: doc.consultationFee,
      paymentStatus: 'unpaid',
    });

    // 4. Create notification for doctor
    await dbStore.notifications.create({
      recipientUserId: doc.userId,
      title: 'New Appointment Request',
      message: `A new appointment has been requested for ${appointmentDate} at ${timeSlot.startTime}.`,
      type: 'appointment',
      data: { appointmentId: appointment._id },
    });

    await logAuditEvent(req, 'BOOK_APPOINTMENT', 'Appointment', appointment._id);

    res.status(201).json({
      success: true,
      message: 'Appointment booked successfully. Awaiting doctor confirmation.',
      data: appointment,
      timestamp: new Date().toISOString(),
    });
  }

  public static async getPatientAppointments(req: Request, res: Response): Promise<void> {
    const userId = (req as any).user?.userId;
    const appointments = await dbStore.appointments.find({ patientId: userId });

    const enriched = await Promise.all(
      appointments.map(async (apt) => {
        const doc = await dbStore.doctorProfiles.findById(apt.doctorId);
        const docUser = doc ? await dbStore.users.findById(doc.userId) : null;
        const consultation = await dbStore.consultations.findOne({ appointmentId: apt._id });
        return {
          ...apt,
          doctorName: docUser ? `Dr. ${docUser.firstName} ${docUser.lastName}` : 'Ayurvedic Doctor',
          specialization: doc?.specializations?.[0] || 'Ayurveda',
          consultation,
        };
      })
    );

    res.status(200).json({ success: true, data: enriched, timestamp: new Date().toISOString() });
  }

  public static async getDoctorAppointments(req: Request, res: Response): Promise<void> {
    const userId = (req as any).user?.userId;
    const doc = await dbStore.doctorProfiles.findOne({ userId });
    if (!doc) {
      res.status(404).json({ success: false, message: 'Doctor profile not found', timestamp: new Date().toISOString() });
      return;
    }

    const appointments = await dbStore.appointments.find({ doctorId: doc._id });

    const enriched = await Promise.all(
      appointments.map(async (apt) => {
        const patient = await dbStore.users.findById(apt.patientId);
        const patientProfile = await dbStore.patientProfiles.findOne({ userId: apt.patientId });
        const consultation = await dbStore.consultations.findOne({ appointmentId: apt._id });
        return {
          ...apt,
          patientName: patient ? `${patient.firstName} ${patient.lastName}` : 'Patient',
          patientPhone: patient?.phoneNumber,
          prakriti: patientProfile?.prakritiResult?.primaryDosha,
          consultation,
        };
      })
    );

    res.status(200).json({ success: true, data: enriched, timestamp: new Date().toISOString() });
  }

  public static async acceptAppointment(req: Request, res: Response): Promise<void> {
    const aptId = req.params.id;
    const apt = await dbStore.appointments.findById(aptId);
    if (!apt) {
      res.status(404).json({ success: false, message: 'Appointment not found', timestamp: new Date().toISOString() });
      return;
    }

    await dbStore.appointments.findByIdAndUpdate(aptId, { status: 'confirmed' });

    // Create notification for patient
    await dbStore.notifications.create({
      recipientUserId: apt.patientId,
      title: 'Appointment Confirmed',
      message: `Your appointment for ${apt.appointmentDate} at ${apt.timeSlot?.startTime} has been confirmed.`,
      type: 'appointment',
      data: { appointmentId: aptId },
    });

    await logAuditEvent(req, 'ACCEPT_APPOINTMENT', 'Appointment', aptId);

    res.status(200).json({ success: true, message: 'Appointment confirmed', timestamp: new Date().toISOString() });
  }

  public static async rejectAppointment(req: Request, res: Response): Promise<void> {
    const aptId = req.params.id;
    const { reason } = req.body;
    const apt = await dbStore.appointments.findById(aptId);
    if (!apt) {
      res.status(404).json({ success: false, message: 'Appointment not found', timestamp: new Date().toISOString() });
      return;
    }

    await dbStore.appointments.findByIdAndUpdate(aptId, { status: 'rejected', cancellationReason: reason });

    await dbStore.notifications.create({
      recipientUserId: apt.patientId,
      title: 'Appointment Declined',
      message: `Your appointment request was declined. Reason: ${reason || 'Doctor unavailable'}`,
      type: 'appointment',
      data: { appointmentId: aptId },
    });

    await logAuditEvent(req, 'REJECT_APPOINTMENT', 'Appointment', aptId);

    res.status(200).json({ success: true, message: 'Appointment rejected', timestamp: new Date().toISOString() });
  }

  public static async cancelAppointment(req: Request, res: Response): Promise<void> {
    const aptId = req.params.id;
    const { reason } = req.body;
    const apt = await dbStore.appointments.findById(aptId);
    if (!apt) {
      res.status(404).json({ success: false, message: 'Appointment not found', timestamp: new Date().toISOString() });
      return;
    }

    await dbStore.appointments.findByIdAndUpdate(aptId, { status: 'cancelled', cancellationReason: reason });

    await logAuditEvent(req, 'CANCEL_APPOINTMENT', 'Appointment', aptId);

    res.status(200).json({ success: true, message: 'Appointment cancelled', timestamp: new Date().toISOString() });
  }

  public static async addConsultationNotes(req: Request, res: Response): Promise<void> {
    const aptId = req.params.id;
    const userId = (req as any).user?.userId;
    const doc = await dbStore.doctorProfiles.findOne({ userId });

    const apt = await dbStore.appointments.findById(aptId);
    if (!apt) {
      res.status(404).json({ success: false, message: 'Appointment not found', timestamp: new Date().toISOString() });
      return;
    }

    const {
      symptomsReported,
      clinicalDiagnosis,
      ayurvedicNidana,
      treatmentPlan,
      ayurvedicPrescriptions,
      dietaryAdvice,
      lifestyleAdvice,
      followUpDate,
    } = req.body;

    const consultation = await dbStore.consultations.create({
      appointmentId: apt._id,
      patientId: apt.patientId,
      doctorId: apt.doctorId,
      symptomsReported: symptomsReported || [],
      clinicalDiagnosis: clinicalDiagnosis || 'Ayurvedic Clinical Assessment',
      ayurvedicNidana: ayurvedicNidana || { doshaInvolvement: ['Vata'] },
      treatmentPlan: treatmentPlan || '',
      ayurvedicPrescriptions: ayurvedicPrescriptions || [],
      dietaryAdvice: dietaryAdvice || [],
      lifestyleAdvice: lifestyleAdvice || [],
      followUpDate,
      completedAt: new Date().toISOString(),
    });

    // Mark appointment as completed
    await dbStore.appointments.findByIdAndUpdate(aptId, { status: 'completed' });

    // Notify patient
    await dbStore.notifications.create({
      recipientUserId: apt.patientId,
      title: 'Consultation Summary & Prescription Ready',
      message: 'Your Ayurvedic consultation notes and prescription have been issued.',
      type: 'appointment',
      data: { consultationId: consultation._id },
    });

    await logAuditEvent(req, 'CREATE_CONSULTATION', 'Consultation', consultation._id);

    res.status(201).json({
      success: true,
      message: 'Consultation notes submitted successfully',
      data: consultation,
      timestamp: new Date().toISOString(),
    });
  }
}
