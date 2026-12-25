"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.AiController = void 0;
var _ai = require("../services/ai.service");
var _store = require("../services/store.service");
var _audit = require("../utils/audit");
class AiController {
  static async chat(req, res) {
    const userId = req.user?.userId;
    const {
      message,
      language,
      category,
      sessionId
    } = req.body;
    if (!message || !message.trim()) {
      res.status(400).json({
        success: false,
        message: 'Message cannot be empty',
        timestamp: new Date().toISOString()
      });
      return;
    }
    const aiResult = await _ai.AiService.processChatMessage(message, language || 'en', category || 'general');

    // Save in chat session if user is logged in
    let currentSessionId = sessionId;
    if (userId) {
      if (!currentSessionId) {
        const newSession = await _store.dbStore.chatSessions.create({
          userId,
          title: message.substring(0, 36) + '...',
          language: language || 'en',
          category: category || 'general',
          messages: []
        });
        currentSessionId = newSession._id;
      }
      const session = await _store.dbStore.chatSessions.findById(currentSessionId);
      if (session) {
        const msgs = session.messages || [];
        msgs.push({
          sender: 'user',
          content: message,
          createdAt: new Date().toISOString()
        });
        msgs.push({
          sender: 'assistant',
          content: aiResult.message,
          citations: aiResult.citations,
          isRedFlagEscalation: aiResult.isRedFlagEscalation,
          createdAt: new Date().toISOString()
        });
        await _store.dbStore.chatSessions.findByIdAndUpdate(currentSessionId, {
          messages: msgs
        });
      }
      await (0, _audit.logAuditEvent)(req, 'AI_CHAT_QUERY', 'ChatSession', currentSessionId);
    }
    res.status(200).json({
      success: true,
      data: {
        sessionId: currentSessionId,
        ...aiResult
      },
      timestamp: new Date().toISOString()
    });
  }
  static async getChatHistory(req, res) {
    const userId = req.user?.userId;
    const sessions = await _store.dbStore.chatSessions.find({
      userId
    });
    res.status(200).json({
      success: true,
      data: sessions,
      timestamp: new Date().toISOString()
    });
  }
  static async symptomCheck(req, res) {
    const userId = req.user?.userId;
    const {
      symptoms,
      associatedFactors
    } = req.body;
    if (!Array.isArray(symptoms) || symptoms.length === 0) {
      res.status(400).json({
        success: false,
        message: 'Symptoms array is required',
        timestamp: new Date().toISOString()
      });
      return;
    }
    const analysis = await _ai.AiService.analyzeSymptoms(symptoms);
    let record = null;
    if (userId) {
      record = await _store.dbStore.symptomAssessments.create({
        userId,
        symptoms,
        associatedFactors: associatedFactors || [],
        possibleDoshaImbalance: analysis.associatedDoshas,
        educationalSummary: analysis.ayurvedicInterpretation,
        isEmergency: analysis.isEmergency,
        emergencyEscalationMessage: analysis.emergencyAlert,
        recommendedAction: analysis.isEmergency ? 'Call Emergency Services Immediately' : 'Consult an Ayurvedic Practitioner'
      });
      await (0, _audit.logAuditEvent)(req, 'SYMPTOM_CHECK', 'SymptomAssessment', record._id);
    }
    res.status(200).json({
      success: true,
      data: {
        recordId: record?._id,
        analysis
      },
      timestamp: new Date().toISOString()
    });
  }
  static async plantIdentify(req, res) {
    const {
      filename,
      mimeType
    } = req.body;
    const result = await _ai.AiService.identifyPlant({
      filename,
      mimeType
    });
    await (0, _audit.logAuditEvent)(req, 'PLANT_IDENTIFY', 'MedicinalPlant');
    res.status(200).json({
      success: true,
      data: result,
      timestamp: new Date().toISOString()
    });
  }
}
exports.AiController = AiController;