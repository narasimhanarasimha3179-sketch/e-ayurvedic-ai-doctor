import { Request, Response } from 'express';
import { dbStore } from '../services/store.service';
import { calculatePrakriti, PRAKRITI_QUESTIONS } from '@e-ayurveda/shared';
import { logAuditEvent } from '../utils/audit';

export class PrakritiController {
  public static async getQuestions(req: Request, res: Response): Promise<void> {
    res.status(200).json({
      success: true,
      data: PRAKRITI_QUESTIONS,
      timestamp: new Date().toISOString(),
    });
  }

  public static async calculate(req: Request, res: Response): Promise<void> {
    const userId = (req as any).user?.userId;
    const { answers } = req.body;

    if (!Array.isArray(answers) || answers.length === 0) {
      res.status(400).json({ success: false, message: 'Answers array is required', timestamp: new Date().toISOString() });
      return;
    }

    try {
      const result = calculatePrakriti(answers);

      let savedRecord = null;
      if (userId) {
        savedRecord = await dbStore.prakritiAssessments.create({
          userId,
          answers,
          ...result,
          assessedAt: new Date().toISOString(),
        });

        // Update patient profile prakriti summary
        const profile = await dbStore.patientProfiles.findOne({ userId });
        if (profile) {
          await dbStore.patientProfiles.findByIdAndUpdate(profile._id, {
            prakritiResult: {
              primaryDosha: result.primaryDosha,
              secondaryDosha: result.secondaryDosha,
              vataScore: result.vataPercentage,
              pittaScore: result.pittaPercentage,
              kaphaScore: result.kaphaPercentage,
              assessedAt: new Date().toISOString(),
            },
          });
        }

        await logAuditEvent(req, 'PRAKRITI_ASSESSMENT', 'PrakritiAssessment', savedRecord._id);
      }

      res.status(200).json({
        success: true,
        message: 'Prakriti assessment evaluated successfully',
        data: {
          result,
          recordId: savedRecord?._id,
        },
        timestamp: new Date().toISOString(),
      });
    } catch (err: any) {
      res.status(400).json({ success: false, message: err.message, timestamp: new Date().toISOString() });
    }
  }

  public static async getHistory(req: Request, res: Response): Promise<void> {
    const userId = (req as any).user?.userId;
    const history = await dbStore.prakritiAssessments.find({ userId });
    res.status(200).json({ success: true, data: history, timestamp: new Date().toISOString() });
  }
}
