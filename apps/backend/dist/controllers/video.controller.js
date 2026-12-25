"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.VideoController = void 0;
var _store = require("../services/store.service");
var _crypto = _interopRequireDefault(require("crypto"));
var _audit = require("../utils/audit");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
class VideoController {
  static async getSession(req, res) {
    const {
      appointmentId
    } = req.params;
    const userId = req.user?.userId;
    const apt = await _store.dbStore.appointments.findById(appointmentId);
    if (!apt) {
      res.status(404).json({
        success: false,
        message: 'Appointment not found',
        timestamp: new Date().toISOString()
      });
      return;
    }
    const doc = await _store.dbStore.doctorProfiles.findById(apt.doctorId);
    const isDoctor = doc && doc.userId === userId;
    const isPatient = apt.patientId === userId;
    if (!isDoctor && !isPatient) {
      res.status(403).json({
        success: false,
        message: 'Unauthorized to access this consultation room',
        timestamp: new Date().toISOString()
      });
      return;
    }
    let session = await _store.dbStore.videoSessions.findOne({
      appointmentId
    });
    if (!session) {
      session = await _store.dbStore.videoSessions.create({
        appointmentId,
        roomId: `room_${appointmentId}_${_crypto.default.randomBytes(4).toString('hex')}`,
        doctorJoined: false,
        patientJoined: false,
        durationSeconds: 0,
        status: 'waiting'
      });
    }
    res.status(200).json({
      success: true,
      data: {
        session,
        isDoctor,
        isPatient,
        webrtcConfig: {
          iceServers: [{
            urls: 'stun:stun.l.google.com:19302'
          }, {
            urls: 'stun:stun1.l.google.com:19302'
          }]
        }
      },
      timestamp: new Date().toISOString()
    });
  }
  static async joinSession(req, res) {
    const {
      appointmentId
    } = req.params;
    const userId = req.user?.userId;
    const session = await _store.dbStore.videoSessions.findOne({
      appointmentId
    });
    if (!session) {
      res.status(404).json({
        success: false,
        message: 'Video session not initialized',
        timestamp: new Date().toISOString()
      });
      return;
    }
    const apt = await _store.dbStore.appointments.findById(appointmentId);
    const doc = await _store.dbStore.doctorProfiles.findById(apt?.doctorId);
    const isDoctor = doc && doc.userId === userId;
    const update = {
      status: 'in_progress'
    };
    if (isDoctor) update.doctorJoined = true;else update.patientJoined = true;
    if (!session.startedAt) {
      update.startedAt = new Date().toISOString();
    }
    await _store.dbStore.videoSessions.findByIdAndUpdate(session._id, update);
    await (0, _audit.logAuditEvent)(req, 'JOIN_VIDEO_SESSION', 'VideoSession', session._id);
    res.status(200).json({
      success: true,
      message: 'Joined video session',
      timestamp: new Date().toISOString()
    });
  }
  static async endSession(req, res) {
    const {
      appointmentId
    } = req.params;
    const session = await _store.dbStore.videoSessions.findOne({
      appointmentId
    });
    if (!session) {
      res.status(404).json({
        success: false,
        message: 'Session not found',
        timestamp: new Date().toISOString()
      });
      return;
    }
    const endedAt = new Date().toISOString();
    const startMs = session.startedAt ? new Date(session.startedAt).getTime() : Date.now();
    const durationSeconds = Math.round((Date.now() - startMs) / 1000);
    await _store.dbStore.videoSessions.findByIdAndUpdate(session._id, {
      status: 'ended',
      endedAt,
      durationSeconds
    });
    await (0, _audit.logAuditEvent)(req, 'END_VIDEO_SESSION', 'VideoSession', session._id, {
      durationSeconds
    });
    res.status(200).json({
      success: true,
      message: 'Video consultation ended',
      data: {
        durationSeconds
      },
      timestamp: new Date().toISOString()
    });
  }
}
exports.VideoController = VideoController;