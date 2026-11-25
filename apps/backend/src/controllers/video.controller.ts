import { Request, Response } from 'express';
import { dbStore } from '../services/store.service';
import crypto from 'crypto';
import { logAuditEvent } from '../utils/audit';

export class VideoController {
  public static async getSession(req: Request, res: Response): Promise<void> {
    const { appointmentId } = req.params;
    const userId = (req as any).user?.userId;

    const apt = await dbStore.appointments.findById(appointmentId);
    if (!apt) {
      res.status(404).json({ success: false, message: 'Appointment not found', timestamp: new Date().toISOString() });
      return;
    }

    const doc = await dbStore.doctorProfiles.findById(apt.doctorId);
    const isDoctor = doc && doc.userId === userId;
    const isPatient = apt.patientId === userId;

    if (!isDoctor && !isPatient) {
      res.status(403).json({ success: false, message: 'Unauthorized to access this consultation room', timestamp: new Date().toISOString() });
      return;
    }

    let session = await dbStore.videoSessions.findOne({ appointmentId });
    if (!session) {
      session = await dbStore.videoSessions.create({
        appointmentId,
        roomId: `room_${appointmentId}_${crypto.randomBytes(4).toString('hex')}`,
        doctorJoined: false,
        patientJoined: false,
        durationSeconds: 0,
        status: 'waiting',
      });
    }

    res.status(200).json({
      success: true,
      data: {
        session,
        isDoctor,
        isPatient,
        webrtcConfig: {
          iceServers: [
            { urls: 'stun:stun.l.google.com:19302' },
            { urls: 'stun:stun1.l.google.com:19302' },
          ],
        },
      },
      timestamp: new Date().toISOString(),
    });
  }

  public static async joinSession(req: Request, res: Response): Promise<void> {
    const { appointmentId } = req.params;
    const userId = (req as any).user?.userId;

    const session = await dbStore.videoSessions.findOne({ appointmentId });
    if (!session) {
      res.status(404).json({ success: false, message: 'Video session not initialized', timestamp: new Date().toISOString() });
      return;
    }

    const apt = await dbStore.appointments.findById(appointmentId);
    const doc = await dbStore.doctorProfiles.findById(apt?.doctorId);
    const isDoctor = doc && doc.userId === userId;

    const update: any = { status: 'in_progress' };
    if (isDoctor) update.doctorJoined = true;
    else update.patientJoined = true;

    if (!session.startedAt) {
      update.startedAt = new Date().toISOString();
    }

    await dbStore.videoSessions.findByIdAndUpdate(session._id, update);
    await logAuditEvent(req, 'JOIN_VIDEO_SESSION', 'VideoSession', session._id);

    res.status(200).json({ success: true, message: 'Joined video session', timestamp: new Date().toISOString() });
  }

  public static async endSession(req: Request, res: Response): Promise<void> {
    const { appointmentId } = req.params;
    const session = await dbStore.videoSessions.findOne({ appointmentId });

    if (!session) {
      res.status(404).json({ success: false, message: 'Session not found', timestamp: new Date().toISOString() });
      return;
    }

    const endedAt = new Date().toISOString();
    const startMs = session.startedAt ? new Date(session.startedAt).getTime() : Date.now();
    const durationSeconds = Math.round((Date.now() - startMs) / 1000);

    await dbStore.videoSessions.findByIdAndUpdate(session._id, {
      status: 'ended',
      endedAt,
      durationSeconds,
    });

    await logAuditEvent(req, 'END_VIDEO_SESSION', 'VideoSession', session._id, { durationSeconds });

    res.status(200).json({
      success: true,
      message: 'Video consultation ended',
      data: { durationSeconds },
      timestamp: new Date().toISOString(),
    });
  }
}
