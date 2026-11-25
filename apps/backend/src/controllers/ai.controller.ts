import { Request, Response } from 'express';
import { AiService } from '../services/ai.service';
import { dbStore } from '../services/store.service';
import { logAuditEvent } from '../utils/audit';

export class AiController {
  public static async chat(req: Request, res: Response): Promise<void> {
    const userId = (req as any).user?.userId;
    const { message, language, category, sessionId } = req.body;

    if (!message || !message.trim()) {
      res.status(400).json({ success: false, message: 'Message cannot be empty', timestamp: new Date().toISOString() });
      return;
    }

    const aiResult = await AiService.processChatMessage(message, language || 'en', category || 'general');

    // Save in chat session if user is logged in
    let currentSessionId = sessionId;
    if (userId) {
      if (!currentSessionId) {
        const newSession = await dbStore.chatSessions.create({
          userId,
          title: message.substring(0, 36) + '...',
          language: language || 'en',
          category: category || 'general',
          messages: [],
        });
        currentSessionId = newSession._id;
      }

      const session = await dbStore.chatSessions.findById(currentSessionId);
      if (session) {
        const msgs = session.messages || [];
        msgs.push({
          sender: 'user',
          content: message,
          createdAt: new Date().toISOString(),
        });
        msgs.push({
          sender: 'assistant',
          content: aiResult.message,
          citations: aiResult.citations,
          isRedFlagEscalation: aiResult.isRedFlagEscalation,
          createdAt: new Date().toISOString(),
        });
        await dbStore.chatSessions.findByIdAndUpdate(currentSessionId, { messages: msgs });
      }

      await logAuditEvent(req, 'AI_CHAT_QUERY', 'ChatSession', currentSessionId);
    }

    res.status(200).json({
      success: true,
      data: {
        sessionId: currentSessionId,
        ...aiResult,
      },
      timestamp: new Date().toISOString(),
    });
  }

  public static async getChatHistory(req: Request, res: Response): Promise<void> {
    const userId = (req as any).user?.userId;
    const sessions = await dbStore.chatSessions.find({ userId });
    res.status(200).json({ success: true, data: sessions, timestamp: new Date().toISOString() });
  }

  public static async symptomCheck(req: Request, res: Response): Promise<void> {
    const userId = (req as any).user?.userId;
    const { symptoms, associatedFactors } = req.body;

    if (!Array.isArray(symptoms) || symptoms.length === 0) {
      res.status(400).json({ success: false, message: 'Symptoms array is required', timestamp: new Date().toISOString() });
      return;
    }

    const analysis = await AiService.analyzeSymptoms(symptoms);

    let record = null;
    if (userId) {
      record = await dbStore.symptomAssessments.create({
        userId,
        symptoms,
        associatedFactors: associatedFactors || [],
        possibleDoshaImbalance: analysis.associatedDoshas,
        educationalSummary: analysis.ayurvedicInterpretation,
        isEmergency: analysis.isEmergency,
        emergencyEscalationMessage: analysis.emergencyAlert,
        recommendedAction: analysis.isEmergency
          ? 'Call Emergency Services Immediately'
          : 'Consult an Ayurvedic Practitioner',
      });

      await logAuditEvent(req, 'SYMPTOM_CHECK', 'SymptomAssessment', record._id);
    }

    res.status(200).json({
      success: true,
      data: {
        recordId: record?._id,
        analysis,
      },
      timestamp: new Date().toISOString(),
    });
  }

  public static async plantIdentify(req: Request, res: Response): Promise<void> {
    const { filename, mimeType } = req.body;
    const result = await AiService.identifyPlant({ filename, mimeType });
    await logAuditEvent(req, 'PLANT_IDENTIFY', 'MedicinalPlant');

    res.status(200).json({
      success: true,
      data: result,
      timestamp: new Date().toISOString(),
    });
  }
}
